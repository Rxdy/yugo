import { fileURLToPath } from "node:url";
import { buildApp } from "./app.js";
import { type Config } from "./config.js";
import { createDatabase, type Database } from "./db/database.js";
import { LocalStorage } from "./storage/storage.js";

export const MIGRATIONS = fileURLToPath(new URL("../drizzle", import.meta.url));

export async function start(config: Config, database?: Database) {
  const { db: c } = config;
  const db = database ?? createDatabase(`postgres://${c.user}:${encodeURIComponent(c.password)}@${c.host}:${c.port}/${c.name}`);
  await db.migrate(MIGRATIONS);
  const app = buildApp({ commit: config.commit, db, storage: new LocalStorage({ principal: config.storageRoot }) }, true);
  await app.listen({ port: config.port, host: "0.0.0.0" });
  return { app, db };
}
