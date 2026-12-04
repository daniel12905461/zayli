<script setup lang="ts">
import { ref } from "vue";
import BotonVolver from "../componentes/BotonVolver.vue";
import Fondo3D from "../componentes/Fondo3D.vue";

const revelado = ref(false);
const foto = "/img/dia-2-recuerdo.jpeg";

function descubrir() {
  revelado.value = true;
}

function volverAAbrir() {
  revelado.value = false;
}

document.title = "Día 2 · Un recuerdo";
</script>

<template>
  <BotonVolver />

  <Fondo3D :emojis="['🤍', '✨', '📸', '🌿']" />

  <main class="recuerdo relative z-10 flex min-h-dvh items-center justify-center px-4 pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)]">
    <section class="escena-sorpresa w-full max-w-5xl" :class="{ revelado }">
      <div v-if="!revelado" class="sobre text-center">
        <p class="etiqueta">DÍA 2 · ZAYLI</p>
        <div class="sello" aria-hidden="true">Z</div>
        <h1>Hay recuerdos que todavía<br />hacen sonreír de bonito.</h1>
        <p class="hint">Sube el volumen; si no empieza sola, toca ▶ en el recuerdo</p>
        <button type="button" class="abrir" @click="descubrir">
          <span>Descubrir el recuerdo</span>
          <span aria-hidden="true">✦</span>
        </button>
      </div>

      <article v-else class="memoria">
        <div class="fotografia">
          <div class="cinta cinta-uno" aria-hidden="true"></div>
          <div class="cinta cinta-dos" aria-hidden="true"></div>
          <img :src="foto" alt="Recuerdo especial de Zayli y sus amigos" />
          <p>Un instante que guardaría para siempre</p>
        </div>

        <div class="texto">
          <p class="fecha">2 · 12 · 2026</p>
          <h1>Aquel día volvimos en moto<br /><em>bajo la lluvia</em></h1>
          <p class="mensaje">
            Volvimos en moto bajo la lluvia y terminamos empapados, pero fue
            hermoso. Hay noches que se quedan para siempre, no por llegar secos
            a casa, sino por haberlas vivido juntos.
          </p>
          <p class="firma">Siempre voy a guardar esa lluvia contigo, Zayli.</p>

          <div class="musica">
            <iframe
              src="https://www.youtube-nocookie.com/embed/4EJ7ydW9fSc?autoplay=1&loop=1&playlist=4EJ7ydW9fSc&playsinline=1&controls=1&rel=0"
              title="Canción para escuchar mientras recuerdas aquella noche"
              allow="autoplay; encrypted-media; picture-in-picture"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
            ></iframe>
          </div>

          <button type="button" class="volver-descubrir" @click="volverAAbrir">
            Volver a abrir
          </button>
        </div>
      </article>
    </section>
  </main>

</template>

<style scoped>
.recuerdo {
  overflow: hidden;
  background:
    radial-gradient(circle at 18% 20%, rgba(255, 239, 178, 0.16), transparent 28rem),
    linear-gradient(135deg, #18382d 0%, #0d251b 48%, #071711 100%);
  color: #fffaf0;
  font-family: Georgia, "Times New Roman", serif;
}

.escena-sorpresa {
  min-height: min(42rem, calc(100dvh - 6rem));
  display: grid;
  place-items: center;
}

.sobre {
  position: relative;
  width: min(38rem, 100%);
  min-height: 28rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem 3rem;
  border: 1px solid rgba(255, 250, 240, 0.32);
  background:
    linear-gradient(145deg, transparent 49.7%, rgba(255, 255, 255, 0.08) 50%, transparent 50.3%),
    rgba(250, 246, 240, 0.08);
  backdrop-filter: blur(8px);
  box-shadow: 0 2rem 5rem rgba(0, 0, 0, 0.32);
  animation: aparecer 1s ease-out both;
}

.sobre::before,
.sobre::after {
  content: "";
  position: absolute;
  width: 5rem;
  height: 5rem;
  border-color: rgba(248, 218, 145, 0.7);
  border-style: solid;
}

.sobre::before {
  top: 1.1rem;
  left: 1.1rem;
  border-width: 1px 0 0 1px;
}

.sobre::after {
  right: 1.1rem;
  bottom: 1.1rem;
  border-width: 0 1px 1px 0;
}

.etiqueta,
.fecha {
  letter-spacing: 0.28em;
  font-size: 0.72rem;
  text-transform: uppercase;
  color: #f1dab1;
}

.sello {
  display: grid;
  width: 4.8rem;
  height: 4.8rem;
  margin: 1.3rem 0 1.6rem;
  place-items: center;
  border: 2px solid rgba(255, 248, 224, 0.75);
  border-radius: 50%;
  color: #f8dda3;
  font-family: "Great Vibes", cursive;
  font-size: 2.7rem;
  box-shadow: 0 0 0 7px rgba(255, 248, 224, 0.06);
  transform: rotate(-8deg);
}

.sobre h1 {
  max-width: 31rem;
  margin: 0;
  font-size: clamp(2rem, 7vw, 4rem);
  line-height: 1.05;
  font-weight: normal;
}

.hint {
  margin: 1.4rem 0;
  color: rgba(255, 250, 240, 0.68);
  font-size: 0.95rem;
  font-style: italic;
}

.abrir,
.volver-descubrir {
  border: 1px solid #efdba7;
  border-radius: 999px;
  background: #f7eccd;
  color: #173329;
  cursor: pointer;
  font-family: Georgia, "Times New Roman", serif;
  transition: transform 180ms ease, box-shadow 180ms ease;
}

.abrir {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  padding: 0.85rem 1.25rem 0.85rem 1.5rem;
  font-size: 1rem;
}

.abrir:hover,
.volver-descubrir:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.22);
}

.memoria {
  width: 100%;
  display: grid;
  grid-template-columns: minmax(18rem, 1.08fr) minmax(18rem, 0.92fr);
  align-items: center;
  gap: clamp(1.5rem, 5vw, 5rem);
  animation: recuerdo 1.15s cubic-bezier(.2,.75,.2,1) both;
}

.fotografia {
  position: relative;
  width: min(32rem, 90%);
  margin: auto;
  padding: 0.85rem 0.85rem 1.35rem;
  background: #f8f2df;
  box-shadow: 0 2.2rem 4.5rem rgba(0, 0, 0, 0.42);
  color: #4d503c;
  transform: rotate(-2.2deg);
}

.fotografia img {
  display: block;
  width: 100%;
  max-height: 28rem;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  filter: sepia(8%) saturate(88%) contrast(95%);
}

.fotografia p {
  margin: 0.8rem 0 0;
  text-align: center;
  font-family: "Great Vibes", cursive;
  font-size: clamp(1.25rem, 3vw, 1.75rem);
}

.cinta {
  position: absolute;
  z-index: 2;
  width: 7rem;
  height: 1.8rem;
  background: rgba(218, 195, 136, 0.62);
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.08);
}

.cinta-uno {
  top: -0.7rem;
  left: -2.3rem;
  transform: rotate(-36deg);
}

.cinta-dos {
  right: -2.1rem;
  bottom: 3.5rem;
  transform: rotate(-38deg);
}

.texto {
  max-width: 31rem;
  padding-right: 1rem;
}

.texto h1 {
  margin: 1.2rem 0 1.5rem;
  font-size: clamp(2.7rem, 7vw, 5.2rem);
  line-height: 0.93;
  font-weight: normal;
}

.texto h1 em {
  color: #f0d79e;
  font-family: "Great Vibes", cursive;
  font-weight: normal;
}

.mensaje {
  max-width: 28rem;
  font-size: clamp(1.05rem, 2vw, 1.25rem);
  line-height: 1.75;
  color: rgba(255, 250, 240, 0.82);
}

.firma {
  margin-top: 1.4rem;
  color: #f1dab1;
  font-style: italic;
}

.musica {
  width: min(22rem, 100%);
  height: 12.5rem;
  margin: 1.4rem auto 0;
  overflow: hidden;
  border: 1px solid rgba(241, 218, 177, 0.42);
  border-radius: 0.65rem;
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.24);
}

.musica iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}

.volver-descubrir {
  margin-top: 0.6rem;
  padding: 0.65rem 1.1rem;
  background: transparent;
  color: #fffaf0;
  font-size: 0.85rem;
}

@keyframes aparecer {
  from { opacity: 0; transform: scale(0.96) translateY(12px); }
  to { opacity: 1; transform: none; }
}

@keyframes recuerdo {
  0% { opacity: 0; filter: blur(10px); transform: scale(1.04); }
  100% { opacity: 1; filter: blur(0); transform: scale(1); }
}

@media (max-width: 760px) {
  .recuerdo {
    overflow-x: hidden;
  }

  .escena-sorpresa {
    min-height: auto;
    padding-top: 4.75rem;
  }

  .sobre {
    width: 100%;
    min-height: 22rem;
    padding: 3.5rem 1.25rem 2.5rem;
  }

  .sobre h1 {
    font-size: clamp(1.9rem, 9vw, 3rem);
  }

  .abrir {
    width: 100%;
    max-width: 18rem;
    justify-content: center;
  }

  .memoria {
    grid-template-columns: 1fr;
    gap: 1.25rem;
    padding: 5rem 0 2.5rem;
  }

  .fotografia {
    width: min(100%, 22rem);
    transform: rotate(-1deg);
  }

  .fotografia img {
    max-height: 18rem;
  }

  .texto {
    width: 100%;
    max-width: 100%;
    text-align: center;
    margin: auto;
    padding: 0 0.25rem;
  }

  .texto h1 {
    font-size: clamp(2.2rem, 11vw, 3.6rem);
    line-height: 0.98;
    margin-block: 0.8rem 1rem;
  }

  .mensaje {
    margin-inline: auto;
    font-size: 1rem;
  }

  .musica {
    width: 100%;
    max-width: 22rem;
    height: auto;
    aspect-ratio: 16 / 9;
  }

  .cinta {
    width: 5.5rem;
    height: 1.4rem;
  }

  .cinta-uno {
    left: -0.8rem;
  }

  .cinta-dos {
    right: -0.8rem;
    bottom: 2.8rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sobre,
  .memoria {
    animation: none;
  }
}
</style>
