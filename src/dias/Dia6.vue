<script setup lang="ts">
import PlantillaDia from "../componentes/PlantillaDia.vue";
import type { DatosDia } from "../tipos";

const dia: DatosDia = {
  numero: 6,
  titulo: "Blanco paz",
  mensaje: "Blanco como la calma que me das. Contigo el ruido de afuera se apaga.",
  detalle: "🤍 Paz",
  fotos: [], // ej: ["img/6-a.jpg", "img/6-b.jpg"] (fotos en public/img)
  tema: "blanco", // rojo | verde | blanco | navidad
  variante: "anillo", // anillo (fotos 3D) | carta (solo texto)
  efecto: ["🤍", "🕊️"], // emojis que caen
  fondo: ["🤍", "🕊️"] // emojis flotantes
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
