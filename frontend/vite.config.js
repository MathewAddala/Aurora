import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiGateway = env.VITE_API_GATEWAY_URL || process.env.VITE_API_GATEWAY_URL || 'http://localhost:8080'
  
  return {
    plugins: [react()],
    server: {
      port: 5173,
      proxy: {
        '/api': {
          target: apiGateway,
          changeOrigin: true,
          secure: false
        }
      }
    }
  }
})

