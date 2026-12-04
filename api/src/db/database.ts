import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import pg from "pg";

export interface Database {
  ping(): Promise<boolean>;
  migrate(folder: string): Promise<void>;
  close(): Promise<void>;
}

export function createDatabase(connectionString: string): Database {
  const pool = new pg.Pool({ connectionString });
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
