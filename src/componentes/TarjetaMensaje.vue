<script setup lang="ts">
import { computed } from "vue";

/** Tarjeta con el mensaje del día. El slot permite agregar contenido extra dentro. */
const props = withDefaults(
  defineProps<{
    mensaje: string | string[];
    detalle?: string;
    enlace?: string;
    textoEnlace?: string;
    grande?: boolean;
  }>(),
  { detalle: "", enlace: "", textoEnlace: "🎵 Escuchar", grande: false }
);

const parrafos = computed(() => (Array.isArray(props.mensaje) ? props.mensaje : [props.mensaje]));
</script>

<template>
  <div
    class="mt-3 w-[92%] rounded-[1.1rem] border-4 border-acento bg-crema/95 text-center text-vino shadow-[0_20px_50px_rgba(0,0,0,.5)]"
    :class="grande ? 'max-w-2xl p-6 sm:p-9' : 'max-w-xl p-5 sm:p-7'"
  >
    <p
      v-for="(texto, i) in parrafos"
      :key="i"
      class="mb-3 whitespace-pre-line"
      :class="grande ? 'text-[1.15rem] leading-[1.75]' : 'text-[1.05rem] leading-relaxed'"
    >{{ texto }}</p>
    <slot />
    <span v-if="detalle" class="inline-block rounded-full bg-acento px-4 py-2 text-base text-crema">{{ detalle }}</span>
    <template v-if="enlace">
      <br />
      <a class="btn-rosa mt-3" :href="enlace" target="_blank" rel="noopener">{{ textoEnlace }}</a>
    </template>
  </div>
</template>
