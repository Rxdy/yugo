<script setup lang="ts">
defineProps<{ titre: string }>();
</script>

<template>
  <h1>{{ titre }}</h1>
  <p class="doux">Cette page arrive bientôt.</p>
</template>

<style scoped>
.doux { color: var(--couleur-texte-doux); }
</style>
