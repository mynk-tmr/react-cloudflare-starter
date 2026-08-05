import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react()],
  server: {
    port: 3004,
    strictPort: true,
    proxy: {
      "/api": { target: "http://localhost:3003", changeOrigin: true, rewrite: (path) => path.replace(/^\/api/, "") },
    },
  },
});
