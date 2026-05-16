import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    noDiscovery: true,
    include: ['react', 'react-dom/client', 'react/jsx-runtime'],
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    preTransformRequests: false,
  },
})
