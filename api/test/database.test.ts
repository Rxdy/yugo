import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { createDatabase } from "../src/db/database.js";

const url = process.env.YUGO_TEST_DATABASE_URL ?? "postgres://yugo:yugo@localhost:55432/yugo";
const migrations = fileURLToPath(new URL("../drizzle", import.meta.url));

describe("Database", () => {
  it("applique les migrations, répond au ping, puis se ferme", async () => {
    const db = createDatabase(url);
    await db.migrate(migrations);
    await db.migrate(migrations);
    expect(await db.ping()).toBe(true);
    await db.close();
  });

  it("ping est faux quand la base est injoignable", async () => {
    const db = createDatabase("postgres://x:x@127.0.0.1:1/x");
    expect(await db.ping()).toBe(false);
    await db.close();
  });
});
