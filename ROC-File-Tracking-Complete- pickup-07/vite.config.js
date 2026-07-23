// Main responsibilities in this file:
// Handles React plugin.
// Handles frontend port.
// Handles API proxy.
// Handles Express forwarding.
// Handles local development.
// Handles exported settings.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Development server proxies API calls to Express to avoid browser CORS issues.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:5000",
    },
  },
});
