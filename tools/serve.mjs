import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawn } from 'node:child_process'
const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const base = await readFile(dist + 'base.json', 'utf8')
  .then(JSON.parse)
  .catch(() => '')
const types = {
  '.wav': 'audio/wav',
  '.glb': 'model/gltf-binary',
  '.json': 'application/json; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
}
export function serve(port = 0) {
  const server = createServer(async (req, res) => {
    const route = req.url.split('?')[0]
    if (!route.startsWith(base + '/')) {
      res.writeHead(404)
      res.end()
      return
    }
    const path = route.slice(base.length)
    if (!/^\/[a-zA-Z0-9._/-]*$/.test(path) || path.includes('..') || !['GET', 'HEAD'].includes(req.method)) {
      res.writeHead(400)
      res.end()
      return
    }
    const filename = resolve(dist, '.' + path + (extname(path) ? '' : '/index.html'))
    if (!filename.startsWith(dist)) {
      res.writeHead(403)
      res.end()
      return
    }
    try {
      const data = await readFile(filename)
      res.writeHead(200, {
        'Content-Type': types[extname(filename)] ?? 'application/octet-stream',
        'Cache-Control': 'no-cache',
        'X-Content-Type-Options': 'nosniff',
      })
      res.end(data)
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
      res.end(await readFile(dist + '404.html').catch(() => 'Build missing. Run npm run build.'))
    }
  })
  server.listen(port, '127.0.0.1')
  return server
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT ?? 4173)
  const url = 'http://127.0.0.1:' + port + base + '/'
  const open = () => spawn('rundll32.exe', ['url.dll,FileProtocolHandler', url], { windowsHide: true })
  const server = serve(port)
  server.on('listening', () => {
    console.log('Game Dev Workshop · ' + url + '   (Ctrl+C to stop)')
    if (process.argv.includes('--open')) open()
  })
  server.on('error', async (error) => {
    if (error.code === 'EADDRINUSE' && process.argv.includes('--open')) {
      const html = await fetch(url)
        .then((r) => r.text())
        .catch(() => '')
      if (html.includes('Game Dev Workshop')) {
        open()
        return
      }
    }
    console.error(error.message)
    process.exitCode = 1
  })
}
