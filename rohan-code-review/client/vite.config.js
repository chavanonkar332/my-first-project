import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const rootDirectory = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(rootDirectory, "./src"),
      "@shared": path.resolve(rootDirectory, "../shared"),
    },
  },
  server: {
    fs: {
      allow: [path.resolve(rootDirectory, "..")],
    },
    proxy: {
      "/api": "http://localhost:5000",
    },
  },
});
