import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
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
        for (const entry of catalog.entries) {
          entry.chapters = []
          entry.guide = entry.limit = entry.use = ''
          entry.study = ''
        }
        return JSON.stringify(catalog)
      },
    },
  ],
  build: {
    manifest: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'three-core': [join(dirname(createRequire(import.meta.url).resolve('three')), 'three.core.js')],
          framework: ['react', 'react-dom/client', 'lucide-react'],
          catalog: ['./src/generated.json', './src/learning.ts'],
        },
      },
    },
  },
})
