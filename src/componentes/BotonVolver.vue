<script setup lang="ts">
import { RouterLink } from "vue-router";

/** Botón fijo arriba a la izquierda para volver a la lista de días (respeta el notch del iPhone). */
</script>

<template>
  <RouterLink
    class="fixed left-3 top-[max(.75rem,env(safe-area-inset-top))] z-20 rounded-full bg-black/45 px-4 py-1.5 text-sm text-crema no-underline backdrop-blur-sm transition-colors hover:bg-bosque"
    :to="{ name: 'inicio' }"
  >← Días</RouterLink>
</template>
