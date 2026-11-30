<script setup lang="ts">
import { ref } from "vue";
import { RouterLink } from "vue-router";
import { useInclinacion } from "../composables/useInclinacion";
import Fondo3D from "./Fondo3D.vue";
import LluviaPetalos from "./LluviaPetalos.vue";

/** Pantalla con un icono y un mensaje (día bloqueado, día inexistente). */
defineProps<{ icono: string; titulo: string; texto: string }>();

const escena = ref<HTMLElement | null>(null);
useInclinacion(escena);
</script>

<template>
  <div
    ref="escena"
    class="relative flex min-h-dvh flex-col items-center justify-center px-3 py-8 transform-3d transition-transform duration-150 ease-out"
  >
    <Fondo3D />
    <div class="max-w-lg translate-z-25 px-2 text-center">
      <div class="animate-flota text-[clamp(4.5rem,18vw,6rem)] motion-reduce:animate-none">{{ icono }}</div>
      <h1 class="my-3 text-3xl font-bold italic [text-shadow:0_4px_20px_rgba(0,0,0,.6)] sm:text-4xl">{{ titulo }}</h1>
      <p class="text-lg leading-relaxed sm:text-xl">{{ texto }}</p>
      <RouterLink class="btn-rosa mt-5" :to="{ name: 'inicio' }">← Volver</RouterLink>
    </div>
  </div>
  <LluviaPetalos />
</template>
