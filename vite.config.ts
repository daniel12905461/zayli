import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "./", // funciona en cualquier hosting, incluso en subcarpetas
  plugins: [vue(), tailwindcss()]
});
