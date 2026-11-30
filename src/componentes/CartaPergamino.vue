<script setup lang="ts">
import "@fontsource/great-vibes";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import { computed, onUnmounted, ref } from "vue";
import RodilloPergamino from "./RodilloPergamino.vue";
import RosaDibujada from "./RosaDibujada.vue";

/**
 * Carta en pergamino: empieza enrollada con lazo y sello de cera.
 * Al tocar el sello se desenrolla y el texto aparece párrafo por párrafo.
 */
const props = withDefaults(
  defineProps<{
    saludo: string;
    parrafos: string[];
    despedida?: string;
    firma?: string;
    fecha?: string;
    posdata?: string;
    /** Letra grabada en el sello de cera */
    sello?: string;
    /** Enlace opcional a una canción */
    enlace?: string;
    /** Marca de beso junto a la firma */
    beso?: boolean;
  }>(),
  { despedida: "", firma: "", fecha: "", posdata: "", sello: "♥", enlace: "", beso: true }
);

const emit = defineEmits<{ abierta: [] }>();

type Estado = "cerrada" | "abriendo" | "abierta";
const estado = ref<Estado>("cerrada");
const visible = computed(() => estado.value === "abierta");
let temporizador: number | undefined;

const calma = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function abrir() {
  if (estado.value !== "cerrada") return;
  estado.value = "abriendo";
  temporizador = window.setTimeout(
    () => {
      estado.value = "abierta";
      emit("abierta");
    },
    calma ? 0 : 1700
  );
}
onUnmounted(() => window.clearTimeout(temporizador));

/** Orden de aparición: fecha, saludo, cada párrafo, adorno, despedida, firma, posdata */
const pasoParrafo = (i: number) => 2 + i;
const pasoFinal = computed(() => 2 + props.parrafos.length);

function aparecer(paso: number) {
  return {
    class: visible.value ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3",
    style: { transitionDelay: visible.value && !calma ? `${200 + paso * 650}ms` : "0ms" }
  };
}
</script>

<template>
  <div class="relative mx-auto w-full max-w-xl">
    <!-- luz cálida de vela detrás de la carta -->
    <div
      class="pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgba(255,190,120,.32),transparent)] blur-2xl"
      aria-hidden="true"
    ></div>

    <RodilloPergamino />

    <!-- Papel: se desenrolla animando la altura (0fr → 1fr) -->
    <div
      class="grid transition-[grid-template-rows] duration-[1700ms] ease-in-out motion-reduce:duration-0"
      :class="estado === 'cerrada' ? 'grid-rows-[0fr]' : 'grid-rows-[1fr]'"
    >
      <div class="overflow-hidden">
        <article class="pergamino relative mx-3 px-6 py-8 text-[#3b1d0c] sm:mx-5 sm:px-12 sm:py-12">
          <RosaDibujada
            class="mx-auto mb-1 h-20 w-16 transition duration-1000 sm:h-24 sm:w-20"
            v-bind="aparecer(0)"
          />
          <p
            v-if="fecha"
            class="text-right font-carta text-sm italic opacity-75 transition duration-1000 sm:text-base"
            v-bind="aparecer(0)"
          >
            {{ fecha }}
          </p>

          <h2
            class="mb-5 mt-2 font-caligrafia text-4xl leading-tight text-sangre transition duration-1000 sm:text-5xl"
            v-bind="aparecer(1)"
          >
            {{ saludo }}
          </h2>

          <p
            v-for="(texto, i) in parrafos"
            :key="i"
            class="mb-4 text-justify font-carta text-lg leading-relaxed hyphens-auto transition duration-1000 sm:text-xl"
            :class="
              i === 0
                ? 'first-letter:float-left first-letter:mr-2 first-letter:font-caligrafia first-letter:text-6xl first-letter:leading-[.8] first-letter:text-sangre'
                : ''
            "
            v-bind="aparecer(pasoParrafo(i))"
          >
            {{ texto }}
          </p>

          <p class="my-6 text-center text-2xl text-sangre/80 transition duration-1000" v-bind="aparecer(pasoFinal)">
            ❧ ❦ ☙
          </p>

          <div class="relative text-right transition duration-1000" v-bind="aparecer(pasoFinal + 1)">
            <p v-if="despedida" class="font-carta text-lg italic sm:text-xl">{{ despedida }}</p>
            <p v-if="firma" class="mt-1 font-caligrafia text-4xl text-sangre sm:text-5xl">{{ firma }}</p>
            <span
              v-if="beso"
              class="absolute -bottom-4 right-24 rotate-[-18deg] text-4xl opacity-70 mix-blend-multiply sm:right-32"
              aria-hidden="true"
              >💋</span
            >
          </div>

          <p
            v-if="posdata"
            class="mt-8 font-carta text-base italic opacity-80 transition duration-1000 sm:text-lg"
            v-bind="aparecer(pasoFinal + 2)"
          >
            {{ posdata }}
          </p>

          <div v-if="enlace" class="mt-6 text-center transition duration-1000" v-bind="aparecer(pasoFinal + 3)">
            <a class="btn-rosa" :href="enlace" target="_blank" rel="noopener">🎵 Escucha nuestra canción</a>
          </div>
        </article>
      </div>
    </div>

    <RodilloPergamino />

    <!-- Lazo y sello de cera (solo mientras está cerrada) -->
    <Transition
      leave-active-class="transition duration-700 ease-in"
      leave-to-class="opacity-0 scale-150 rotate-12"
    >
      <button
        v-if="estado === 'cerrada'"
        type="button"
        class="group absolute inset-x-0 top-0 z-20 flex h-18 items-center justify-center sm:h-20"
        aria-label="Abrir la carta"
        @click="abrir"
      >
        <!-- lazo -->
        <span
          class="absolute -bottom-2 -top-2 left-1/2 w-7 -translate-x-1/2 bg-[linear-gradient(90deg,#4a0000,#a3081c_50%,#4a0000)] shadow-md"
        ></span>
        <span
          class="absolute left-1/2 top-[85%] h-16 w-5 origin-top -translate-x-[110%] rotate-[14deg] bg-[linear-gradient(90deg,#4a0000,#a3081c_50%,#4a0000)] [clip-path:polygon(0_0,100%_0,100%_100%,50%_85%,0_100%)]"
        ></span>
        <span
          class="absolute left-1/2 top-[85%] h-16 w-5 origin-top translate-x-[10%] rotate-[-14deg] bg-[linear-gradient(90deg,#4a0000,#a3081c_50%,#4a0000)] [clip-path:polygon(0_0,100%_0,100%_100%,50%_85%,0_100%)]"
        ></span>

        <!-- sello -->
        <span class="relative grid size-20 place-items-center transition duration-300 group-hover:scale-110 group-active:scale-95 sm:size-24">
          <span class="absolute inset-0 animate-ping rounded-full bg-sangre/30 motion-reduce:animate-none"></span>
          <span class="sello absolute -left-1 top-3 size-6 rounded-full"></span>
          <span class="sello absolute -right-1 bottom-4 size-5 rounded-full"></span>
          <span class="sello absolute bottom-0 left-4 size-4 rounded-full"></span>
          <span class="sello relative grid size-full place-items-center rounded-full">
            <span class="grid size-[78%] place-items-center rounded-full border-2 border-[#ff8a99]/30">
              <span class="font-caligrafia text-4xl text-[#ffc2c8]/85 [text-shadow:0_-1px_0_rgba(0,0,0,.5),0_1px_0_rgba(255,255,255,.25)] sm:text-5xl">
                {{ sello }}
              </span>
            </span>
          </span>
        </span>
      </button>
    </Transition>

    <p
      v-if="estado === 'cerrada'"
      class="mt-10 animate-pulse text-center text-base text-crema/90 motion-reduce:animate-none sm:text-lg"
    >
      Toca el sello para abrir tu carta 💌
    </p>
  </div>
</template>

<style scoped>
/* Textura de pergamino: ruido fino, centro claro y bordes envejecidos */
.pergamino {
  background-color: #f1dfb8;
  background-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .45 0 0 0 0 .3 0 0 0 0 .12 0 0 0 .2 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"),
    radial-gradient(ellipse at 50% 45%, rgb(255 250 235 / 0.75), transparent 65%),
    radial-gradient(ellipse at 0 0, rgb(120 70 20 / 0.28), transparent 45%),
    radial-gradient(ellipse at 100% 0, rgb(120 70 20 / 0.22), transparent 45%),
    radial-gradient(ellipse at 0 100%, rgb(120 70 20 / 0.25), transparent 45%),
    radial-gradient(ellipse at 100% 100%, rgb(120 70 20 / 0.3), transparent 45%);
  box-shadow:
    inset 0 0 50px rgb(110 60 15 / 0.45),
    inset 0 0 10px rgb(80 40 10 / 0.5),
    0 20px 50px rgb(0 0 0 / 0.5);
}

/* Cera roja con brillo */
.sello {
  background: radial-gradient(circle at 35% 30%, #d4142f 0%, #8a0303 45%, #3d0008 100%);
  box-shadow:
    inset 0 2px 4px rgb(255 120 140 / 0.35),
    inset 0 -4px 8px rgb(0 0 0 / 0.45),
    0 4px 10px rgb(0 0 0 / 0.5);
}
</style>
