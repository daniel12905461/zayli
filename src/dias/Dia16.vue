<script setup lang="ts">
import PlantillaDia from "../componentes/PlantillaDia.vue";
import type { DatosDia } from "../tipos";

const dia: DatosDia = {
  numero: 16,
  titulo: "Una promesa",
  mensaje: [
    "Te prometo escucharte cuando estés mal y celebrarte cuando estés bien.",
    "Te prometo seguir sorprendiéndote.",
    "Cambia o agrega las promesas que quieras cumplirle."
  ],
  detalle: "🤝 Promesa",
  fotos: [], // ej: ["img/16-a.jpg", "img/16-b.jpg"] (fotos en public/img)
  tema: "rojo", // rojo | verde | blanco | navidad
  variante: "carta", // anillo (fotos 3D) | carta (solo texto)
  efecto: ["🌹", "🌿"], // emojis que caen
  fondo: ["🌹", "🌿"] // emojis flotantes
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
