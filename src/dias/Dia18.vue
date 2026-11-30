<script setup lang="ts">
import PlantillaDia from "../componentes/PlantillaDia.vue";
import type { DatosDia } from "../tipos";

const dia: DatosDia = {
  numero: 18,
  titulo: "Lo que aprendí contigo",
  mensaje: [
    "Aprendí que la paciencia también es una forma de amar.",
    "Aprendí que los planes simples son los mejores.",
    "Escribe aquí lo que de verdad aprendiste de ella."
  ],
  detalle: "📖 Aprendizajes",
  fotos: [], // ej: ["img/18-a.jpg", "img/18-b.jpg"] (fotos en public/img)
  tema: "verde", // rojo | verde | blanco | navidad
  variante: "carta", // anillo (fotos 3D) | carta (solo texto)
  efecto: ["🌿", "📖"], // emojis que caen
  fondo: ["📖", "🌿"] // emojis flotantes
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
