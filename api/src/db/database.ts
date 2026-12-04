import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import pg from "pg";

export interface Database {
  ping(): Promise<boolean>;
  migrate(folder: string): Promise<void>;
  close(): Promise<void>;
}

export interface DatabaseSettings {
  host: string;
  port: number;
  name: string;
  user: string;
  password: string;
}

/** Options passées telles quelles à pg : aucune URL à assembler, donc aucun caractère à encoder. */
export function poolOptions(s: DatabaseSettings): pg.PoolConfig {
  return {
    host: s.host,
    port: s.port,
    database: s.name,
    user: s.user,
    password: s.password,
    connectionTimeoutMillis: 2000,
  };
}

export function createDatabase(settings: DatabaseSettings): Database {
  const pool = new pg.Pool(poolOptions(settings));
  const db = drizzle(pool);
  return {
    async ping() {
      try {
        await pool.query("select 1");
        return true;
      } catch {
        return false;
      }
    },
    migrate: (folder) => migrate(db, { migrationsFolder: folder }),
    close: () => pool.end(),
  };
}
