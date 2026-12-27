// Only cache first-party assets. The offline shell routes using the local catalog.
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(version).then((cache) => cache.addAll(files)))
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('gdw-' + prefix + '-') && k !== version)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})
self.addEventListener('fetch', (event) => {
  const request = event.request,
    url = new URL(request.url)
  if (url.origin !== location.origin || request.method !== 'GET') return
  if (request.mode === 'navigate' && !files.includes(url.pathname) && !url.pathname.endsWith('.json')) {
    event.respondWith(fetch(request).catch(() => caches.match(prefix + '/offline.html')))
  } else if (files.includes(url.pathname)) {
    event.respondWith(
      caches.open(version).then(async (cache) => (await cache.match(url.pathname)) ?? fetch(request)),
    )
  }
})
