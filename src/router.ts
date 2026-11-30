import { createRouter, createWebHashHistory } from "vue-router";
import PaginaInicio from "./paginas/PaginaInicio.vue";
import PaginaDia from "./paginas/PaginaDia.vue";
import PaginaNoExiste from "./paginas/PaginaNoExiste.vue";

// Hash history: las URLs quedan como  sitio.com/#/dia/5  y funcionan en cualquier hosting
// sin configurar redirecciones.
export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: "/", name: "inicio", component: PaginaInicio },
    { path: "/dia/:n(\\d+)", name: "dia", component: PaginaDia, props: r => ({ n: Number(r.params.n) }) },
    { path: "/:resto(.*)*", name: "no-existe", component: PaginaNoExiste }
  ],
  scrollBehavior: () => ({ top: 0 })
});
