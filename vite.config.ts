import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
export default defineConfig({
  base: new URL(process.env.SITE_URL || 'http://localhost/').pathname.replace(/\/?$/, '/'),
  // The full lessons belong to the requested document and the offline shell.
  // Leave them available to the static publisher and Vite dev server.
  plugins: [
    {
      name: 'workshop-browser-catalog',
      enforce: 'pre',
      apply: 'build',
      load(id) {
        if (!id.endsWith('/src/generated.json')) return null
        const catalog = JSON.parse(readFileSync(id, 'utf8'))
        for (const entry of catalog.entries) entry.chapters = []
        return JSON.stringify(catalog)
      },
    },
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          framework: ['react', 'react-dom/client'],
          curriculum: ['./src/learning.ts'],
          catalog: ['./src/generated.json', './content/sources.json'],
        },
      },
    },
  },
})
