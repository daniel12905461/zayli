<script setup lang="ts">
import PlantillaDia from "../componentes/PlantillaDia.vue";
import type { DatosDia } from "../tipos";

const dia: DatosDia = {
  numero: 12,
  titulo: "Abrazos",
  mensaje: "Hay problemas que se arreglan con un abrazo de diez segundos. Hoy te debo varios.",
  detalle: "🫂 Abrazos pendientes",
  fotos: [], // ej: ["img/12-a.jpg", "img/12-b.jpg"] (fotos en public/img)
  tema: "blanco", // rojo | verde | blanco | navidad
  variante: "anillo", // anillo (fotos 3D) | carta (solo texto)
  efecto: ["🤍", "🫂"], // emojis que caen
  fondo: ["🫂", "🤍"] // emojis flotantes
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
