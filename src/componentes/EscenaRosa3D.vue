<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { EscenaRosa } from "../lib/EscenaRosa";

/** Fondo 3D de pantalla completa con la rosa (Three.js). Emite "corazon" cuando se forma el corazón. */
const emit = defineEmits<{ corazon: [] }>();

const contenedor = ref<HTMLElement | null>(null);
let escena: EscenaRosa | null = null;

onMounted(() => {
  if (!contenedor.value) return;
  escena = new EscenaRosa({ alFormarCorazon: () => emit("corazon") });
  escena.montar(contenedor.value);
});
onUnmounted(() => escena?.destruir());

defineExpose({ formarCorazon: () => escena?.formarCorazon() });
</script>

<template>
  <div ref="contenedor" class="fixed inset-0 z-0" aria-hidden="true"></div>
</template>
