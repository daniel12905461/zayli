<script setup lang="ts">
import PlantillaDia from "../componentes/PlantillaDia.vue";
import type { DatosDia } from "../tipos";

const dia: DatosDia = {
  numero: 24,
  titulo: "Nochebuena",
  mensaje: [
    "Esta noche solo quiero estar contigo.",
    "Gracias por cada día de este mes y por cada recuerdo que construimos.",
    "Mañana te espero con la última sorpresa."
  ],
  detalle: "🎄 Nochebuena",
  fotos: [], // ej: ["img/24-a.jpg", "img/24-b.jpg"] (fotos en public/img)
  tema: "navidad", // rojo | verde | blanco | navidad
  variante: "carta", // anillo (fotos 3D) | carta (solo texto)
  efecto: ["❄️", "🌹"], // emojis que caen
  fondo: ["🎄", "🌟"] // emojis flotantes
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
