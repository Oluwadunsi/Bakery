import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), 
    tailwindcss(),
    ViteImageOptimizer({
      test: /\.(jpe?g|png|webp|svg)$/i,
      // Automatically convert JPGs to WebP
      jpg: {
        quality: 80,
      },
      png: {
        quality: 80,
      },
      webp: {
        lossless: false,
        quality: 80,
      },
      // Optional: If you want to go even smaller with AVIF
      avif: {
        quality: 70,
      },
    }),
  ],
})
