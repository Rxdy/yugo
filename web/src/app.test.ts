import { mount } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";
import { describe, expect, it } from "vitest";
import App from "./App.vue";
import { ENTREES } from "./navigation";
import { creerRouteur } from "./routeur";

async function monter(chemin = "/") {
  const routeur = creerRouteur(createMemoryHistory());
  await routeur.push(chemin);
  await routeur.isReady();
  return mount(App, { global: { plugins: [routeur] } });
}

describe("application", () => {
  it("redirige l'accueil vers Mes fichiers", async () => {
    const app = await monter("/");
    expect(app.find("h1").text()).toBe("Mes fichiers");
  });

  it.each(ENTREES)("affiche la page $libelle", async ({ chemin, libelle }) => {
    const app = await monter(chemin);
    expect(app.find("h1").text()).toBe(libelle);
    expect(app.text()).toContain("Cette page arrive bientôt.");
  });

  it("propose la navigation en français", async () => {
    const app = await monter();
    expect(app.findAll("nav a").map((a) => a.text())).toEqual(["Mes fichiers", "Galerie", "Réglages"]);
  });

  it("utilise le routeur du navigateur par défaut", () => {
    expect(creerRouteur().options.history.base).toBe("");
  });
});
