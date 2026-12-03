<script setup lang="ts">
import { ref } from "vue";
import "@fontsource/great-vibes";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import { CONFIG } from "../config";
import { useTema } from "../composables/useTema";
import BotonVolver from "../componentes/BotonVolver.vue";

useTema("rojo");
document.title = "Día 3 · Reflexiones para la vida";

const parrafos = [
  "Shakespeare una vez dijo, definiendo qué es la vida, usó una definición que me impresionó por lo cruda, fría y triste. Dijo: «La vida no es más que un cuento contado por un idiota, lleno de ruido y de furia, que no tiene ningún sentido».",
  "A veces, en mis momentos de soledad y tristeza, en mis momentos de desesperación, cuando siento que no hay salida, he llegado a la misma conclusión. Pero...",
  "Se me vienen a la mente las palabras: «Yo he venido para que tengan vida y vida en abundancia». Fueron las palabras de Jesús, y me pongo a pensar: Yo he venido para que tengan vida, vida, vida; una vida en abundancia, no una vida de sobrevivir cada día, una vida de abundancia, de felicidad, de correr hasta las alturas, de conquistar tus sueños, de no vivir como las gallinas escarbando la tierra; una vida en abundancia, una vida de volar sobre las alturas, de vivir feliz.",
  "Y para eso solo hay un camino. Él dice: «Yo soy el camino, la verdad y la vida»."
];

const abierta = ref(false);
const motas = Array.from({ length: 24 }, (_, i) => ({
  x: (i * 37 + 9) % 100,
  y: (i * 61 + 13) % 100,
  tamano: 2 + (i % 4) * 1.4,
  retardo: -(i * 1.35),
  duracion: 9 + (i % 5) * 2.4
}));

function abrir() {
  abierta.value = true;
}

function cerrar() {
  abierta.value = false;
}
</script>

<template>
  <BotonVolver />

  <main class="escena" :class="{ abierta }" lang="es">
    <div class="resplandor" aria-hidden="true"></div>
    <div class="grano" aria-hidden="true"></div>
    <div class="motas" aria-hidden="true">
      <span
        v-for="(mota, i) in motas"
        :key="i"
        :style="{
          left: mota.x + '%',
          top: mota.y + '%',
          width: mota.tamano + 'px',
          height: mota.tamano + 'px',
          animationDelay: mota.retardo + 's',
          animationDuration: mota.duracion + 's'
        }"
      ></span>
    </div>

    <header class="cabecera">
      <p class="etiqueta"><span></span> Día 3 · Diciembre 2026 <span></span></p>
      <h1>Reflexiones <em>para la vida</em></h1>
      <p class="destello" aria-hidden="true">✦</p>
    </header>

    <section class="escena-carta" aria-label="Carta del día 3">
      <Transition name="sobre">
        <button
          v-if="!abierta"
          type="button"
          class="sobre"
          aria-label="Romper el sello y abrir la carta del día 3"
          @click="abrir"
        >
          <span class="brillo-sobre" aria-hidden="true"></span>
          <span class="pliegue" aria-hidden="true"></span>
          <span class="solapa" aria-hidden="true"></span>
          <span class="marca">Día 03 <i>✦</i> una reflexión</span>
          <span class="sello" aria-hidden="true"><span>{{ CONFIG.nombre.charAt(0) }}</span></span>
          <span class="instruccion">Rompe el sello para leer</span>
        </button>
      </Transition>

      <Transition name="carta">
        <article v-if="abierta" class="carta">
          <div class="carta-cabecera">
            <span>3 · XII · 2026</span>
            <span class="cruz" aria-hidden="true">✦</span>
            <span>Para {{ CONFIG.nombre }}</span>
          </div>

          <div class="carta-texto">
            <p
              v-for="(parrafo, i) in parrafos"
              :key="i"
              :style="{ animationDelay: 620 + i * 380 + 'ms' }"
            >{{ parrafo }}</p>
          </div>

          <div class="carta-pie" aria-hidden="true">❧ &nbsp; ✦ &nbsp; ☙</div>
        </article>
      </Transition>
    </section>

    <Transition name="suave">
      <div v-if="abierta" class="acciones">
        <button type="button" class="cerrar" @click="cerrar">Volver a cerrar</button>
        <p class="pie">Que nunca falte luz para seguir adelante.</p>
      </div>
    </Transition>
  </main>
</template>

<style scoped>
.escena {
  position: relative;
  display: flex;
  min-height: 100dvh;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
  padding: max(5.2rem, calc(env(safe-area-inset-top) + 4rem)) clamp(0.9rem, 4vw, 2rem)
    max(2.5rem, env(safe-area-inset-bottom));
  background:
    radial-gradient(ellipse 60% 42% at 50% 8%, rgb(214 161 90 / 0.24), transparent 70%),
    radial-gradient(ellipse 50% 40% at 8% 88%, rgb(31 77 43 / 0.5), transparent 75%),
    radial-gradient(ellipse 45% 35% at 96% 70%, rgb(103 30 30 / 0.28), transparent 75%),
    linear-gradient(168deg, #101a17 0%, #142019 48%, #0a1010 100%);
  isolation: isolate;
}

.resplandor {
  position: absolute;
  z-index: -2;
  top: -18rem;
  left: 50%;
  width: min(58rem, 140vw);
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(circle, rgb(255 207 128 / 0.22), rgb(200 130 60 / 0.07) 42%, transparent 68%);
  transform: translateX(-50%) scale(0.8);
  transition: transform 1.8s ease, opacity 1.8s ease;
  animation: respirar 7s ease-in-out infinite;
}

.abierta .resplandor {
  opacity: 0.65;
  transform: translateX(-50%) scale(1.15);
}

.grano {
  position: absolute;
  z-index: -1;
  inset: 0;
  opacity: 0.3;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='r'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23r)' opacity='.35'/%3E%3C/svg%3E");
}

.motas {
  position: absolute;
  z-index: -1;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.motas span {
  position: absolute;
  border-radius: 50%;
  background: #ffdda1;
  box-shadow: 0 0 10px 2px rgb(255 199 112 / 0.45);
  opacity: 0;
  animation: subir linear infinite;
}

.cabecera {
  z-index: 1;
  width: min(100%, 42rem);
  text-align: center;
  animation: entrar 1s ease-out both;
}

.etiqueta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  margin: 0 0 0.9rem;
  color: #d9bd8e;
  font-size: clamp(0.6rem, 2.4vw, 0.72rem);
  letter-spacing: 0.28em;
  text-transform: uppercase;
}

.etiqueta span {
  width: clamp(1.2rem, 6vw, 2.6rem);
  height: 1px;
  background: linear-gradient(90deg, transparent, #c9a469);
}

.etiqueta span:last-child {
  transform: rotate(180deg);
}

.cabecera h1 {
  margin: 0;
  color: #fff2d8;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: clamp(2.5rem, 10vw, 4.6rem);
  font-weight: 400;
  letter-spacing: -0.035em;
  line-height: 0.92;
  text-shadow: 0 6px 30px rgb(0 0 0 / 0.45);
}

.cabecera h1 em {
  display: block;
  margin-top: 0.08em;
  color: #e2bd7c;
  font-family: "Great Vibes", cursive;
  font-size: 0.82em;
  font-weight: 400;
  letter-spacing: 0;
  line-height: 1.1;
}

.destello {
  margin: 0.7rem 0 0;
  color: #c9a469;
  font-size: 0.8rem;
  opacity: 0.75;
}

.escena-carta {
  position: relative;
  z-index: 1;
  display: grid;
  width: min(100%, 42rem);
  place-items: center;
  margin-top: clamp(1.8rem, 5vh, 3rem);
}

.sobre {
  position: relative;
  grid-area: 1 / 1;
  width: min(30rem, 92vw);
  aspect-ratio: 1.55;
  border: 1px solid rgb(91 56 24 / 0.45);
  border-radius: 5px;
  background: linear-gradient(155deg, #f0dcb4 0%, #d6b785 48%, #b99462 100%);
  box-shadow:
    0 2rem 4rem rgb(0 0 0 / 0.5),
    inset 0 0 45px rgb(112 63 20 / 0.28);
  cursor: pointer;
  transition: transform 400ms ease, box-shadow 400ms ease;
}

.sobre:hover {
  transform: translateY(-6px) rotate(-1deg);
  box-shadow: 0 2.6rem 5rem rgb(0 0 0 / 0.58), inset 0 0 45px rgb(112 63 20 / 0.28);
}

.sobre:active {
  transform: translateY(-2px) scale(0.99);
}

.sobre:focus-visible {
  outline: 2px solid #f4d79f;
  outline-offset: 6px;
}

.brillo-sobre {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(ellipse at 50% 30%, rgb(255 250 225 / 0.7), transparent 62%);
}

.pliegue {
  position: absolute;
  z-index: 1;
  inset: 0;
  background: linear-gradient(180deg, rgb(255 244 214 / 0.4), rgb(115 72 30 / 0.16));
  clip-path: polygon(0 100%, 50% 38%, 100% 100%);
}

.solapa {
  position: absolute;
  z-index: 3;
  top: 0;
  left: 0;
  width: 100%;
  height: 72%;
  background: linear-gradient(165deg, #f8e7c2 0%, #e8ce9e 55%, #c9a570 100%);
  clip-path: polygon(0 0, 100% 0, 50% 100%);
  filter: drop-shadow(0 6px 5px rgb(85 47 16 / 0.28));
}

.marca {
  position: absolute;
  z-index: 4;
  top: 15%;
  left: 50%;
  color: #6c4724;
  font-size: clamp(0.6rem, 2.2vw, 0.75rem);
  letter-spacing: 0.26em;
  text-transform: uppercase;
  white-space: nowrap;
  transform: translateX(-50%);
}

.marca i {
  font-style: normal;
  color: #9b2d22;
}

.sello {
  position: absolute;
  z-index: 5;
  top: 54%;
  left: 50%;
  display: grid;
  width: clamp(4.2rem, 16vw, 5.4rem);
  aspect-ratio: 1;
  place-items: center;
  border-radius: 48% 52% 46% 54% / 52% 47% 53% 48%;
  background: radial-gradient(circle at 34% 28%, #e04447 0%, #a51120 42%, #5c0610 100%);
  box-shadow:
    inset 0 2px 5px rgb(255 170 170 / 0.4),
    inset 0 -6px 10px rgb(0 0 0 / 0.45),
    0 8px 18px rgb(70 10 10 / 0.5);
  transform: translate(-50%, -50%);
  animation: sello-vivo 3.5s ease-in-out infinite;
}

.sobre:hover .sello {
  transform: translate(-50%, -50%) scale(1.08) rotate(-4deg);
}

.sello span {
  display: grid;
  width: 78%;
  aspect-ratio: 1;
  place-items: center;
  border: 1px solid rgb(255 190 190 / 0.4);
  border-radius: 50%;
  color: #ffdada;
  font-family: "Great Vibes", cursive;
  font-size: clamp(2rem, 8vw, 2.8rem);
  line-height: 1;
  text-shadow: 0 -1px 1px rgb(0 0 0 / 0.5), 0 1px 1px rgb(255 255 255 / 0.2);
}

.instruccion {
  position: absolute;
  left: 50%;
  bottom: -2.8rem;
  color: rgb(250 237 210 / 0.85);
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: clamp(0.95rem, 3.6vw, 1.15rem);
  font-style: italic;
  white-space: nowrap;
  transform: translateX(-50%);
}

.carta {
  position: relative;
  grid-area: 1 / 1;
  width: 100%;
  padding: clamp(1.6rem, 5vw, 3rem) clamp(1.2rem, 5.5vw, 3.4rem) clamp(1.6rem, 4vw, 2.4rem);
  border-radius: 3px 12px 5px 14px / 12px 4px 14px 5px;
  color: #3b2412;
  background-color: #f0dcae;
  background-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .43 0 0 0 0 .27 0 0 0 0 .1 0 0 0 .16 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"),
    radial-gradient(ellipse at 50% 42%, rgb(255 251 230 / 0.85), transparent 68%),
    radial-gradient(ellipse at 0 0, rgb(119 67 22 / 0.3), transparent 46%),
    radial-gradient(ellipse at 100% 100%, rgb(119 67 22 / 0.34), transparent 48%);
  box-shadow:
    inset 0 0 55px rgb(110 61 18 / 0.42),
    inset 0 0 8px rgb(78 40 12 / 0.4),
    0 2rem 4rem rgb(0 0 0 / 0.5);
}

.carta-cabecera {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  padding-bottom: 0.8rem;
  border-bottom: 1px solid rgb(92 55 23 / 0.32);
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: clamp(0.72rem, 2.6vw, 0.9rem);
  letter-spacing: 0.11em;
  text-transform: uppercase;
}

.carta-cabecera .cruz {
  color: #8f3624;
  font-size: 0.9rem;
}

.carta-texto {
  padding-top: clamp(1rem, 3vw, 1.6rem);
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: clamp(1.05rem, 3.9vw, 1.32rem);
  line-height: 1.62;
  text-align: justify;
  hyphens: auto;
}

.carta-texto p {
  margin: 0 0 1.05em;
  opacity: 0;
  transform: translateY(12px);
  animation: surgir 900ms ease-out forwards;
}

.carta-texto p:first-child::first-letter {
  float: left;
  margin: 0.06em 0.12em 0 0;
  color: #8f3624;
  font-family: "Great Vibes", cursive;
  font-size: 3.4em;
  line-height: 0.72;
}

.carta-texto p:last-child {
  margin: 1.5em 0 0;
  color: #6c2a1c;
  font-style: italic;
  text-align: center;
}

.carta-texto p:last-child::before {
  display: block;
  margin-bottom: 0.7rem;
  color: #a17838;
  content: "✦";
  font-size: 0.8em;
  font-style: normal;
}

.carta-pie {
  margin-top: 1.4rem;
  color: #9a6c35;
  font-size: 0.85rem;
  text-align: center;
  letter-spacing: 0.2em;
}

.acciones {
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 1.6rem;
  text-align: center;
}

.cerrar {
  border: 1px solid rgb(216 184 129 / 0.55);
  border-radius: 999px;
  background: transparent;
  color: #e8cb9b;
  cursor: pointer;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 0.95rem;
  letter-spacing: 0.06em;
  padding: 0.5rem 1.3rem;
  transition: background 250ms ease, color 250ms ease;
}

.cerrar:hover,
.cerrar:focus-visible {
  background: #e8cb9b;
  color: #1a2a21;
}

.pie {
  max-width: 22rem;
  margin: 1rem 0 0;
  color: rgb(245 229 198 / 0.7);
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 0.95rem;
  font-style: italic;
  line-height: 1.5;
}

.sobre-enter-active,
.sobre-leave-active {
  transition: opacity 500ms ease, transform 600ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.sobre-enter-from,
.sobre-leave-to {
  opacity: 0;
  transform: translateY(24px) scale(0.94) rotate(-3deg);
}

.carta-enter-active {
  transition: opacity 700ms ease, transform 900ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.carta-enter-from {
  opacity: 0;
  transform: translateY(-18px) scale(0.97);
}

.suave-enter-active {
  transition: opacity 900ms ease 400ms, transform 900ms ease 400ms;
}

.suave-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

@keyframes entrar {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: none; }
}

@keyframes subir {
  0% { opacity: 0; transform: translateY(30px); }
  20% { opacity: 0.75; }
  80% { opacity: 0.5; }
  100% { opacity: 0; transform: translateY(-60px); }
}

@keyframes respirar {
  0%, 100% { opacity: 0.75; }
  50% { opacity: 1; }
}

@keyframes sello-vivo {
  0%, 100% { box-shadow: inset 0 2px 5px rgb(255 170 170 / 0.4), inset 0 -6px 10px rgb(0 0 0 / 0.45), 0 8px 18px rgb(70 10 10 / 0.5); }
  50% { box-shadow: inset 0 2px 5px rgb(255 170 170 / 0.4), inset 0 -6px 10px rgb(0 0 0 / 0.45), 0 8px 26px rgb(150 25 25 / 0.55); }
}

@keyframes surgir {
  to { opacity: 1; transform: none; }
}

@media (max-width: 520px) {
  .escena {
    padding-top: max(4.8rem, calc(env(safe-area-inset-top) + 3.6rem));
  }

  .cabecera h1 {
    font-size: clamp(2.3rem, 11.5vw, 3.4rem);
  }

  .destello {
    margin-top: 0.5rem;
  }

  .escena-carta {
    margin-top: 2.2rem;
  }

  .instruccion {
    bottom: -2.3rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .resplandor,
  .motas span,
  .sello,
  .cabecera,
  .carta-texto p {
    animation: none;
  }

  .carta-texto p {
    opacity: 1;
    transform: none;
  }

  .motas span {
    opacity: 0.4;
  }

  .sobre-enter-active,
  .sobre-leave-active,
  .carta-enter-active,
  .suave-enter-active,
  .sobre,
  .resplandor {
    transition: none;
  }
}
</style>
