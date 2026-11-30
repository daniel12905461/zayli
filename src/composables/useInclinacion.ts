import { onMounted, onUnmounted, type Ref } from "vue";

/** Inclina un elemento en 3D siguiendo el mouse o el giroscopio del celular. */
export function useInclinacion(elemento: Ref<HTMLElement | null>, maxX = 18, maxY = 12) {
  const inclinar = (x: number, y: number) => {
    if (elemento.value) {
      elemento.value.style.transform = `rotateX(${-y * maxY}deg) rotateY(${x * maxX}deg)`;
    }
  };
  const lim = (v: number) => Math.max(-1, Math.min(1, v));

  const alMover = (e: PointerEvent) => {
    if (e.buttons) return; // mientras arrastra algo no se inclina
    inclinar(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5);
  };
  const alGirar = (e: DeviceOrientationEvent) => {
    if (e.gamma === null || e.beta === null) return;
    inclinar(lim(e.gamma / 45) / 2, lim((e.beta - 45) / 45) / 2);
  };

  onMounted(() => {
    window.addEventListener("pointermove", alMover);
    window.addEventListener("deviceorientation", alGirar);
  });
  onUnmounted(() => {
    window.removeEventListener("pointermove", alMover);
    window.removeEventListener("deviceorientation", alGirar);
  });
}
