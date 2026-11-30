<script setup lang="ts">
import PlantillaDia from "../componentes/PlantillaDia.vue";
import type { DatosDia } from "../tipos";

const dia: DatosDia = {
  numero: 3,
  titulo: "Salchipapas a medianoche",
  mensaje: "No necesito un lugar elegante. Con unas salchipapas y tu risa tengo todo.",
  detalle: "🍟 Plan: salchipapas y película",
  fotos: [], // ej: ["img/3-a.jpg", "img/3-b.jpg"] (fotos en public/img)
  tema: "rojo", // rojo | verde | blanco | navidad
  variante: "anillo", // anillo (fotos 3D) | carta (solo texto)
  efecto: ["🍟", "🌹"], // emojis que caen
  fondo: ["🍟", "🌹"] // emojis flotantes
};

// Aquí puedes agregar lógica propia del día (refs, funciones, Three.js, etc.)
</script>

<template>
  <PlantillaDia v-bind="dia">
    <!-- Contenido extra dentro de la tarjeta (opcional) -->

    <template #extra>
      <!-- Contenido extra debajo de la tarjeta (opcional): galerías, juegos, etc. -->
    </template>
  </PlantillaDia>
</template>

<style scoped>
/* CSS solo de este día */
</style>
