import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { createDatabase, poolOptions } from "../src/db/database.js";

const settings = { host: "localhost", port: 55432, name: "yugo", user: "yugo", password: "yugo" };
const migrations = fileURLToPath(new URL("../drizzle", import.meta.url));

describe("Database", () => {
  it("passe les réglages à pg sans les assembler en URL, avec un délai de connexion", () => {
    expect(poolOptions({ host: "h", port: 1, name: "n", user: "a@b:c", password: "p@ss/word" })).toEqual({
      host: "h",
      port: 1,
      database: "n",
      user: "a@b:c",
      password: "p@ss/word",
      connectionTimeoutMillis: 2000,
    });
  });

  it("applique les migrations, répond au ping, puis se ferme", async () => {
    const db = createDatabase(settings);
    await db.migrate(migrations);
    await db.migrate(migrations);
    expect(await db.ping()).toBe(true);
    await db.close();
  });

  it("ping est faux quand la base est injoignable", async () => {
    const db = createDatabase({ ...settings, host: "127.0.0.1", port: 1 });
    expect(await db.ping()).toBe(false);
    await db.close();
  });
});
