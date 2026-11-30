<script setup lang="ts">
import PlantillaDia from "../componentes/PlantillaDia.vue";
import type { DatosDia } from "../tipos";

const dia: DatosDia = {
  numero: 7,
  titulo: "Cómo empezó todo",
  mensaje: [
    "Escribe aquí cómo se conocieron.",
    "Cuenta el primer recuerdo que tienes de ella y por qué lo guardas.",
    "Termina con una frase corta que le haga sonreír."
  ],
  detalle: "💌 Nuestro comienzo",
  fotos: [], // ej: ["img/7-a.jpg", "img/7-b.jpg"] (fotos en public/img)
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
