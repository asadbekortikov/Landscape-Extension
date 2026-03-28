import { crx } from "@crxjs/vite-plugin";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

import manifest from "./src/manifest";

const popupEntry = fileURLToPath(new URL("./popup.html", import.meta.url));
const optionsEntry = fileURLToPath(new URL("./options.html", import.meta.url));
const estimatorEntry = fileURLToPath(new URL("./estimator.html", import.meta.url));
const srcDir = fileURLToPath(new URL("./src", import.meta.url));

export default defineConfig({
  plugins: [react(), crx({ manifest })],
  resolve: {
    alias: {
      "@": srcDir
    }
  },
  build: {
    emptyOutDir: true,
    rollupOptions: {
      input: {
        popup: popupEntry,
        options: optionsEntry,
        estimator: estimatorEntry
      }
    }
  }
});
