import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { domainSearchMiddleware } from "./server/vitePlugin.js";

export default defineConfig({
  plugins: [react(), domainSearchMiddleware()],
  resolve: {
    alias: {
      "@": "/src",
    },
  },
});
