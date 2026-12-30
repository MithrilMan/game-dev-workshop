import { readFileSync } from 'node:fs'
import type { Manifest } from 'vite'
import { sceneAssets } from './scene-assets'

const manifest: Manifest = JSON.parse(readFileSync('dist/.vite/manifest.json', 'utf8'))

// Vite preloads the entry's static graph. The publisher also knows the screen
// and scene at build time, before hydration can discover their dynamic imports.
export function hints(prefix: string, entry: string, scene?: string) {
  const seen = new Set<string>()
  const tags = Object.values(manifest)
    .filter(({ file }) => file.endsWith('.woff2'))
    .map(
      ({ file }) =>
        '<link rel="preload" as="font" type="font/woff2" crossorigin href="' + prefix + '/' + file + '">',
    )
  function visit(key: string, preload = true) {
    if (seen.has(key)) return
    seen.add(key)
    const chunk = manifest[key]
    if (!chunk) throw Error('Missing Vite entry: ' + key)
    if (preload) tags.push('<link rel="modulepreload" crossorigin href="' + prefix + '/' + chunk.file + '">')
    for (const child of chunk.imports ?? []) visit(child, preload)
  }
  visit('index.html', false)
  visit('src/' + entry + '.tsx')
  if (scene) {
    for (const file of sceneAssets[scene]) {
      const as = file.endsWith('.glb') ? 'fetch' : 'image'
      tags.push('<link rel="preload" crossorigin as="' + as + '" href="' + prefix + '/scenery/' + file + '">')
    }
    visit('src/evolution/load.ts')
    if (scene === 'harbor') visit('src/evolution/renderer.ts')
    else {
      visit('src/evolution/stage.ts')
      visit('src/evolution/' + scene + '.ts')
    }
    for (const name of ['loaders/GLTFLoader.js', 'libs/meshopt_decoder.module.js']) {
      const key = Object.keys(manifest).find((k) => k.endsWith('three/examples/jsm/' + name))
      if (key) visit(key)
    }
  }
  return tags.join('\n')
}
