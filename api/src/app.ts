import Fastify, { type FastifyInstance } from "fastify";
import type { FileStorage } from "./storage/storage.js";

export interface AppDeps {
  commit: string;
  db: { ping(): Promise<boolean> };
  storage: FileStorage;
}

/**
 * Journal : Fastify journalise l'URL des requêtes ; les URLs de Yugo n'ont que des identifiants opaques
 * et les recherches passent en POST (EX-TRA-08). Les en-têtes et corps ne sont jamais journalisés.
 */
export function buildApp(deps: AppDeps, logger: boolean = false): FastifyInstance {
  const app = Fastify({ logger });

  app.get("/health", async (_request, reply) => {
    const [database, storage] = await Promise.all([deps.db.ping(), deps.storage.ping()]);
    const ok = database && storage;
    return reply.code(ok ? 200 : 503).send({ status: ok ? "ok" : "degrade", commit: deps.commit, database, storage });
  });

  return app;
}
