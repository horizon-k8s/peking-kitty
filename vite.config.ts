import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuración para GitHub Pages - ajustar 'peking-kitty' al nombre del repo
export default defineConfig({
  plugins: [react()],
  base: '/peking-kitty/', // Cambiar a '/' si el repo es username.github.io
  build: {
    outDir: 'dist',
    sourcemap: false,
  }
})
