import { gallery } from '../src/evolution/scenes'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'

// A single request for all article previews. Offsets refer to whole WebP files,
// so the worker can return an image with a Blob slice and no canvas decoding.
export async function publishWorker(prefix: string, ids: number[]) {
  const core = [
    '/offline.html',
    ...readdirSync('dist/comparisons')
      .filter((f) => f.endsWith('.webp') || f.endsWith('.bin'))
      .sort()
      .map((f) => '/comparisons/' + f),
    '/eyeline/looks.webp',
    '/eyeline/reveals.webp',
    ...readdirSync('dist/audio')
      .sort()
      .map((f) => '/audio/' + f),
    '/mark.svg',
    '/mithril.webp',
    '/api/paths.json',
    ...readdirSync('dist/learn')
      .filter((f) => f.endsWith('.webp'))
      .sort()
      .map((f) => '/learn/' + f),
    '/api/scenes.json',
    ...gallery.map((s) => '/api/' + s.slug + '.json'),
    ...readdirSync('dist/scenery')
      .sort()
      .map((f) => '/scenery/' + f),
    ...readdirSync('dist/scenes')
      .sort()
      .map((f) => '/scenes/' + f),
    ...readdirSync('dist/harbor')
      .sort()
      .map((f) => '/harbor/' + f),
    '/credits.txt',
    '/MIT.txt',
    '/CC-BY-4.0.txt',
    '/three-LICENSE.txt',
    '/meshoptimizer-LICENSE.txt',
    '/llms.txt',
    '/api/catalog.json',
    '/inter-LICENSE.txt',
    '/space-grotesk-LICENSE.txt',
    '/lucide-LICENSE.txt',
    '/react-LICENSE.txt',
    ...readdirSync('dist/assets')
      .sort()
      .map((f) => '/assets/' + f),
  ]
  const pictures: Record<string, { rev: string; bytes: number; preview: [number, number] | string }> = {}
  const chunks: Buffer[] = []
  let offset = 0
  function picture(path: string, preview: [number, number] | string) {
    const file = readFileSync('dist' + path)
    const rev = createHash('sha256').update(file).digest('hex').slice(0, 16)
    pictures[prefix + path] = { rev, bytes: file.length, preview }
  }
  for (const name of readdirSync('dist/art').sort()) {
    const path = '/art/' + name
    if (name.endsWith('-2200.webp')) picture(path, prefix + path.replace('-2200', '-1000'))
    else if (name === 'observatory.webp') picture(path, prefix + '/art/observatory-small.webp')
    else core.push(path)
  }
  for (let i = 0; i < ids.length; i += 8) {
    const batch = ids.slice(i, i + 8)
    const images = await Promise.all(
      batch.map((id) =>
        sharp('dist/studies/' + id + '.webp')
          // Preserve both faces in the two-shot opening illustration.
          .resize({ width: id === 294 ? 900 : 240, withoutEnlargement: true })
          .webp({ quality: id === 294 ? 84 : 55 })
          .toBuffer(),
      ),
    )
    images.forEach((image, j) => {
      picture('/studies/' + batch[j] + '.webp', [offset, offset + image.length])
      offset += image.length
      chunks.push(image)
    })
  }
  const pack = '/offline-previews.bin'
  writeFileSync('dist' + pack, Buffer.concat(chunks))
  core.push(pack)
  const hash = createHash('sha256')
  const files: Record<string, string> = {}
  let size = 0
  for (const file of core) {
    const data = readFileSync('dist' + file)
    files[prefix + file] = createHash('sha256').update(data).digest('base64')
    size += data.length
  }
  const config = JSON.stringify({
    prefix,
    files,
    pack: prefix + pack,
    pictures,
  })
  const worker = readFileSync('tools/sw.js', 'utf8')
  const version = hash.update(config).update(worker).digest('hex').slice(0, 16)
  writeFileSync(
    'dist/sw.js',
    `const {prefix,files,pack,pictures}=${config}, revision="${version}"\n${worker}`,
  )
  console.log(
    `Offline core: ${core.length} files, ${(size / 1048576).toFixed(2)} MiB, ${ids.length} previews. Full artwork on demand.`,
  )
}
