<script setup lang="ts">
/** Título del día con su etiqueta pequeña ("Día 5 · Zayli"). */
defineProps<{ numero: number; nombre: string; texto: string }>();
</script>

<template>
  <h1
    class="translate-z-20 px-2 text-center text-[clamp(1.7rem,6vw,3rem)] font-bold italic [text-shadow:0_4px_20px_rgba(0,0,0,.5)]"
  >
    <small class="block text-[.4em] font-normal not-italic uppercase tracking-[.3em] text-suave">
      Día {{ numero }} · {{ nombre }}
    </small>
    {{ texto }}
  </h1>
</template>
