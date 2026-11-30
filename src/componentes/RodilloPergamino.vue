<script setup lang="ts">
/** Extremo enrollado del pergamino, con perillas rojas y anillo dorado. */
</script>

<template>
  <div class="relative z-10 h-9 w-full sm:h-10" aria-hidden="true">
    <!-- papel enrollado (sombreado como un cilindro) -->
    <div
      class="absolute inset-y-0 left-3 right-3 rounded-full bg-[linear-gradient(180deg,#7a5528_0%,#d4b37a_20%,#fbecc8_42%,#ecd3a2_60%,#a77d45_84%,#5e4019_100%)] shadow-[0_6px_14px_rgba(0,0,0,.45)] sm:left-5 sm:right-5"
    ></div>
    <!-- perillas -->
    <div
      class="absolute inset-y-1 left-0 w-4 rounded-full border-2 border-[#c9a227] bg-[linear-gradient(180deg,#2a0505,#8a0303_45%,#2a0505)] sm:w-6"
    ></div>
    <div
      class="absolute inset-y-1 right-0 w-4 rounded-full border-2 border-[#c9a227] bg-[linear-gradient(180deg,#2a0505,#8a0303_45%,#2a0505)] sm:w-6"
    ></div>
  </div>
</template>
