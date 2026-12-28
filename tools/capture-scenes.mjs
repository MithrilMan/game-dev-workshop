import { mkdir, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright-core'
import sharp from 'sharp'
import { createServer } from 'vite'

// Use the same WebGL renderer, default viewpoint and lesson order as the live page.
const server = await createServer({
  base: '/',
  server: { host: '127.0.0.1', port: 4385, hmr: false, watch: null },
  plugins: [
    {
      name: 'harbor-capture',
      configureServer(dev) {
        dev.middlewares.use('/capture', (_, res) => {
          res.setHeader('Content-Type', 'text/html')
          res.end(
            '<!doctype html><link rel="icon" href="data:,"><canvas style="width:1280px;height:720px"></canvas>',
          )
        })
      },
    },
  ],
})
let browser
try {
  await server.listen()
  browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  const page = await browser.newPage({ viewport: { width: 1400, height: 950 } })
  const errors = []
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  await page.goto(server.resolvedUrls.local[0] + 'capture')
  const keys = await page.evaluate(async () =>
    (await import('/src/evolution/scenes.ts')).gallery.map((s) => s.key),
  )
  const selected = process.argv.slice(2)
  if (selected.some((k) => !keys.includes(k))) throw Error('Unknown scene')
  for (const key of selected.length ? selected : keys) {
    const steps = await page.evaluate(async (key) => {
      const { createScene } = await import('/src/evolution/load.ts')
      const { gallery } = await import('/src/evolution/scenes.ts')
      const place = gallery.find((s) => s.key === key)
      const { layers } = place
      const { sequenceFor } = await import('/src/evolution/sequence.ts')
      const { initial, buildTo } = sequenceFor(place)
      const canvas = document.querySelector('canvas')
      const engine = await createScene(canvas, key)
      window.captureStage = (i) => {
        engine.draw(0, buildTo(i), 0, initial.time / 100, initial.shot)
        const result = canvas.toDataURL('image/png').split(',')[1]
        if (i === layers.length) engine.dispose()
        return result
      }
      return layers.length
    }, key)
    const frames = []
    for (let i = 0; i <= steps; i++) {
      const data = await page.evaluate((n) => window.captureStage(n), i)
      const image = sharp(Buffer.from(data, 'base64'))
      frames.push(
        await image
          .resize(i === steps ? (key === 'harbor' ? 1360 : 1104) : key === 'harbor' ? 640 : 560)
          .webp({ quality: i === steps ? (key === 'harbor' ? 88 : 83) : key === 'harbor' ? 75 : 68 })
          .toBuffer(),
      )
    }
    if (errors.length) throw new Error(errors.join('\n'))
    const directory = key === 'harbor' ? 'public/harbor/' : 'public/scenes/'
    await mkdir(directory, { recursive: true })
    for (const [i, frame] of frames.entries())
      await writeFile(directory + (key === 'harbor' ? '' : key + '-') + i + '.webp', frame)
    console.log('Captured', frames.length, key, 'frames.')
  }
} finally {
  await browser?.close()
  await server.close()
}
