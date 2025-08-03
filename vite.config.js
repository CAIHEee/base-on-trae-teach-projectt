import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  base: process.env.NODE_ENV === 'production' ? '/YOUR_REPO_NAME/' : '/',
  plugins: [
    vue(),
  ],
  server: {
    host: "0.0.0.0",
    port: 3000,
    allowedHosts: true,
    proxy: {
      '/api': {
        target: 'http://zxyf-mvn-release-buvuse.ns-tfd8sv37.svc.cluster.local:8080',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, ''),
        timeout: 30000,
        onError: (err, req, res) => {
          console.error('代理错误:', err)
        }
      }
    }
  },
  preview: {
    host: "0.0.0.0",
    port: 3000,
    allowedHosts: true
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
