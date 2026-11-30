<script setup lang="ts">
import PlantillaDia from "../componentes/PlantillaDia.vue";
import type { DatosDia } from "../tipos";

const dia: DatosDia = {
  numero: 2,
  titulo: "Sopa de maní",
  mensaje: "Hay sabores que saben a casa. Una sopa de maní contigo sabe mejor que cualquier restaurante.",
  detalle: "🥜 Plan: cocinarla juntos",
  fotos: [], // ej: ["img/2-a.jpg", "img/2-b.jpg"] (fotos en public/img)
  tema: "verde", // rojo | verde | blanco | navidad
  variante: "anillo", // anillo (fotos 3D) | carta (solo texto)
  efecto: ["🥜", "🌿"], // emojis que caen
  fondo: ["🥜", "🍲"] // emojis flotantes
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
