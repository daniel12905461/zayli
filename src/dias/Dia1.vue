<script setup lang="ts">
import { ref } from "vue";
import { CONFIG } from "../config";
import { useTema } from "../composables/useTema";
import { useInclinacion } from "../composables/useInclinacion";
import BotonVolver from "../componentes/BotonVolver.vue";
import Fondo3D from "../componentes/Fondo3D.vue";
import LluviaPetalos from "../componentes/LluviaPetalos.vue";
import TituloDia from "../componentes/TituloDia.vue";
import CartaPergamino from "../componentes/CartaPergamino.vue";

/** Día 1: una carta en pergamino con sello de cera. */
useTema("rojo");
document.title = "Día 1 🌹";

// Solo el fondo se inclina con el mouse o el celular; la carta queda quieta para leerla bien
const fondo = ref<HTMLElement | null>(null);
useInclinacion(fondo, 10, 6);

// Se enciende la lluvia de pétalos cuando la carta termina de abrirse
const abierta = ref(false);

// ====== EDITA AQUÍ EL TEXTO DE LA CARTA ======
const carta = {
  fecha: "1 de diciembre de 2026",
  saludo: `Mi querida ${CONFIG.nombre},`,
  parrafos: [
    "Hoy empieza algo que preparé con mucho cariño: veinticinco días, veinticinco sorpresas, una por cada día que falta para Navidad. Quería que cada mañana tuvieras una razón más para sonreír y que supieras que alguien piensa en ti desde que despierta.",
    "Empiezo con una rosa roja, de ese rojo intenso, color sangre, que tanto te gusta. La elegí porque se parece a lo que siento por ti: es intensa, es sincera y no pasa desapercibida. Las rosas de verdad se marchitan, pero esta la guardé aquí para que dure todo lo que dure lo nuestro, y ojalá sea para siempre.",
    "Me gusta todo de ti: cómo te ríes cuando algo te causa gracia de verdad, cómo cantas las canciones de Ashley como si fueran tuyas, y hasta cómo se te iluminan los ojos frente a una sopa de maní o un plato de salchipapas. Contigo lo simple se vuelve especial.",
    "No sé qué nos traerá cada día de este mes, pero sí sé con quién quiero vivirlos. Gracias por elegirme, por tu paciencia y por llenar mi vida de color: rojo como tus rosas, verde como la esperanza y blanco como la paz que me das."
  ],
  despedida: "Con todo mi amor, hoy y siempre,",
  firma: "Tu amor", // cambia por tu nombre
  posdata: "P.D. Mañana se abre otra sorpresa. No hagas trampa, curiosa 😌",
  sello: CONFIG.nombre.charAt(0), // letra del sello de cera
  enlace: "" // opcional: link de una canción de Ashley
};
</script>

<template>
  <BotonVolver />

  <!-- Fondo con emojis flotando en 3D -->
  <div ref="fondo" class="pointer-events-none fixed inset-0 transform-3d transition-transform duration-150 ease-out">
    <Fondo3D :emojis="['🌹', '🌿']" />
  </div>

  <main
    class="relative z-10 flex min-h-dvh flex-col items-center px-3 pb-[max(3rem,env(safe-area-inset-bottom))] pt-[calc(env(safe-area-inset-top)_+_4rem)] sm:px-6"
  >
    <TituloDia :numero="1" :nombre="CONFIG.nombre" texto="Una carta para ti" />

    <div class="mt-8 w-full sm:mt-10">
      <CartaPergamino v-bind="carta" @abierta="abierta = true" />
    </div>
  </main>

  <LluviaPetalos v-if="abierta" :emojis="['🌹', '🌿']" :intervalo="450" />
</template>
