import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Served from the root of the custom domain https://backbonz.app/ on GitHub Pages.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        // Split heavy vendor libs into their own long-cacheable chunks.
        codeSplitting: {
          groups: [
            { name: 'vendor-firebase', test: /node_modules[\\/](@?firebase)[\\/]/, priority: 20 },
            { name: 'vendor-motion', test: /node_modules[\\/]framer-motion[\\/]/, priority: 15 },
            { name: 'vendor-react', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/, priority: 10 },
          ],
        },
      },
    },
  },
})
