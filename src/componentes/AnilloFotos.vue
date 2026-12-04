<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import { AnilloThree } from "../lib/AnilloThree";

/** Carrusel de fotos en 3D con Three.js. Si el dispositivo no tiene WebGL, muestra las fotos en fila. */
const props = withDefaults(
  defineProps<{ fotos?: string[]; relleno?: string[]; efecto?: string[] }>(),
  { fotos: () => [], relleno: () => ["🌹", "🌿"], efecto: () => ["🌹", "🌿"] }
);

const contenedor = ref<HTMLElement | null>(null);
const conWebGL = AnilloThree.soportado();
let anillo: AnilloThree | null = null;

// Respaldo sin WebGL: hasta 6 tarjetas
const respaldo = computed(() =>
  props.fotos.length ? props.fotos.slice(0, 6) : props.relleno.concat(props.relleno, props.relleno).slice(0, 6)
);

onMounted(() => {
  if (!conWebGL || !contenedor.value) return;
  anillo = new AnilloThree({ fotos: props.fotos, relleno: props.relleno, efecto: props.efecto });
  anillo.montar(contenedor.value);
});
onUnmounted(() => anillo?.destruir());
</script>

<template>
  <div
    v-if="conWebGL"
    ref="contenedor"
    class="my-2 h-[clamp(11rem,28vh,18rem)] w-full max-w-[32rem] translate-z-10"
  ></div>
  <div v-else class="my-4 flex flex-wrap justify-center gap-2">
    <div
      v-for="(item, i) in respaldo"
      :key="i"
      class="flex h-32 w-24 items-center justify-center rounded-[.9rem] border-[3px] border-crema bg-linear-160 from-sangre to-bosque bg-cover bg-center text-5xl shadow-[0_0_20px_rgba(0,0,0,.6)]"
      :style="fotos.length ? { backgroundImage: `url('${item}')` } : undefined"
    >{{ fotos.length ? "" : item }}</div>
  </div>
</template>
