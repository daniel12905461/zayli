<script setup lang="ts">
import { ref } from "vue";
import { CONFIG } from "../config";
import BotonVolver from "./BotonVolver.vue";
import { useInclinacion } from "../composables/useInclinacion";
import { useTema } from "../composables/useTema";
import type { DatosDia } from "../tipos";
import Fondo3D from "./Fondo3D.vue";
import LluviaPetalos from "./LluviaPetalos.vue";
import TituloDia from "./TituloDia.vue";
import AnilloFotos from "./AnilloFotos.vue";
import TarjetaMensaje from "./TarjetaMensaje.vue";

/**
 * Diseño base de un día. Cada archivo dias/DiaN.vue la usa y puede meter
 * contenido propio en los slots:
 *   - default: dentro de la tarjeta, debajo del mensaje
 *   - extra:   debajo de la tarjeta (juegos, galerías, lo que quieras)
 */
const props = withDefaults(defineProps<DatosDia>(), {
  detalle: "",
  enlace: "",
  mostrarTarjeta: true,
  fotos: () => [],
  tema: "rojo",
  variante: "anillo",
  efecto: () => ["🌹", "🌿"],
  fondo: () => ["🌹", "🌿"]
});

const escena = ref<HTMLElement | null>(null);
useTema(props.tema);
useInclinacion(escena);
document.title = `Día ${props.numero} 🌹`;
</script>

<template>
  <BotonVolver />

  <div
    ref="escena"
    class="relative flex min-h-dvh flex-col items-center justify-center px-3 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[calc(env(safe-area-inset-top)_+_3.5rem)] transform-3d transition-transform duration-150 ease-out"
  >
    <Fondo3D :emojis="fondo" />
    <TituloDia :numero="numero" :nombre="CONFIG.nombre" :texto="titulo" />

    <AnilloFotos v-if="variante === 'anillo'" :fotos="fotos" :relleno="fondo" :efecto="efecto" />

    <TarjetaMensaje
      v-if="mostrarTarjeta"
      :mensaje="mensaje"
      :detalle="detalle"
      :enlace="enlace"
      :grande="variante === 'carta'"
    >
      <slot />
    </TarjetaMensaje>

    <slot name="extra" />

    <div v-if="variante === 'anillo'" class="mt-6 text-center text-xs opacity-75">Arrastra para girar las fotos ✨</div>
  </div>

  <LluviaPetalos :emojis="efecto" />
</template>
