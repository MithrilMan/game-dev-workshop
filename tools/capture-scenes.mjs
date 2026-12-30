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
    const { steps, shots } = await page.evaluate(async (key) => {
      const { createScene } = await import('/src/evolution/load.ts')
      const { gallery } = await import('/src/evolution/scenes.ts')
      const place = gallery.find((s) => s.key === key)
      const { layers } = place
      const { sequenceFor } = await import('/src/evolution/sequence.ts')
      const { initial, buildTo } = sequenceFor(place)
      const canvas = document.querySelector('canvas')
      const engine = await createScene(canvas, key)
      if (key === 'neon') {
        const { turns, pavement } = await import('/src/evolution/reflection.ts')
        window.captureTurn = (index, enabled) => {
          const { setup, recorded, still, without } = turns[index]
          const width = canvas.style.width
          canvas.style.width = recorded.width / 1.25 + 'px'
          engine.draw(2, 6, enabled ? 0 : 100, setup.time / 100, setup.shot, setup.free)
          const image = canvas.toDataURL('image/png').split(',')[1]
          const hit = engine.probe(pavement)
          canvas.style.width = width
          if (enabled && Object.keys(recorded).some((k) => hit[k] !== recorded[k]))
            throw Error('Review recorded neon trace ' + JSON.stringify(hit))
          return { image, path: enabled ? still : without }
        }
      }
      window.captureStage = (i, shot = initial.shot, time = initial.time) => {
        engine.draw(0, buildTo(i), 0, time / 100, shot)
        const result = canvas.toDataURL('image/png').split(',')[1]

        return result
      }
      window.release = () => engine.dispose()
      return { steps: layers.length, shots: place.shots.length }
    }, key)
    const frames = []
    for (let i = 0; i <= steps; i++) {
      const data = await page.evaluate((n) => window.captureStage(n), i)
      const image = sharp(Buffer.from(data, 'base64'))
      frames.push(
        await image
          .resize(key === 'harbor' ? 640 : 560)
          .webp({ quality: key === 'harbor' ? 75 : 68 })
          .toBuffer(),
      )
    }
    await mkdir('public/scenes', { recursive: true })
    if (key === 'neon') {
      for (const index of [0, 1]) {
        for (const enabled of [true, false]) {
          const { image, path } = await page.evaluate((args) => window.captureTurn(...args), [index, enabled])
          await sharp(Buffer.from(image, 'base64'))
            .webp({ quality: 86 })
            .toFile('public' + path)
        }
      }
    }
    const covers = {
      harbor: [3, 16],
      forest: [0, 53],
      temple: [0, 34],
      neon: [3, 36],
      coast: [0, 43],
      dragon: [2, 18],
      tactical: [3, 42],
    }
    for (let i = 0; i <= shots; i++) {
      const cover = i === shots
      const data = await page.evaluate(
        (args) => window.captureStage(...args),
        [steps, ...(cover ? covers[key] : [i])],
      )
      const name = 'public/scenes/' + key + (cover ? '-cover' : '-view-' + i) + '.webp'
      await sharp(Buffer.from(data, 'base64'))
        .resize(cover ? 1360 : 240)
        .webp({ quality: cover ? 89 : 76 })
        .toFile(name)
    }
    await page.evaluate(() => window.release())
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
