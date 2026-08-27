import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/student-portfolio/',
  server: {
    host: true,
    port: 3000,
    strictPort: true,
    allowedHosts: true,
  },
})
