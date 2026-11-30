<script setup lang="ts">
import PlantillaDia from "../componentes/PlantillaDia.vue";
import type { DatosDia } from "../tipos";

const dia: DatosDia = {
  numero: 25,
  titulo: "Feliz Navidad, Zayli",
  mensaje: [
    "Llegamos al día 25. Cada día fue una excusa para decirte lo que siento.",
    "Gracias por ser mi rosa roja, mi calma blanca y mi esperanza verde.",
    "Feliz Navidad, mi amor. Te amo."
  ],
  detalle: "🎄 Te amo",
  fotos: [], // ej: ["img/25-a.jpg", "img/25-b.jpg"] (fotos en public/img)
  tema: "navidad", // rojo | verde | blanco | navidad
  variante: "carta", // anillo (fotos 3D) | carta (solo texto)
  efecto: ["❄️", "🌹", "✨"], // emojis que caen
  fondo: ["🎄", "🌹"] // emojis flotantes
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
