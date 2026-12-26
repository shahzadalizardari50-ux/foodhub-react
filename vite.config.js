import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({

  plugins: [react(), tailwindcss()],

  server: {
    proxy: {

      // API Proxy
      "/api/": {
        target: "https://dummyjson.com",
        changeOrigin: true,
        rewrite: path => path.replace(/^\/api/, "")
      },

      // Image Proxy
      "/images/": {
        target: "https://cdn.dummyjson.com",
        changeOrigin: true,
        rewrite: path => path.replace(/^\/images/, "")
      }

    }
  }

});