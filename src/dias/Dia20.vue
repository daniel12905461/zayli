<script setup lang="ts">
import PlantillaDia from "../componentes/PlantillaDia.vue";
import type { DatosDia } from "../tipos";

const dia: DatosDia = {
  numero: 20,
  titulo: "Chocolate caliente",
  mensaje: "Frío afuera, chocolate caliente adentro y tú al lado. Esa es mi idea de Navidad.",
  detalle: "☕ Plan de invierno",
  fotos: [], // ej: ["img/20-a.jpg", "img/20-b.jpg"] (fotos en public/img)
  tema: "navidad", // rojo | verde | blanco | navidad
  variante: "anillo", // anillo (fotos 3D) | carta (solo texto)
  efecto: ["❄️", "☕"], // emojis que caen
  fondo: ["☕", "❄️"] // emojis flotantes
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
