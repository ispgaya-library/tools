import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/tools/',
  optimizeDeps: {
    include: ['@react-pdf/renderer'],
    force: true,
  },
  build: {
    chunkSizeWarningLimit: 3000,
  },
})
