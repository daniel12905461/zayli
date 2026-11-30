<script setup lang="ts">
/** Emojis grandes flotando a distinta profundidad (efecto parallax 3D). */
const props = withDefaults(defineProps<{ emojis?: string[] }>(), {
  emojis: () => ["🌹", "🌿"]
});

const capas = [
  { i: 0, s: 160, x: 2, y: 8, z: -250 },
  { i: 0, s: 110, x: 78, y: 60, z: -150 },
  { i: 1, s: 130, x: 80, y: 5, z: -300 },
  { i: 1, s: 90, x: 6, y: 70, z: -120 }
];

const emoji = (i: number) => props.emojis[i % props.emojis.length];
</script>

<template>
  <div
    v-for="(c, idx) in capas"
    :key="idx"
    class="pointer-events-none absolute drop-shadow-[0_0_20px_rgba(0,0,0,.4)]"
    aria-hidden="true"
    :style="{
      fontSize: `clamp(${Math.round(c.s * 0.4)}px, ${(c.s / 12).toFixed(1)}vw, ${c.s}px)`,
      left: c.x + '%',
      top: c.y + '%',
      transform: `translateZ(${c.z}px)`
    }"
  >{{ emoji(c.i) }}</div>
</template>
