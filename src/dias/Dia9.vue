<script setup lang="ts">
import { onMounted, ref } from "vue";
import PlantillaDia from "../componentes/PlantillaDia.vue";
import type { DatosDia } from "../tipos";

const dia: DatosDia = {
  numero: 9,
  titulo: "Uno de mis sueños",
  mensaje: "Cantar esta música en nuestra boda",
  detalle: "Hasta mi final",
  fotos: [], // ej: ["img/9-a.jpg", "img/9-b.jpg"] (fotos en public/img)
  tema: "rojo", // rojo | verde | blanco | navidad
  variante: "carta", // anillo (fotos 3D) | carta (solo texto)
  efecto: ["🤍", "🌹"], // emojis que caen
  fondo: ["🤍", "🌹"] // emojis flotantes
};

const musica = "/audio/dia-9-suenos.m4a";
const reproductorMusica = ref<HTMLAudioElement | null>(null);
const requiereToque = ref(false);

function iniciarMusica() {
  const reproductor = reproductorMusica.value;
  if (!reproductor) return;

  reproductor.play().then(
    () => {
      requiereToque.value = false;
    },
    (error: unknown) => {
      if (error instanceof DOMException && error.name === "NotAllowedError") {
        requiereToque.value = true;
        return;
      }

      console.error("No se pudo iniciar la música del día 9.", error);
    }
  );
}

onMounted(iniciarMusica);
</script>

<template>
  <PlantillaDia v-bind="dia">
    <!-- Contenido extra dentro de la tarjeta (opcional) -->

    <template #extra>
      <section aria-label="Música de fondo" class="mt-4 w-full max-w-sm px-3 text-center sm:mt-6">
        <p class="mb-2 text-sm italic text-crema/90">Mmm, espero que te guste mi interpretación; quiero cantarla con mi piano 🙈😊🥰🎹</p>
        <audio
          ref="reproductorMusica"
          :src="musica"
          autoplay
          loop
          controls
          preload="auto"
          aria-label="Música de fondo para el día 9"
          class="mx-auto w-full"
          @playing="requiereToque = false"
        >
          Tu navegador no puede reproducir este audio.
        </audio>
        <button
          v-if="requiereToque"
          type="button"
          class="mt-3 rounded-full border border-crema/70 px-4 py-2 text-sm text-crema transition hover:bg-crema/15"
          @click="iniciarMusica"
        >
          ▶ Toca para iniciar la música
        </button>
      </section>
    </template>
  </PlantillaDia>
</template>

<style scoped>
/* CSS solo de este día */
</style>
