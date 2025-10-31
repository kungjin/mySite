import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // 프론트에서 /api 로 부르면 스프링으로 전달
      '/api': 'http://localhost:8080',
    },
  },
})

