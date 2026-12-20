import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Jab Express server (port 4000) ban jaye, to "/api/..." wali har request
    // React se seedha Express ko chali jayegi.
    proxy: {
      "/api": "http://localhost:4000",
    },
  },
});
