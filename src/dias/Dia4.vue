<script setup lang="ts">
import PlantillaDia from "../componentes/PlantillaDia.vue";
import type { DatosDia } from "../tipos";

const dia: DatosDia = {
  numero: 4,
  titulo: "Tu música",
  mensaje: "Hay canciones de Ashley que suenan y pienso en ti. Esta es nuestra banda sonora.",
  detalle: "🎵 Pon aquí el enlace de la canción",
  enlace: "", // link de la canción (opcional)
  fotos: [], // ej: ["img/4-a.jpg", "img/4-b.jpg"] (fotos en public/img)
  tema: "blanco", // rojo | verde | blanco | navidad
  variante: "anillo", // anillo (fotos 3D) | carta (solo texto)
  efecto: ["🎵", "🤍"], // emojis que caen
  fondo: ["🎵", "🤍"] // emojis flotantes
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
