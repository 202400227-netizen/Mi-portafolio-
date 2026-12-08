import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Mientras programamos, todo lo que empiece con /api se manda al backend de Python
    proxy: {
      '/api': 'http://127.0.0.1:8000',
    },
  },
})
