import { chromium } from 'playwright-core'
import { once } from 'node:events'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, existsSync, mkdirSync } from 'node:fs'
import { serve } from './serve.mjs'
import { checkReader, waitForExample } from './check-reader.mjs'

const { entries, groups, base } = JSON.parse(readFileSync('src/generated.json', 'utf8'))
const { paths } = JSON.parse(readFileSync('dist/api/paths.json', 'utf8'))
const { scenes } = JSON.parse(readFileSync('dist/api/scenes.json', 'utf8'))
const byLayer = new Map()
for (const scene of scenes) {
  const { stages } = JSON.parse(readFileSync('dist/api/' + scene.slug + '.json', 'utf8'))
  assert.equal(stages.length, scene.count)
  for (const stage of stages) {
    assert.ok(!byLayer.has(stage.id) && stage.compare.startsWith(scene.url + '#mix='))
    byLayer.set(stage.id, stage)
  }
}
assert.equal(byLayer.size, 60)
const guided = ['/learn/']
for (const course of paths) {
  const image = new URL(course.image, 'https://localhost').pathname
  assert.ok(course.stages.length && image.startsWith(base + '/studies/'))
  assert.ok(existsSync('dist' + image.slice(base.length)), image)
  for (const stage of [course, ...course.stages]) {
    const url = new URL(stage.url, 'https://localhost').pathname
    assert.ok(url.startsWith(base + '/learn/'))
    guided.push(url.slice(base.length))
    if ('id' in stage) {
      const entry = entries[stage.id - 1]
      assert.equal(stage.title, entry.title)
      assert.ok(existsSync('dist/learn/' + stage.id + '.webp'), 'Missing Learn recording ' + stage.id)
      const presets = stage.experiment.presets
      assert.ok(presets.length >= 2 && new Set(presets.map((p) => p.url)).size === presets.length, url)
      for (const preset of presets) {
        const setup = new URL(preset.url, 'https://localhost')
        assert.ok(setup.pathname === url && setup.hash, preset.url)
      }
      assert.ok(stage.json.endsWith(base + '/api' + entry.path.slice(base.length, -1) + '.json'))
    }
  }
}
assert.equal(new Set(guided).size, guided.length)
const labs = [],
  studio = [],
  studies = []
let videoCount = 0
let links = 0
for (const { path } of [
  ...[...entries, ...groups].map((t) => ({ path: t.path.slice(base.length) })),
  ...readdirSync('dist/compare').map((slug) => ({
    path: '/compare/' + slug + '/',
  })),
  { path: '/' },
  { path: '/browse/' },
  { path: '/demo/' },
  { path: '/saved/' },
  { path: '/studio/' },
  { path: '/evolution/' },
  ...scenes.map((s) => ({ path: '/evolution/' + s.slug + '/' })),
  { path: '/agents/' },
  ...guided.map((path) => ({ path })),
]) {
  const html = readFileSync('dist' + path + 'index.html', 'utf8')
  assert.ok(
    html.includes('<h1>') && html.includes('<meta name="description"') && html.includes('<title>'),
    path,
  )
  if (path.startsWith('/terms/')) {
    assert.ok(
      html.includes('application/ld+json') && html.includes('Trade-off') && html.includes('In practice'),
      path,
    )
    assert.ok(html.includes('class="lab"') || html.includes('class="diagram"'), path)
    const data = JSON.parse(readFileSync('dist/api' + path.slice(0, -1) + '.json', 'utf8'))
    // Each article owns a comparison, including the illustrated Canvas studies.
    const { presets, watch, check, method } = data.practice
    assert.ok(data.coverage.embedded && watch && method && check.question && check.reason, path)
    assert.ok(presets.length >= 2 && new Set(presets.map((p) => p.url)).size === presets.length, path)
    assert.ok(
      presets.every((p) => p.url.startsWith(data.url + '#')),
      path,
    )
    const lessons = JSON.parse(
      html.match(/<script id="lessons" type="application\/json">([^<]+)<\/script>/)?.[1] ?? '{}',
    )
    assert.deepEqual(Object.keys(lessons), [String(data.id)], path)
    const { guide, limit, use, study } = entries[data.id - 1]
    assert.deepEqual(lessons[data.id], { guide, limit, use, study, chapters: data.sections }, path)
    for (const related of data.related) {
      const target = entries[related.id - 1]
      assert.equal(related.title, target.title)
      assert.ok(related.json.endsWith(base + '/api' + target.path.slice(base.length, -1) + '.json'), path)
    }
    const layer = byLayer.get(data.id)
    assert.equal(data.coverage.evolution, !!layer, path)
    assert.equal(data.sceneEvolution, layer?.compare, path)
    if (layer) {
      assert.equal(layer.lesson, data.url, path)
      assert.ok(layer.json.endsWith(base + '/api' + path.slice(0, -1) + '.json'), path)
      assert.ok(
        html.includes(
          'href="' +
            new URL(layer.compare, 'https://localhost').pathname +
            new URL(layer.compare, 'https://localhost').hash +
            '"',
        ),
        path,
      )
    }
    if (data.video) videoCount++
    if (data.coverage.engineLab) {
      assert.ok(data.engineLab?.url.includes(base + '/studio/#') && data.engineLab.parameters.length, path)
      studio.push(path)
    }
    if (data.coverage.three) studies.push(path)
    assert.ok(
      data.url.endsWith(base + path) &&
        data.furtherReading.length &&
        data.explanation &&
        data.sections.length === data.coverage.sections,
      path,
    )
    if (data.lab) labs.push(path)
  }
  for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const url = href.split(/[?#]/)[0]
    assert.ok(
      url.startsWith(base + '/') &&
        existsSync('dist' + url.slice(base.length) + (url.endsWith('/') ? 'index.html' : '')),
      path + ' points to ' + url,
    )
    links++
  }
}
console.log(
  'Verified static files for ' +
    entries.length +
    ' terms, ' +
    groups.length +
    ' groups and ' +
    links +
    ' local links',
)
const server = serve()
await once(server, 'listening')
const origin = 'http://127.0.0.1:' + server.address().port
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || 'chrome',
  // Use Chromium's software WebGL backend on the GPU-less Linux runner.
  args: process.env.GITHUB_ACTIONS === 'true' ? ['--use-angle=swiftshader'] : [],
})
try {
  const context = await browser.newContext({
    viewport: { width: 1366, height: 850 },
    reducedMotion: 'reduce',
  })
  const p = await context.newPage()
  const errors = []
  p.setDefaultTimeout(7500)
  p.on('pageerror', (err) => errors.push(err.message))
  p.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  p.on('response', (r) => {
    if (!r.ok() && r.status() !== 304) errors.push(r.status() + ' ' + r.url())
  })
  p.on('request', (req) => {
    // GLTFLoader decodes embedded textures through same-origin blob URLs.
    if (new URL(req.url()).origin !== origin) errors.push('External request ' + req.url())
  })
  const go = async (path) => {
    await p.goto(origin + base + path)
    await p.evaluate(() => document.fonts.ready)
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path + ' overflow')
  }
  const button = (name) => p.getByRole('button', { name, exact: true })
  const key = (k) => p.keyboard.press(k)
  const snap = async (name) => {
    if (process.env.CAPTURE) await p.screenshot({ path: '.work/' + name + '.png' })
  }
  mkdirSync('.work', { recursive: true })
  await go('/')
  await p.evaluate(() => navigator.serviceWorker.ready)
  await snap('final')
  // An unvisited lesson must have a usable illustration on a first offline visit.
  // Run this before the reader sweep can warm the gallery.
  await p.waitForFunction(() => !!navigator.serviceWorker.controller)
  await context.setOffline(true)
  await go('/terms/motion-blur/')
  const painting = p.locator('.study img')
  await painting.scrollIntoViewIfNeeded()
  const previewWidth = await painting.evaluate(async (img) => {
    await img.decode()
    return img.naturalWidth
  })
  assert.ok(previewWidth > 0, 'Missing offline preview')
  await context.setOffline(false)
  const originalWidth = await p.evaluate(
    async (url) => {
      const img = new Image()
      img.src = url + '?save'
      await img.decode()
      return img.naturalWidth
    },
    await painting.getAttribute('src'),
  )
  assert.ok(originalWidth > previewWidth, 'Full image should be fetched on request')
  await context.setOffline(true)
  await p.reload()
  await painting.scrollIntoViewIfNeeded()
  assert.equal(
    await painting.evaluate(async (img) => {
      await img.decode()
      return img.naturalWidth
    }),
    originalWidth,
  )
  await context.setOffline(false)
  await go('/')
  await button('Explore Aerial Perspective').click()
  await p.locator('#scene-note a').click()
  await p.waitForURL('**/terms/aerial-perspective/')
  await go('/terms/ambient-occlusion/')
  await p.locator('.inlineStudio .monitorLabel').waitFor()
  await button('Compare').click()
  const divider = p.locator('.splitInput')
  await divider.press('ArrowRight')
  assert.equal(await divider.inputValue(), '46')
  const rect = await divider.boundingBox()
  await p.mouse.move(rect.x + rect.width / 2, rect.y + rect.height * 0.22)
  await p.mouse.down()
  await p.mouse.move(rect.x + 100, rect.y + rect.height * 0.22, { steps: 5 })
  await p.mouse.up()
  assert.ok(+(await divider.inputValue()) > 50, 'Dragging the rail outside the handle moves the comparison')
  await button('Effect lab').click()
  const scrubber = p.getByLabel('Compare images')
  await scrubber.focus()
  await key('End')
  assert.equal(await scrubber.inputValue(), '100')
  await button('Reset parameters').click()
  assert.equal(await scrubber.inputValue(), '43')
  await button('Expand lab').click()
  await p.locator('dialog[open]').waitFor()
  await key('Escape')
  await p.waitForFunction(() => document.activeElement?.matches('figure.lab .maximize'))
  await button('Bookmark entry').click()
  await button('Sources & video').click()
  await button('Load video').waitFor()
  assert.equal(await p.locator('iframe').count(), 0)
  await go('/saved/')
  assert.equal(await p.locator('.entry').count(), 1)
  await key('Control+k')
  const search = p.getByRole('combobox')
  await search.waitFor()
  for (const [q, expected] of [
    ['AO', 'Ambient Occlusion'],
    ['occlusione ambientale', 'Ambient Occlusion'],
    ['profondita di campo', 'Depth of Field'],
    ['FoW', 'Fog of War'],
    ['effetti particellari', 'GPU Particles'],
    ['SDF', 'Signed Distance Fields'],
  ]) {
    await search.fill(q)
    assert.ok((await p.locator('#row0').innerText()).includes(expected), q)
  }
  await key('Enter')
  await p.waitForURL('**/terms/signed-distance-fields/')
  await button('Effect lab').click()
  await p.locator('.lab canvas').focus()
  const status = () => p.locator('.lab .stage [role=status]').innerText()
  const before = await status()
  await key('ArrowRight')
  await p.waitForFunction(
    (old) => document.querySelector('.lab .stage [role=status]').innerText !== old,
    before,
  )
  await go('/terms/roughness/#diagram=20')
  const diagram = p.locator('.diagram input')
  await p.waitForFunction(() => document.querySelector('.diagram input').value === '20')
  await diagram.focus()
  await key('End')
  assert.equal(await diagram.inputValue(), '100')
  await button('Open 3D material lab').click()
  if (await p.evaluate(() => !!document.createElement('canvas').getContext('webgl2'))) {
    await p.locator('.material canvas').waitFor({ timeout: 15000 })
    const canvas = p.locator('.material canvas')
    const before = await canvas.screenshot()
    await p.locator('.material input').first().focus()
    await key('Home')
    const after = await canvas.screenshot()
    assert.ok(!before.equals(after), '3D slider changes output')
    await button('Reset material').click()
    await canvas.scrollIntoViewIfNeeded()
    await snap('material')
  } else {
    await p
      .locator('.material')
      .getByText(/unavailable/)
      .waitFor()
    console.log('WebGL 2 unavailable. Verified fallback.')
  }
  await go('/terms/fog-of-war/')
  await button('Effect lab').click()
  await p.locator('.lab canvas').click({ position: { x: 200, y: 90 } })
  await snap('map')
  await go('/terms/ambient-occlusion/')
  await p.locator('.diagram').scrollIntoViewIfNeeded()
  await snap('diagram')
  await p.setViewportSize({ width: 390, height: 844 })
  await go('/')
  await snap('phone')
  await button('Open topics').click()
  await p.locator('dialog[open] .topic').first().click()
  await p.waitForURL('**/topics/art-direction/')
  await p.locator('.entry').first().click()
  await p.waitForURL('**/terms/shape-language/')
  await button('Use light theme').click()
  await snap('article')
  await p.setViewportSize({ width: 320, height: 710 })
  await go('/terms/hard-surface-modeling/')
  assert.ok(await p.locator('.neighbors').evaluate((el) => el.scrollWidth <= el.clientWidth + 1))
  await p.setViewportSize({ width: 390, height: 844 })
  await go('/terms/roughness/')
  await p.locator('.study img').scrollIntoViewIfNeeded()
  await snap('study')
  await go('/browse/')
  assert.equal(await p.locator('.entry').count(), entries.length)
  await button('Effect labs').click()
  assert.equal(await p.locator('.entry').count(), labs.length)
  await button('With video').click()
  assert.equal(await p.locator('.entry').count(), videoCount)
  await snap('collection')
  await go('/demo/')
  assert.equal(await p.locator('.entry').count(), entries.length)
  await button('Temple scenes').click()
  assert.equal(await p.locator('.entry').count(), studio.length)
  await button('3D studies').click()
  assert.equal(await p.locator('.entry').count(), studies.length)
  await p.setViewportSize({ width: 320, height: 710 })
  for (const path of labs) {
    await go(path)
    await waitForExample(p.getByRole('article'))
    await button('Effect lab').click()
    if ((await p.locator('#field-study').count()) && !(await p.locator('figure.lab').count())) {
      await p.locator('#field-study button:enabled').first().waitFor()
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, path)
      continue
    }
    const control = p.locator('.lab .control input').first()
    await control.focus()
    await key('Home')
    await button('Reset parameters').click()
    await p.waitForFunction(() =>
      [...document.images].every(
        (img) => (!img.complete && img.loading === 'lazy') || (img.complete && img.naturalWidth > 0),
      ),
    )
    await p.waitForFunction(() =>
      [...document.querySelectorAll('.lab canvas')].every(
        (c) => c.getContext('2d').getImageData(c.width / 2, c.height / 2, 1, 1).data[3] > 0,
      ),
    )
    assert.ok(
      await p.evaluate(() =>
        [...document.querySelectorAll('.controls,.control')].every(
          (el) => el.scrollWidth <= el.clientWidth + 1,
        ),
      ),
      path + ' controls',
    )
  }
  console.log(
    'Verified search, keyboard, saved entries, navigation and ' + labs.length + ' interactive pages',
  )
  if (process.argv.includes('--all')) await checkReader(context, origin, entries)
  await context.setOffline(true)
  await go('/evolution/')
  const cards = p.locator('.evCards a')
  assert.equal(await cards.count(), scenes.length - 1)
  assert.ok(await cards.evaluateAll((links) => links.every((a) => a.scrollWidth <= a.clientWidth + 1)))
  for (const scene of scenes) {
    const first = [...byLayer.values()].find((s) => s.compare.startsWith(scene.url + '#mix='))
    await go('/evolution/' + scene.slug + '/' + new URL(first.compare, origin).hash)
    await p.waitForFunction(() => document.querySelector('.voyage button:enabled, .evViewer .evHint'))
    assert.equal(await p.locator('.evLesson h2').innerText(), first.title)
    const sequence = p.getByRole('slider', { name: 'Build sequence' })
    await sequence.press('Home')
    assert.equal(await sequence.inputValue(), '0')
    await sequence.press('End')
    assert.equal(await sequence.inputValue(), String(scene.count))
  }
  await go('/studio/#distance')
  await p.locator('.monitorLabel').waitFor()
  await p.waitForFunction(() => document.querySelector('.experiments select')?.value === 'distance')
  const viewport = p.locator('.stage canvas')
  const firstFrame = await viewport.screenshot()
  await p.locator('.settingsPanel input').first().press('Home')
  assert.ok(!firstFrame.equals(await viewport.screenshot()), 'The offline distance field must respond')
  // A step can move out of sight and back when its mobile stack becomes two columns.
  await go('/learn/tactical-visibility/fog-of-war/')
  await p.locator('#playground').scrollIntoViewIfNeeded()
  await p.locator('.monitorLabel').waitFor()
  await p.locator('.stepFollow summary').press('Enter')
  const narrowWidth = await viewport.evaluate((canvas) => canvas.width)
  await p.setViewportSize({ width: 1366, height: 830 })
  await viewport.scrollIntoViewIfNeeded()
  await p.waitForFunction((width) => document.querySelector('#playground canvas')?.width > width, narrowWidth)
  const scout = p.locator('#playground fieldset input').first()
  await scout.press('Home')
  const west = await viewport.screenshot()
  await scout.press('End')
  assert.ok(!west.equals(await viewport.screenshot()), 'The resized sight mask must respond offline')
  await p.setViewportSize({ width: 320, height: 710 })
  // A partial study URL must render the same setup after in-page navigation and a fresh load.
  await go('/terms/channel-packing/#model=3,60')
  const mask = p.locator('#playground .bench')
  await mask.locator('fieldset:enabled').waitFor()
  await p.locator('#playground .tryPair button[aria-pressed=true]').nth(0).waitFor()
  await p.evaluate(() => (location.hash = 'orbit=4,0,100'))
  await p.locator('#playground [data-setting="orbit=4,0,100"]').waitFor()
  assert.equal(await mask.locator('input').first().inputValue(), '2')
  await p.evaluate(() => (location.hash = 'diagram=40&model=3,60'))
  await p.locator('#playground [data-setting="model=3,60"]').waitFor()
  await p.locator('#playground .tryPair button:nth-of-type(2)[aria-pressed=true]').waitFor()
  assert.equal(await p.locator('.diagram input').first().inputValue(), '40')
  await go('/terms/normal-mapping/')
  await p.locator('#part0 section h2').first().waitFor()
  await p.getByRole('heading', { name: 'Normal Mapping' }).waitFor()
  await go('/terms/depth-of-field/')
  await button('Effect lab').click()
  await p.getByLabel('Focus', { exact: true }).waitFor()
  assert.ok(
    await p.evaluate(() =>
      [...document.images].every(
        (img) => (!img.complete && img.loading === 'lazy') || (img.complete && img.naturalWidth > 0),
      ),
    ),
  )
  assert.deepEqual(errors, [])
  console.log('Verified offline navigation, images, no external requests or script errors')
} finally {
  await browser.close()
  server.close()
}
