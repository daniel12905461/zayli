<script setup lang="ts">
import { defineAsyncComponent, type Component } from "vue";
import { CONFIG } from "../config";
import { diaAbierto } from "../composables/useAdmin";
import PantallaMensaje from "../componentes/PantallaMensaje.vue";

/**
 * Decide qué mostrar en  #/dia/N :
 *  - fuera de rango   → "Ese día no existe"
 *  - bloqueado        → gatito con mensaje gracioso
 *  - ya llegó su fecha → el componente dias/DiaN.vue (se descarga solo cuando se abre)
 */
const props = defineProps<{ n: number }>();

const archivos = import.meta.glob<{ default: Component }>("../dias/Dia*.vue");

const existe = props.n >= 1 && props.n <= CONFIG.ultimoDia;
const abierto = existe && diaAbierto(props.n);
const cargador = archivos[`../dias/Dia${props.n}.vue`];
const ContenidoDia = abierto && cargador ? defineAsyncComponent(cargador) : null;

const frase = CONFIG.bloqueados[Math.floor(Math.random() * CONFIG.bloqueados.length)] ?? "";
</script>

<template>
  <PantallaMensaje
    v-if="!existe"
    icono="🥀"
    titulo="Ese día no existe"
    :texto="`Solo hay sorpresas del 1 al ${CONFIG.ultimoDia} de diciembre, ${CONFIG.nombre}.`"
  />
  <PantallaMensaje v-else-if="!abierto" icono="🐈‍⬛" :titulo="`¡Quieta ahí, ${CONFIG.nombre}!`" :texto="frase" />
  <component :is="ContenidoDia" v-else-if="ContenidoDia" />
  <PantallaMensaje v-else icono="🛠️" :titulo="`Día ${n}`" texto="Este día aún no tiene contenido." />
</template>
