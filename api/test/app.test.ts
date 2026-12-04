import { describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";

const storage = (ok: boolean) => ({ ping: async () => ok, write: async () => {}, read: async () => new Uint8Array() });
const db = (ok: boolean) => ({ ping: async () => ok });

describe("/health", () => {
  it("répond 200 avec le commit exécuté quand base et stockage répondent", async () => {
    const res = await buildApp({ commit: "abc123", db: db(true), storage: storage(true) }).inject("/health");
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ status: "ok", commit: "abc123", database: true, storage: true });
  });

  it.each([
    [false, true],
    [true, false],
  ])("répond 503 si la base (%s) ou le stockage (%s) est en panne", async (d, s) => {
    const res = await buildApp({ commit: "c", db: db(d), storage: storage(s) }).inject("/health");
    expect(res.statusCode).toBe(503);
    expect(res.json().status).toBe("degrade");
  });

  it("ne journalise que si on le demande", () => {
    expect(buildApp({ commit: "c", db: db(true), storage: storage(true) }).log.level).not.toBe("info");
    expect(buildApp({ commit: "c", db: db(true), storage: storage(true) }, true).log.level).toBe("info");
  });
});

describe("journal (EX-TRA-08)", () => {
  const lignes: string[] = [];
  const stream = { write: (msg: string) => void lignes.push(msg) };

  it("n'écrit ni l'URL brute, ni la query, ni le message d'une erreur système", async () => {
    lignes.length = 0;
    const secret = "/secret-π.jpg";
    const app = buildApp({ commit: "c", db: db(true), storage: storage(true) }, true, stream);
    app.get("/boom", async () => {
      throw Object.assign(new Error("ENOENT: no such file or directory, open '/data/principal/photo-de-mamie.jpg'"), {
        code: "ENOENT",
      });
    });
    await app.inject(secret);
    await app.inject("/health?q=photo-de-mamie");
    await app.inject("/boom");
    const journal = lignes.join("");
    expect(journal).toContain("/health");
    expect(journal).toContain('"code":"ENOENT"');
    for (const interdit of ["secret", "π", "mamie", "photo", "/data"]) expect(journal).not.toContain(interdit);
  });

  it("garde le code 4xx des erreurs du client et répond 500 pour les autres", async () => {
    const app = buildApp({ commit: "c", db: db(true), storage: storage(true) });
    app.post("/echo", async (request) => request.body);
    app.get("/panne", async () => {
      throw Object.assign(new Error("x"), { statusCode: 503 });
    });
    const json = { "content-type": "application/json" };
    expect((await app.inject({ method: "POST", url: "/echo", headers: json, payload: "{" })).statusCode).toBe(400);
    expect((await app.inject({ method: "POST", url: "/echo", headers: { "content-type": "x/y" }, payload: "a" })).statusCode).toBe(415);
    expect((await app.inject("/panne")).statusCode).toBe(500);
  });
});
