import { mkdir, mkdtemp, rename, rm, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LocalStorage } from "../src/storage/storage.js";

let dir: string;
beforeEach(async () => {
  dir = await mkdtemp(path.join(tmpdir(), "yugo-"));
});
afterEach(() => rm(dir, { recursive: true, force: true }));

const bytes = (s: string) => new TextEncoder().encode(s);

describe("LocalStorage", () => {
  it("écrit et relit par (support, chemin relatif)", async () => {
    const storage = new LocalStorage({ principal: dir });
    await storage.write("principal", "a/b/c.txt", bytes("salut"));
    expect(new TextDecoder().decode(await storage.read("principal", "a/b/c.txt"))).toBe("salut");
  });

  it("changer la racine d'un support ne casse aucun accès (EX-TRA-06)", async () => {
    const ancien = path.join(dir, "ancien");
    const nouveau = path.join(dir, "nouveau");
    await new LocalStorage({ principal: ancien }).write("principal", "x/y.txt", bytes("ok"));
    await rename(ancien, nouveau);
    const storage = new LocalStorage({ principal: nouveau });
    expect(new TextDecoder().decode(await storage.read("principal", "x/y.txt"))).toBe("ok");
  });

  it("refuse un support inconnu, un chemin absolu et une traversée", async () => {
    const storage = new LocalStorage({ principal: dir });
    await expect(storage.read("autre", "a")).rejects.toThrow("Support inconnu");
    await expect(storage.read("principal", "/etc/passwd")).rejects.toThrow("absolu");
    await expect(storage.read("principal", "../x")).rejects.toThrow("hors du support");
    await expect(storage.write("principal", "a/../../x", bytes("x"))).rejects.toThrow("hors du support");
  });

  it("refuse de suivre un lien symbolique hors du support", async () => {
    const racine = path.join(dir, "support");
    const dehors = path.join(dir, "dehors");
    await mkdir(racine);
    await mkdir(dehors);
    await symlink(dehors, path.join(racine, "lien"));
    const storage = new LocalStorage({ principal: racine });
    await expect(storage.write("principal", "lien/x.txt", bytes("x"))).rejects.toThrow("hors du support");
    await expect(storage.read("principal", "lien/x.txt")).rejects.toThrow("hors du support");
  });

  it("accepte un lien symbolique qui reste dans le support et une racine terminée par /", async () => {
    const racine = path.join(dir, "support");
    await mkdir(path.join(racine, "reel"), { recursive: true });
    await symlink(path.join(racine, "reel"), path.join(racine, "lien"));
    const storage = new LocalStorage({ principal: racine + "/" });
    await storage.write("principal", "lien/x.txt", bytes("ok"));
    expect(new TextDecoder().decode(await storage.read("principal", "reel/x.txt"))).toBe("ok");
    await expect(storage.read("principal", ".")).rejects.not.toThrow("hors du support");
  });

  it("accepte la racine elle-même comme chemin", async () => {
    const storage = new LocalStorage({ principal: dir });
    await expect(storage.read("principal", ".")).rejects.not.toThrow("hors du support");
  });

  it("ping : vrai si tous les supports existent, faux sinon", async () => {
    expect(await new LocalStorage({ principal: dir }).ping()).toBe(true);
    expect(await new LocalStorage({ principal: path.join(dir, "absent") }).ping()).toBe(false);
    expect(await new LocalStorage({ principal: path.join(dir, "f") }).ping()).toBe(false);
  });

  it("ping : faux si la racine est un fichier", async () => {
    const storage = new LocalStorage({ principal: dir });
    await storage.write("principal", "f", bytes("x"));
    expect(await new LocalStorage({ principal: path.join(dir, "f") }).ping()).toBe(false);
  });
});
