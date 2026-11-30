<script setup lang="ts">
import PlantillaDia from "../componentes/PlantillaDia.vue";
import type { DatosDia } from "../tipos";

const dia: DatosDia = {
  numero: 19,
  titulo: "Planes para el próximo año",
  mensaje: "Quiero viajes, comidas nuevas y muchas salchipapas contigo. Anota aquí un plan concreto.",
  detalle: "✈️ Año nuevo, planes nuevos",
  fotos: [], // ej: ["img/19-a.jpg", "img/19-b.jpg"] (fotos en public/img)
  tema: "navidad", // rojo | verde | blanco | navidad
  variante: "anillo", // anillo (fotos 3D) | carta (solo texto)
  efecto: ["✨", "🌹"], // emojis que caen
  fondo: ["✈️", "✨"] // emojis flotantes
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
