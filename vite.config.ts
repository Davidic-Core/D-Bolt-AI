import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5000,
    strictPort: true,
    allowedHosts: [
      '.replit.dev',
      '.replit.app',
      'localhost'
    ],
    hmr: {
      clientPort: 443
    }
  }
})
