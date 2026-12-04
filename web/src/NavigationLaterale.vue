<script setup lang="ts">
import { ENTREES } from "./navigation";
</script>

<template>
  <nav class="navigation" aria-label="Navigation principale">
    <RouterLink v-for="e in ENTREES" :key="e.chemin" :to="e.chemin">{{ e.libelle }}</RouterLink>
  </nav>
</template>

<style scoped>
/* Barre à gauche sur ordinateur, barre du bas sur mobile (D21). */
.navigation {
  position: fixed;
  display: flex;
  background: var(--couleur-surface);
  border: 0 solid var(--couleur-bordure);
  top: 0;
  bottom: 0;
  left: 0;
  width: 14rem;
  flex-direction: column;
  gap: 0.25rem;
  padding: 1rem;
  border-right-width: 1px;
}
a { color: var(--couleur-texte); text-decoration: none; padding: 0.6rem 0.8rem; border-radius: 0.5rem; }
a.router-link-active { background: var(--couleur-accent); color: var(--couleur-accent-texte); }
@media (max-width: 640px) {
  .navigation {
    top: auto;
    width: auto;
    right: 0;
    flex-direction: row;
    justify-content: space-around;
    padding: 0.5rem;
    border-right-width: 0;
    border-top-width: 1px;
  }
}
</style>
