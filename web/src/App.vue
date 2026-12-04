<script setup lang="ts">
import NavigationLaterale from "./NavigationLaterale.vue";
</script>

<template>
  <NavigationLaterale />
  <main class="contenu"><RouterView /></main>
</template>

<style scoped>
.contenu { margin-left: 14rem; padding: 1.5rem; }
@media (max-width: 640px) {
  .contenu { margin-left: 0; padding-bottom: 5rem; }
}
</style>
