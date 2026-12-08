<script setup lang="ts">
import { ref } from "vue";
import PlantillaDia from "../componentes/PlantillaDia.vue";
import type { DatosDia } from "../tipos";

const dia: DatosDia = {
  numero: 8,
  titulo: "Tu sonrisa",
  mensaje: "Tu risa es mi sonido favorito. Si pudiera guardarla, la pondría de alarma todas las mañanas.",
  detalle: "😊 Mi sonido favorito",
  mostrarTarjeta: false,
  fotos: [],
  tema: "verde", // rojo | verde | blanco | navidad
  variante: "carta", // anillo (fotos 3D) | carta (solo texto)
  efecto: ["🌿", "😊"], // emojis que caen
  fondo: ["😊", "🌿"] // emojis flotantes
};

const foto = "/img/dia-8-sonrisa.jpeg";
const video = "/video/dia-8-sonrisa.mp4";
const musica = "/audio/dia-8-musica.mp3";
const mostrarFoto = ref(false);
const reproductorMusica = ref<HTMLAudioElement | null>(null);
const requiereToque = ref(false);

function ralentizarVideo(event: Event) {
  const elemento = event.currentTarget;
  if (elemento instanceof HTMLVideoElement) elemento.playbackRate = 0.15;
}

function iniciarMusica() {
  const reproductor = reproductorMusica.value;
  if (!reproductor) return;

  reproductor.currentTime = 14;
  reproductor.play().then(
    () => {
      requiereToque.value = false;
    },
    (error: unknown) => {
      if (error instanceof DOMException && error.name === "NotAllowedError") {
        requiereToque.value = true;
        return;
      }

      console.error("No se pudo iniciar la música del día 8.", error);
    }
  );
}

// Aquí puedes agregar lógica propia del día (refs, funciones, Three.js, etc.)
</script>

<template>
  <PlantillaDia v-bind="dia">
    <!-- Contenido extra dentro de la tarjeta (opcional) -->

    <template #extra>
      <section aria-label="Recuerdos de tu sonrisa" class="mt-3 w-full max-w-[42rem] px-2 sm:mt-5 sm:px-4">
        <Transition name="recuerdo" mode="out-in">
          <video
            v-if="!mostrarFoto"
            key="video"
            :poster="foto"
            autoplay
            muted
            playsinline
            preload="auto"
            aria-label="Video de Zayli, reproducido sin sonido"
            class="mx-auto block h-[min(52svh,30rem)] w-full rounded-xl border-4 border-crema bg-black object-contain shadow-xl sm:h-[min(68svh,40rem)] sm:rounded-2xl"
            @loadedmetadata="ralentizarVideo"
            @ended="mostrarFoto = true"
          >
            <source :src="video" type="video/mp4" />
            Tu navegador no puede reproducir este video.
          </video>
          <img
            v-else
            key="foto"
            :src="foto"
            alt="Zayli sonriendo junto a su motocicleta"
            class="mx-auto block h-[min(52svh,30rem)] w-full rounded-xl border-4 border-crema object-contain shadow-xl sm:h-[min(68svh,40rem)] sm:rounded-2xl"
          />
        </Transition>
      </section>
      <p class="mt-3 w-full max-w-2xl px-4 text-center text-base italic leading-relaxed text-crema drop-shadow sm:mt-5 sm:px-6 sm:text-xl">
        Tu sonrisa tiene algo mágico: ilumina mis días y hace que cualquier momento a tu lado se vuelva inolvidable.
      </p>
      <section aria-label="Música de fondo" class="mt-4 w-full max-w-sm px-3 text-center sm:mt-6">
        <p class="mb-2 text-sm italic text-crema/90">🎵 Una canción para acompañar este recuerdo</p>
        <audio
          ref="reproductorMusica"
          :src="musica"
          loop
          controls
          preload="auto"
          aria-label="Música de fondo para el día 8"
          class="mx-auto w-full"
          @loadedmetadata="iniciarMusica"
        >
          Tu navegador no puede reproducir este audio.
        </audio>
        <button
          v-if="requiereToque"
          type="button"
          class="mt-3 rounded-full border border-crema/70 px-4 py-2 text-sm text-crema transition hover:bg-crema/15"
          @click="iniciarMusica"
        >
          ▶ Activar música desde el segundo 14
        </button>
      </section>
    </template>
  </PlantillaDia>
</template>

<style scoped>
.recuerdo-enter-active,
.recuerdo-leave-active {
  transition: opacity 1.4s ease;
}

.recuerdo-enter-from,
.recuerdo-leave-to {
  opacity: 0;
}
</style>
