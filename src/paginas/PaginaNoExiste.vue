<script setup lang="ts">
import { CONFIG } from "../config";
import PantallaMensaje from "../componentes/PantallaMensaje.vue";
</script>

<template>
  <PantallaMensaje
    icono="🥀"
    titulo="Ese día no existe"
    :texto="`Solo hay sorpresas del 1 al ${CONFIG.ultimoDia} de diciembre, ${CONFIG.nombre}.`"
  />
</template>
