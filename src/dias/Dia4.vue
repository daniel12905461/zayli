<script setup lang="ts">
import PlantillaDia from "../componentes/PlantillaDia.vue";
import type { DatosDia } from "../tipos";

const dia: DatosDia = {
  numero: 4,
  titulo: "Tu música",
  mensaje: "Hay canciones que suenan y pienso en ti. Esta me hizo pensar en nosotros.",
  fotos: [],
  tema: "blanco",
  variante: "anillo",
  efecto: ["🎵", "🤍"],
  fondo: ["🎵", "🤍"]
};

const cancion = "https://www.youtube-nocookie.com/embed/DsZRso83VZQ?autoplay=1&loop=1&playlist=DsZRso83VZQ&playsinline=1&controls=1&rel=0";

const letra = [
  "Tú eres la ladrona\nQue me robó\nEl corazón\nQue yo guardaba\nPara mañana",
  "Tú, ¿por qué razón\nSin consultar\nTe hiciste amar\nLo que es la vida?\nMe enamoré de ti",
  "Mi corazón es delicado\nTiene que estar muy bien cuidado\nTrátalo bien si lo has robado\nCuídame, quiéreme, bésame, mímame",
  "Mi corazón es delicado\nPorque una vez fue lastimado\nTrátalo bien si lo has robado\nCuídame, quiéreme, bésame, mímame, así",
  "Oh, oh, oh\nOh, oh, oh",
  "Tú, ¿por qué razón\nSin consultar\nTe hiciste amar\nLo que es la vida?\nMe enamoré de ti",
  "Mi corazón es delicado\nTiene que estar muy bien cuidado\nTrátalo bien si lo has robado\nCuídame, quiéreme, bésame, mímame",
  "Mi corazón es delicado\nPorque una vez fue lastimado\nTrátalo bien si lo has robado\nCuídame, quiéreme, bésame, mímame, sí"
];
</script>

<template>
  <PlantillaDia v-bind="dia">
    <template #extra>
      <div class="detalle">🎵 Mi corazón es delicado</div>

      <section class="musica" aria-label="Canción del día">
        <p class="aviso">Sube el volumen; si no empieza sola, toca ▶ en el reproductor</p>
        <iframe
          :src="cancion"
          title="Canción del día 4"
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      </section>

      <section class="letra" aria-label="Letra de la canción">
        <p class="letra-titulo">Letra</p>
        <p v-for="(verso, i) in letra" :key="i" class="verso">{{ verso }}</p>
      </section>
    </template>
  </PlantillaDia>
</template>

<style scoped>
.detalle {
  margin-top: 1.25rem;
  padding: 0.5rem 1rem;
  border-radius: 999px;
  background: var(--acento, #c9a469);
  color: var(--crema, #fffaf0);
  font-size: 1rem;
  text-align: center;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.musica {
  margin-top: 1rem;
  width: min(92%, 28rem);
  text-align: center;
}

.aviso {
  margin: 0 0 0.75rem;
  color: rgba(74, 26, 26, 0.88);
  font-size: 0.95rem;
  font-style: italic;
  text-shadow: 0 1px 6px rgba(255, 255, 255, 0.35);
}

.musica iframe {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 0.8rem;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.22);
  background: #000;
}

.letra {
  margin-top: 1.5rem;
  width: min(92%, 42rem);
  padding: 1.25rem 1rem;
  border-radius: 1rem;
  background: rgba(255, 255, 255, 0.72);
  color: var(--vino, #4a1a1a);
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
  backdrop-filter: blur(6px);
}

.letra-titulo {
  margin: 0 0 1rem;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  opacity: 0.75;
}

.verso {
  margin: 0 0 1rem;
  white-space: pre-line;
  line-height: 1.7;
}

.verso:last-child {
  margin-bottom: 0;
}
</style>
