import { expect, test } from "@playwright/test";

// EX-TRA-05 : la navigation est présente aux deux largeurs ; à gauche sur ordinateur, en bas sur mobile (D21).
for (const [nom, largeur, hauteur] of [
  ["ordinateur", 1280, 800],
  ["mobile", 390, 800],
] as const) {
  test(`navigation présente sur ${nom}`, async ({ page }) => {
    await page.setViewportSize({ width: largeur, height: hauteur });
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Navigation principale" });
    await expect(nav.getByRole("link")).toHaveText(["Mes fichiers", "Galerie", "Réglages"]);
    const boite = (await nav.boundingBox())!;
    if (nom === "ordinateur") {
      // colonne à gauche : pleine hauteur, étroite
      expect([boite.x, boite.height]).toEqual([0, hauteur]);
      expect(boite.width).toBeLessThan(largeur / 2);
    } else {
      // barre en bas : pleine largeur, collée au bas, courte
      expect([boite.x, boite.width, boite.y + boite.height]).toEqual([0, largeur, hauteur]);
      expect(boite.height).toBeLessThan(hauteur / 4);
    }
  });
}
