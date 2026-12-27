import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import icerik from './tools/vite-icerik.mjs'

export default defineConfig({
  base: './',
  plugins: [icerik(), react(), tailwind()],
  server: { port: 5173, strictPort: true, hmr: false },
  build: { target: 'es2022', chunkSizeWarningLimit: 900 },
})
