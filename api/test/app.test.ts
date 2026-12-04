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
