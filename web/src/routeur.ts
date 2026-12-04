import { h } from "vue";
import { createRouter, createWebHistory, type RouterHistory } from "vue-router";
import Page from "./Page.vue";
import { ENTREES } from "./navigation";

export function creerRouteur(history: RouterHistory = createWebHistory()) {
  return createRouter({
    history,
    routes: [
      { path: "/", redirect: ENTREES[0]!.chemin },
      ...ENTREES.map((e) => ({ path: e.chemin, component: () => h(Page, { titre: e.libelle }) })),
    ],
  });
}
