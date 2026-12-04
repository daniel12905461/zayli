import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

const appVersion = Date.now().toString();

export default defineConfig({
  base: "./", // funciona en cualquier hosting, incluso en subcarpetas
  define: { __APP_VERSION__: JSON.stringify(appVersion) },
  plugins: [
    vue(),
    tailwindcss(),
    {
      name: "emit-version",
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "version.json",
          source: JSON.stringify({ version: appVersion })
        });
      }
    }
  ]
});
