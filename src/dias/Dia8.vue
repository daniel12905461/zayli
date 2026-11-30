<script setup lang="ts">
import PlantillaDia from "../componentes/PlantillaDia.vue";
import type { DatosDia } from "../tipos";

const dia: DatosDia = {
  numero: 8,
  titulo: "Tu risa",
  mensaje: "Tu risa es mi sonido favorito. Si pudiera guardarla, la pondría de alarma todas las mañanas.",
  detalle: "😊 Mi sonido favorito",
  fotos: [], // ej: ["img/8-a.jpg", "img/8-b.jpg"] (fotos en public/img)
  tema: "verde", // rojo | verde | blanco | navidad
  variante: "anillo", // anillo (fotos 3D) | carta (solo texto)
  efecto: ["🌿", "😊"], // emojis que caen
  fondo: ["😊", "🌿"] // emojis flotantes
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
