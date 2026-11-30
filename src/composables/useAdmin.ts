import { ref, watch } from "vue";
import { useRoute } from "vue-router";
import { CONFIG } from "../config";

const CLAVE_SESION = "zayli-admin";
const esAdmin = ref(sessionStorage.getItem(CLAVE_SESION) === "1");

/** Hora actual. Se actualiza cada 30 s para que los días se abran solos a medianoche sin recargar. */
const ahora = ref(Date.now());
window.setInterval(() => (ahora.value = Date.now()), 30_000);

/**
 * Modo admin: entra una vez con  #/?clave=TU_CLAVE  y queda activo mientras
 * no cierres la pestaña. Así ves todos los días aunque todavía no llegue su fecha.
 */
export function useAdmin() {
  const route = useRoute();
  watch(
    () => route.query.clave,
    clave => {
      if (clave === CONFIG.claveAdmin) {
        sessionStorage.setItem(CLAVE_SESION, "1");
        esAdmin.value = true;
      }
    },
    { immediate: true }
  );
  return { esAdmin };
}

/** Momento en que se abre el día n: las 00:00 del día n del mes configurado (hora local) */
export function fechaApertura(n: number): Date {
  return new Date(CONFIG.anio, CONFIG.mes - 1, n, 0, 0, 0);
}

/** ¿Ella puede ver este día? Se abre solo cuando llega su fecha. */
export function diaAbierto(n: number): boolean {
  return esAdmin.value || ahora.value >= fechaApertura(n).getTime();
}
