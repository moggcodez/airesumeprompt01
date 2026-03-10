import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/airesumeprompt/",
  build: {
    outDir: "dist",
  },
  server: {
    port: 3000,
  },
});