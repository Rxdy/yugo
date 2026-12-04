import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vitest/config";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    vue(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "Yugo",
        short_name: "Yugo",
        lang: "fr",
        display: "standalone",
        theme_color: "#2f6f4f",
        background_color: "#ffffff",
        icons: [],
      },
    }),
  ],
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.ts"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,vue}"],
      // main.ts : câblage de l'application (createApp + montage), couvert par les tests e2e. Exclusion justifiée dans la PR (EX-TRA-14).
      exclude: ["src/main.ts", "src/**/*.test.ts"],
      thresholds: { lines: 100, statements: 100, functions: 100, branches: 100 },
    },
  },
});
