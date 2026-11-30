<script setup lang="ts">
import PlantillaDia from "../componentes/PlantillaDia.vue";
import type { DatosDia } from "../tipos";

const dia: DatosDia = {
  numero: 9,
  titulo: "Lo que me encanta de ti",
  mensaje: [
    "Me encanta cómo te emocionas con lo que te gusta.",
    "Me encanta que seas honesta incluso cuando cuesta.",
    "Me encanta que contigo hasta lo simple se vuelve un plan.",
    "Agrega aquí tus propios motivos."
  ],
  detalle: "🌹 Motivos",
  fotos: [], // ej: ["img/9-a.jpg", "img/9-b.jpg"] (fotos en public/img)
  tema: "blanco", // rojo | verde | blanco | navidad
  variante: "carta", // anillo (fotos 3D) | carta (solo texto)
  efecto: ["🤍", "🌹"], // emojis que caen
  fondo: ["🤍", "🌹"] // emojis flotantes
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
