import { describe, expect, it, vi } from "vitest";
import type { Config } from "../src/config.js";
import { MIGRATIONS, start } from "../src/server.js";

const config: Config = {
  port: 0,
  commit: "abc",
  storageRoot: process.cwd(),
  db: { host: "127.0.0.1", port: 1, name: "n", user: "u", password: "p@ss/word" },
};

describe("start", () => {
  it("migre au démarrage, puis sert /health", async () => {
    const db = { ping: async () => true, migrate: vi.fn(async () => {}), close: async () => {} };
    const { app } = await start(config, db);
    expect(db.migrate).toHaveBeenCalledWith(MIGRATIONS);
    const res = await app.inject("/health");
    expect(res.json()).toMatchObject({ status: "ok", commit: "abc" });
    await app.close();
  });

  it("construit sa propre connexion quand aucune n'est fournie (base injoignable : échec de migration)", async () => {
    await expect(start(config)).rejects.toThrow(/Failed query/);
  });
});
