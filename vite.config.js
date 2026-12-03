import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // Two pages: the site and the studio deck (/deck). Client proposals live outside this public repo.
      input: {
        main: resolve(__dirname, 'index.html'),
        deck: resolve(__dirname, 'deck.html'),
      },
      output: {
        // Vendor chunks change rarely, so they stay cached across deploys.
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (/[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'react'
          if (id.includes('framer-motion') || id.includes('motion-dom') || id.includes('motion-utils')) return 'motion'
          if (id.includes('gsap') || id.includes('lenis')) return 'gsap'
        },
      },
    },
  },
  server: {
    port: 5173,
    strictPort: true,
  },
})
