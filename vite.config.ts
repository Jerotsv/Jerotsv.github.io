/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'

// Dos entradas: la web (index.html) y la hoja A4 que Playwright convierte en PDF (cv.html).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
  test: { environment: 'jsdom', setupFiles: ['src/test/setup.ts'] },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        cv: resolve(__dirname, 'cv.html'),
      },
    },
  },
})
