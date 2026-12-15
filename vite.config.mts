import tailwind from "@tailwindcss/vite";
import { defineConfig } from "vite";
export default defineConfig({
  build: {
    rollupOptions: {
      output: { manualChunks: { gsap: ["gsap", "gsap/ScrollTrigger"] } },
    },
  },
  plugins: [tailwind()],
  esbuild: { jsx: "automatic" },
});
