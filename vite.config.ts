import { defineConfig } from "vite";

export default defineConfig({
  base: "/stasiun-terakhir/",
  build: {
    chunkSizeWarningLimit: 1400,
  },
});
