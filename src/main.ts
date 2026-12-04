import { createApp } from "vue";
import App from "./App.vue";
import { router } from "./router";
import "./estilos/estilos.css";

const versionKey = "zayli-version";

async function verificarVersion() {
  try {
    const res = await fetch(`./version.json?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const { version } = (await res.json()) as { version?: string };
    if (!version) return;
    const actual = localStorage.getItem(versionKey);
    if (actual && actual !== version) {
      localStorage.setItem(versionKey, version);
      location.reload();
      return;
    }
    localStorage.setItem(versionKey, version);
  } catch {
    // sin bloqueo si no se puede verificar
  }
}

createApp(App).use(router).mount("#app");
void verificarVersion();
setInterval(verificarVersion, 60_000);
