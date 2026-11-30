<script setup lang="ts">
import PlantillaDia from "../componentes/PlantillaDia.vue";
import type { DatosDia } from "../tipos";

const dia: DatosDia = {
  numero: 5,
  titulo: "Verde esperanza",
  mensaje: "Verde como tu color favorito y como lo que siento cuando pienso en el futuro contigo.",
  detalle: "💚 Tu color",
  fotos: [], // ej: ["img/5-a.jpg", "img/5-b.jpg"] (fotos en public/img)
  tema: "verde", // rojo | verde | blanco | navidad
  variante: "anillo", // anillo (fotos 3D) | carta (solo texto)
  efecto: ["🌿", "💚"], // emojis que caen
  fondo: ["🌿", "💚"] // emojis flotantes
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
