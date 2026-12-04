export interface Entree {
  chemin: string;
  libelle: string;
}

/** Les trois entrées de la navigation, en français, sans jargon (EX-TRA-05). */
export const ENTREES: Entree[] = [
  { chemin: "/fichiers", libelle: "Mes fichiers" },
  { chemin: "/galerie", libelle: "Galerie" },
  { chemin: "/reglages", libelle: "Réglages" },
];
