import { defineConfig } from 'vite'
export default defineConfig({
  base: new URL(process.env.SITE_URL || 'http://localhost/').pathname.replace(/\/?$/, '/'),
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          framework: ['react', 'react-dom/client'],
          catalog: ['./src/generated.json', './content/sources.json'],
        },
      },
    },
  },
})
