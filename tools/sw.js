// The static publisher prepends the exact paths, layout of the preview pack
// and content revisions. Never cache arbitrary URLs or third-party resources.
const namespace = 'gdw-' + prefix + '-'
const version = namespace + revision
const gallery = 'gdw-artwork:' + prefix
const keyFor = (path) => path + '?v=' + pictures[path].rev
const listed = (path) => Object.hasOwn(pictures, path)
const core = new Set(files)
const assets = prefix + '/assets/'
const coreEntry = async (path) => (await caches.open(version)).match(path)

self.addEventListener('install', (event) => {
  // Hashed Vite files can be reused from the page that triggered installation.
  // Stable URLs must be revalidated for this release.
  event.waitUntil(
    caches
      .open(version)
      .then((cache) =>
        cache.addAll(
          files.map(
            (path) => new Request(path, { cache: path.startsWith(assets) ? 'force-cache' : 'no-cache' }),
          ),
        ),
      ),
  )
})

async function activate() {
  const previous = (await caches.keys()).filter(
    (name) =>
      name !== version &&
      name.startsWith(namespace) &&
      /^[a-f0-9]{12,16}$/.test(name.slice(namespace.length)),
  )
  await Promise.all(previous.map((name) => caches.delete(name)))
  const cache = await caches.open(gallery)
  const keep = new Set(Object.keys(pictures).map((path) => new URL(keyFor(path), location.origin).href))
  for (const entry of await cache.keys()) if (!keep.has(entry.url)) await cache.delete(entry)
  await self.clients.claim()
}
self.addEventListener('activate', (event) => event.waitUntil(activate()))

let previewPack
async function preview(path) {
  const range = pictures[path].preview
  if (typeof range === 'string') return coreEntry(range)
  previewPack ??= coreEntry(pack).then((response) => response.blob())
  const blob = (await previewPack).slice(range[0], range[1], 'image/webp')
  return new Response(blob, { headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'no-store' } })
}

async function picture(path, mode) {
  const cache = await caches.open(gallery)
  const key = keyFor(path)
  const saved = await cache.match(key)
  if (saved) return saved
  if (mode === 'preview') return preview(path)
  try {
    const response = await fetch(path, {
      cache: mode === 'warm' ? 'force-cache' : 'no-cache',
      mode: 'same-origin',
      redirect: 'error',
    })
    if (!response.ok || !response.headers.get('Content-Type')?.startsWith('image/webp'))
      throw new Error('Artwork unavailable')
    try {
      await cache.put(key, response.clone())
    } catch (error) {
      if (mode === 'save') throw error
    }
    return response
  } catch {
    if (mode === 'save') return new Response(null, { status: 503 })
    return preview(path)
  }
}

async function report(port) {
  const cache = await caches.open(gallery)
  const saved = new Set((await cache.keys()).map((req) => req.url))
  const paths = Object.keys(pictures)
  const missing = paths.filter((path) => !saved.has(new URL(keyFor(path), location.origin).href))
  const bytes = missing.reduce((total, path) => total + pictures[path].bytes, 0)
  port.postMessage({ missing, bytes, total: paths.length })
}
self.addEventListener('message', (event) => {
  if (event.data?.type === 'art-status' && event.ports[0]) event.waitUntil(report(event.ports[0]))
  // The first page may have finished downloading its visible images before
  // this worker controlled it. Reuse those responses from the browser cache.
  if (event.data?.type === 'art-viewed' && Array.isArray(event.data.paths)) {
    const paths = event.data.paths.filter((path) => typeof path === 'string' && listed(path))
    event.waitUntil(Promise.all(paths.map((path) => picture(path, 'warm'))))
  }
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  const url = new URL(request.url)
  const path = url.pathname
  if (url.origin !== location.origin || request.method !== 'GET' || !path.startsWith(prefix + '/')) return
  if (core.has(path)) {
    event.respondWith(coreEntry(path).then((hit) => hit ?? fetch(request)))
  } else if (listed(path)) {
    const mode = url.searchParams.has('preview') ? 'preview' : url.searchParams.has('save') ? 'save' : 'view'
    event.respondWith(picture(path, mode))
  } else if (request.mode === 'navigate' && !path.endsWith('.json')) {
    event.respondWith(fetch(request).catch(() => coreEntry(prefix + '/offline.html')))
  }
})
