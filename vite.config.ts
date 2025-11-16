 import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": "/src",
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    // Increase the chunk warning limit to reduce noisy warnings for larger bundles
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        // Manual chunking to separate large vendor libs and improve caching
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom')) return 'vendor-react';
            if (id.includes('recharts')) return 'vendor-recharts';
            if (id.includes('lucide-react')) return 'vendor-icons';
            if (id.includes('sonner')) return 'vendor-sonner';
            if (id.includes('@radix-ui')) return 'vendor-radix-ui';
            if (id.includes('framer-motion') || id.includes('motion')) return 'vendor-motion';
            return 'vendor';
          }
        },
      },
    },
  },
});
