import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["test/**/*.test.ts"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      // main.ts : trois lignes de câblage (lire l'environnement, appeler start). Exclusion justifiée dans la PR (EX-TRA-14).
      exclude: ["src/main.ts"],
      thresholds: { lines: 100, statements: 100, functions: 100, branches: 100 },
    },
  },
});
