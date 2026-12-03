import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  // Em produção o app é servido em https://<usuario>.github.io/senna/
  // No dev server continua em http://localhost:5173/
  base: command === "build" ? "/senna/" : "/",
  server: {
    port: 5173,
  },
}));
