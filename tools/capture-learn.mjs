import { chromium } from 'playwright-core'
import { once } from 'node:events'
import { readFileSync, mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import { serve } from './serve.mjs'

// Capture the built lesson in the same order used by its preset buttons.
const { paths } = JSON.parse(readFileSync('dist/api/paths.json', 'utf8'))
const selected = process.argv.slice(2).map(Number)
const stages = paths.flatMap((c) => c.stages)
assert.ok(
  selected.every((id) => stages.some((s) => s.id === id)),
  'Unknown Learn step',
)
const server = serve()
await once(server, 'listening')
const host = 'http://127.0.0.1:' + server.address().port
let browser
try {
  browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] })
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1100 },
    serviceWorkers: 'block',
    reducedMotion: 'reduce',
  })
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e)))
  mkdirSync('public/learn', { recursive: true })
  for (const { id, url, experiment } of stages) {
    if (selected.length && !selected.includes(id)) continue
    await page.goto(host + new URL(url, host).pathname)
    await page.waitForSelector(
      '#playground .monitorLabel,#playground .bench fieldset:enabled,#playground .badgeLab fieldset:enabled',
    )
    await page.addStyleTag({
      content: '.stage .zoom,.stage .timeline,.stage .splitKnob,.glassTools{visibility:hidden!important}.badgePair,.colorPins{font-size:23px!important}.monitorLabel{font-size:18px!important}',
    })
    const badge = await page.locator('.badgeScreen').count()
    const view = page.locator(badge ? '.badgeScreen' : '#playground canvas').first()
    const width = 600,
      height = badge ? 440 : 320,
      frames = []
    for (const [index, preset] of experiment.presets.entries()) {
      await page.locator('.cueBar [role=group] button').nth(index).click()
      await page.evaluate(
        () =>
          new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(() => r()))),
          ),
      )
      assert.deepEqual(
        await page
          .locator('#playground fieldset input[type=range]')
          .evaluateAll((els) => els.map((e) => e.valueAsNumber)),
        preset.values,
        preset.label,
      )
      assert.equal(new URL(page.url()).hash, new URL(preset.url, host).hash)
      const input = await sharp(await view.screenshot())
        .resize(width, height, { fit: 'contain', background: '#10192d' })
        .png()
        .toBuffer()
      frames.push({ input, top: index * height, left: 0 })
    }
    assert.deepEqual(errors, [])
    const file = 'public/learn/' + id + '.webp'
    await sharp({ create: { width, height: frames.length * height, channels: 3, background: '#10192d' } })
      .composite(frames)
      .webp({ quality: 82 })
      .toFile(file)
    console.log(file, frames.length)
  }
} finally {
  await browser?.close()
  server.close()
}
