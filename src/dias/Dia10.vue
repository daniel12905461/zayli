<script setup lang="ts">
import PlantillaDia from "../componentes/PlantillaDia.vue";
import type { DatosDia } from "../tipos";

const dia: DatosDia = {
  numero: 10,
  titulo: "Una cita pendiente",
  mensaje: "Tenemos una cita pendiente y ya la estoy planeando. Pon aquí el lugar, el día y la hora.",
  detalle: "🍽️ Reserva hecha",
  fotos: [], // ej: ["img/10-a.jpg", "img/10-b.jpg"] (fotos en public/img)
  tema: "rojo", // rojo | verde | blanco | navidad
  variante: "anillo", // anillo (fotos 3D) | carta (solo texto)
  efecto: ["🌹", "🍽️"], // emojis que caen
  fondo: ["🍽️", "🌹"] // emojis flotantes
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
