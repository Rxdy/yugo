import { describe, expect, it } from "vitest";
import { loadConfig } from "../src/config.js";

const env = {
  YUGO_DB_HOST: "db",
  YUGO_DB_NAME: "yugo",
  YUGO_DB_USER: "u",
  YUGO_DB_PASSWORD_FILE: "/run/secrets/db_password",
  YUGO_STORAGE_ROOT: "/data",
};

describe("loadConfig", () => {
  it("lit le mot de passe dans un fichier et applique les valeurs par défaut", () => {
    const config = loadConfig(env, (p) => (p === "/run/secrets/db_password" ? "secret\n" : ""));
    expect(config).toEqual({
      port: 3000,
      commit: "inconnu",
      storageRoot: "/data",
      db: { host: "db", port: 5432, name: "yugo", user: "u", password: "secret" },
    });
  });

  it("prend le port, le commit et le port de base fournis", () => {
    const config = loadConfig({ ...env, YUGO_PORT: "8080", YUGO_COMMIT: "abc", YUGO_DB_PORT: "6543" }, () => "x");
    expect([config.port, config.commit, config.db.port]).toEqual([8080, "abc", 6543]);
  });

  it("lit le fichier réel par défaut", () => {
    expect(() => loadConfig({ ...env, YUGO_DB_PASSWORD_FILE: "/inexistant" })).toThrow();
  });

  it.each([["0"], ["abc"], [""], ["70000"], ["3.5"]])("refuse le port %j", (valeur) => {
    expect(() => loadConfig({ ...env, YUGO_PORT: valeur }, () => "x")).toThrow("YUGO_PORT");
    expect(() => loadConfig({ ...env, YUGO_DB_PORT: valeur }, () => "x")).toThrow("YUGO_DB_PORT");
  });

  it("refuse un mot de passe vide", () => {
    expect(() => loadConfig(env, () => " \n")).toThrow("vide");
  });

  it("refuse une variable manquante", () => {
    expect(() => loadConfig({ ...env, YUGO_DB_HOST: undefined }, () => "x")).toThrow("YUGO_DB_HOST");
  });

  it("n'accepte pas de mot de passe en clair dans l'environnement", () => {
    expect(() => loadConfig({ ...env, YUGO_DB_PASSWORD_FILE: undefined, YUGO_DB_PASSWORD: "x" }, () => "x")).toThrow(
      "YUGO_DB_PASSWORD_FILE",
    );
  });
});
