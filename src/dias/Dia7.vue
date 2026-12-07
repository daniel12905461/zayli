<script setup lang="ts">
import PlantillaDia from "../componentes/PlantillaDia.vue";
import type { DatosDia } from "../tipos";

const dia: DatosDia = {
  numero: 7,
  titulo: "Cómo empezó todo",
  mensaje: [
    "Recuerdo esa noche del campamento, cuando me declaré y te dije que me gustabas. Todavía recuerdo esas palabras, quizás no exactas, pero decían algo así:",
    "En mi trabajo\nresolver problemas es lo que hago:\nbuscar la mejor solución,\nla más rápida y eficiente posible.\n\nPero con este problema\ndel corazón\nno pude.\n\nPor eso tuve que sincerarme aquí\ny decirte que me gustas mucho, Zayli."
  ],
  detalle: "💌 Nuestro comienzo",
  fotos: [],
  tema: "rojo",
  variante: "carta",
  efecto: ["🌹", "🌿"],
  fondo: ["🌹", "🌿"]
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
