import Fastify, { type FastifyError, type FastifyInstance, type FastifyRequest } from "fastify";
import type { FileStorage } from "./storage/storage.js";

export interface AppDeps {
  commit: string;
  db: { ping(): Promise<boolean> };
  storage: FileStorage;
}

/**
 * Journal (EX-TRA-08) : jamais l'URL brute, ni la query, ni les en-têtes, ni les corps, ni le message des erreurs
 * (celui d'une erreur système contient un chemin de fichier). On journalise la méthode, le motif de la route
 * (« /health », pas l'URL reçue) et le type et le code des erreurs.
 */
export const serializers = {
  req: (request: FastifyRequest) => ({ method: request.method, route: request.routeOptions?.url ?? "inconnue" }),
  // Le type de Fastify exige message et stack dans le résultat ; on les omet volontairement.
  err: (error: FastifyError) => ({ type: error.name, code: error.code }) as never,
};

export function buildApp(deps: AppDeps, logger: boolean = false, stream?: { write(msg: string): void }): FastifyInstance {
  const app = Fastify({ logger: logger ? { serializers, ...(stream && { stream }) } : false });

  // Les gestionnaires par défaut journalisent l'URL (404) ou le message de l'erreur : on les remplace.
  app.setNotFoundHandler((_request, reply) => reply.code(404).send({ erreur: "introuvable" }));
  app.setErrorHandler((err, request, reply) => {
    const error = err as FastifyError;
    // Les erreurs du client (JSON invalide, corps trop gros, validation) gardent leur code 4xx.
    const status = (error.statusCode ?? 500) >= 500 ? 500 : (error.statusCode as number);
    request.log[status >= 500 ? "error" : "info"]({ err: error }, "erreur");
    return reply.code(status).send({ erreur: status >= 500 ? "interne" : "requete invalide" });
  });

  app.get("/health", async (_request, reply) => {
    const [database, storage] = await Promise.all([deps.db.ping(), deps.storage.ping()]);
    const ok = database && storage;
    return reply.code(ok ? 200 : 503).send({ status: ok ? "ok" : "degrade", commit: deps.commit, database, storage });
  });

  return app;
}
