import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        // Local backend by default. To use the deployed API instead:
        // BACKEND_URL=https://backend-10135586824.development.catalystappsail.com npm run dev
        target: process.env.BACKEND_URL ?? "http://127.0.0.1:8765",
        changeOrigin: true,
      },
    },
  }
});
