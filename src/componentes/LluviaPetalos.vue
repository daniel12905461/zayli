<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";

/** Lluvia de emojis (pétalos, nieve, etc.). */
const props = withDefaults(defineProps<{ emojis?: string[]; intervalo?: number }>(), {
  emojis: () => ["🌹", "🌿"],
  intervalo: 600
});

interface Petalo {
  id: number;
  emoji: string;
  izquierda: number;
  tamano: number;
  duracion: number;
}

const petalos = ref<Petalo[]>([]);
let siguienteId = 0;
let timer: number | undefined;

function elegir(): string {
  const [primero, ...resto] = props.emojis;
  if (resto.length && Math.random() > 0.8) return resto[Math.floor(Math.random() * resto.length)] ?? "🌹";
  return primero ?? "🌹";
}

function soltar() {
  const p: Petalo = {
    id: siguienteId++,
    emoji: elegir(),
    izquierda: Math.random() * 100,
    tamano: 14 + Math.random() * 20,
    duracion: 6 + Math.random() * 6
  };
  petalos.value.push(p);
  window.setTimeout(() => {
    petalos.value = petalos.value.filter(x => x.id !== p.id);
  }, p.duracion * 1000);
}

onMounted(() => {
  // Respeta a quien prefiere menos movimiento
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  timer = window.setInterval(soltar, props.intervalo);
});
onUnmounted(() => window.clearInterval(timer));
</script>

<template>
  <div aria-hidden="true">
    <span
      v-for="p in petalos"
      :key="p.id"
      class="pointer-events-none fixed -top-8 z-0 animate-cae"
      :style="{ left: p.izquierda + 'vw', fontSize: p.tamano + 'px', animationDuration: p.duracion + 's' }"
    >{{ p.emoji }}</span>
  </div>
</template>
