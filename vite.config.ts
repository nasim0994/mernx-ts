import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  plugins: [react({}), tailwindcss()],
  root: "./client",
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "client/src"),
    },
  },
  build: {
    outDir: "../dist/client",
    emptyOutDir: true,
  },
  preview: {
    port: 3001,
  },
  server: {
    port: 3001,
    proxy: {
      "/api": "http://localhost:3000",
    },
  },
});
