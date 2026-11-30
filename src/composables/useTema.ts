import { onMounted, onUnmounted } from "vue";
import type { Tema } from "../tipos";

/** Pone la clase tema-* en <body> mientras la página está abierta. */
export function useTema(tema: Tema) {
  const clase = "tema-" + tema;
  onMounted(() => document.body.classList.add(clase));
  onUnmounted(() => document.body.classList.remove(clase));
}
