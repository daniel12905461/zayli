<script setup lang="ts">
import { RouterView } from "vue-router";
import { useAdmin } from "./composables/useAdmin";

// Activa el modo admin si la URL trae ?clave=...
useAdmin();
</script>

<template>
  <RouterView v-slot="{ Component, route }">
    <component :is="Component" :key="route.fullPath" />
  </RouterView>
</template>
