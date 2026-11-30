<script setup lang="ts">
import { onUnmounted, ref } from "vue";
import { RouterLink } from "vue-router";
import { CONFIG } from "../config";
import { diaAbierto } from "../composables/useAdmin";
import { soportaWebGL } from "../lib/webgl";
import EscenaRosa3D from "../componentes/EscenaRosa3D.vue";
import LluviaPetalos from "../componentes/LluviaPetalos.vue";

/**
 * Portada: rosa 3D a pantalla completa y, al bajar, la lista de días.
 * Los días bloqueados se pueden tocar y muestran el mensaje gracioso.
 */
const numeros = Array.from({ length: CONFIG.ultimoDia }, (_, i) => i + 1);
document.title = `Para ${CONFIG.nombre} 🌹`;

const con3D = soportaWebGL();
const rosa = ref<InstanceType<typeof EscenaRosa3D> | null>(null);
const teAmo = ref(false);
let temporizador: number | undefined;

function alFormarCorazon() {
  teAmo.value = true;
  window.clearTimeout(temporizador);
  temporizador = window.setTimeout(() => (teAmo.value = false), 5000);
}

function verDias() {
  document.getElementById("dias")?.scrollIntoView({ behavior: "smooth" });
}

onUnmounted(() => window.clearTimeout(temporizador));
</script>

<template>
  <EscenaRosa3D v-if="con3D" ref="rosa" @corazon="alFormarCorazon" />
  <LluviaPetalos v-else />

  <!-- Portada: deja pasar los toques a la rosa salvo en los botones -->
  <section
    class="pointer-events-none relative z-10 flex min-h-dvh flex-col items-center justify-between px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(2.5rem,env(safe-area-inset-top))] text-center"
  >
    <header class="animate-aparece">
      <p class="text-xs uppercase tracking-[.35em] text-suave sm:text-sm">
        {{ CONFIG.ultimoDia }} días hasta Navidad
      </p>
      <h1
        class="mt-2 text-5xl font-bold italic leading-tight [text-shadow:0_4px_24px_rgba(0,0,0,.7)] sm:text-6xl lg:text-7xl"
      >
        Para ti, <span class="text-suave">{{ CONFIG.nombre }}</span>
      </h1>
    </header>

    <div v-if="!con3D" class="animate-latido text-[clamp(6rem,30vw,10rem)] motion-reduce:animate-none">🌹</div>

    <footer class="flex flex-col items-center gap-3">
      <Transition
        enter-active-class="transition duration-700 ease-out"
        enter-from-class="opacity-0 scale-75"
        leave-active-class="transition duration-700 ease-in"
        leave-to-class="opacity-0"
      >
        <p
          v-if="teAmo"
          class="text-3xl font-bold italic text-crema [text-shadow:0_0_24px_#ff2040,0_2px_8px_#000] sm:text-4xl"
        >
          Te amo, {{ CONFIG.nombre }} ❤
        </p>
      </Transition>

      <button
        v-if="con3D"
        type="button"
        class="pointer-events-auto rounded-full border border-crema/30 bg-black/30 px-5 py-2 text-sm backdrop-blur-md transition hover:bg-sangre/70 active:scale-95"
        @click="rosa?.formarCorazon()"
      >
        Toca la rosa ❤
      </button>
      <button
        type="button"
        class="pointer-events-auto flex flex-col items-center text-sm opacity-80 transition hover:opacity-100"
        @click="verDias"
      >
        Ver los días
        <span class="animate-bounce text-2xl motion-reduce:animate-none" aria-hidden="true">↓</span>
      </button>
    </footer>
  </section>

  <!-- Lista de días -->
  <section
    id="dias"
    class="relative z-10 mx-auto w-full max-w-4xl px-3 pb-[max(3rem,env(safe-area-inset-bottom))] pt-10 sm:px-4"
  >
    <div class="rounded-3xl border border-crema/15 bg-black/35 p-4 shadow-2xl backdrop-blur-md sm:p-8">
      <h2 class="mb-1 text-center text-3xl font-bold italic sm:text-4xl">Nuestros días</h2>
      <p class="mb-6 text-center text-sm opacity-75 sm:text-base">Cada día se abre una sorpresa nueva 🌹</p>

      <div class="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-7">
        <RouterLink
          v-for="n in numeros"
          :key="n"
          class="block rounded-2xl border py-3 text-center text-lg text-crema no-underline transition duration-300 active:scale-95"
          :class="
            diaAbierto(n)
              ? 'border-hoja bg-crema/10 shadow-[0_0_14px_var(--color-hoja)] hover:-translate-y-1 hover:bg-crema/20'
              : 'border-dashed border-crema/40 bg-crema/5 opacity-60 hover:-rotate-3'
          "
          :to="{ name: 'dia', params: { n } }"
        >
          <b class="block text-3xl">{{ diaAbierto(n) ? "🌹" : "🔒" }}</b>{{ n }}
        </RouterLink>
      </div>
    </div>
  </section>
</template>
