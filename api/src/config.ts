import { readFileSync } from "node:fs";

export interface Config {
  port: number;
  commit: string;
  storageRoot: string;
  db: { host: string; port: number; name: string; user: string; password: string };
}

type Env = Record<string, string | undefined>;

function required(env: Env, key: string): string {
  const value = env[key];
  if (!value) throw new Error(`Variable manquante : ${key}`);
  return value;
}

function port(valeur: string | undefined, defaut: number, nom: string): number {
  const n = valeur === undefined ? defaut : Number(valeur);
  if (!Number.isInteger(n) || n < 1 || n > 65535) throw new Error(`Port invalide : ${nom}`);
  return n;
}

/** Le mot de passe est lu dans un fichier : jamais dans l'environnement (EX-TRA-07). */
export function loadConfig(env: Env, read: (path: string) => string = (p) => readFileSync(p, "utf8")): Config {
  const password = read(required(env, "YUGO_DB_PASSWORD_FILE")).trim();
  if (!password) throw new Error("Mot de passe de base vide");
  return {
    port: port(env.YUGO_PORT, 3000, "YUGO_PORT"),
    commit: env.YUGO_COMMIT ?? "inconnu",
    storageRoot: required(env, "YUGO_STORAGE_ROOT"),
    db: {
      host: required(env, "YUGO_DB_HOST"),
      port: port(env.YUGO_DB_PORT, 5432, "YUGO_DB_PORT"),
      name: required(env, "YUGO_DB_NAME"),
      user: required(env, "YUGO_DB_USER"),
      password,
    },
  };
}
