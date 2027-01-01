import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

// The static page already has buttons before React attaches their handlers.
// Bring the example into view and wait for its live controls or first frame.
export async function waitForExample(
  article,
  ready = '.monitorLabel, .benchInner fieldset:enabled input, .badgeLab fieldset:enabled input',
) {
  const example = article.locator('#playground')
  await example.scrollIntoViewIfNeeded({ timeout: 20000 })
  await example.locator(ready).first().waitFor({ timeout: 20000 })
}

// Use the catalog as the reference for reader-visible content after hydration.
export async function checkReader(context, origin, entries) {
  const audio = new Set(
    JSON.parse(readFileSync('dist/api/catalog.json', 'utf8'))
      .entries.filter((t) => t.coverage.primaryExample === 'audio')
      .map((t) => t.id),
  )
  const errors = []
  // Headless tabs share a software renderer. Keep only one mobile study in flight.
  const page = await context.newPage()
  page.setDefaultTimeout(7500)
  page.on('pageerror', (err) => errors.push(err.message))
  page.on('console', (message) => {
    if (message.type() === 'error') console.error(page.url(), message.text())
  })
  await page.setViewportSize({ width: 320, height: 780 })
  try {
    for (const { path, chapters, study, id } of entries) {
      await page.goto(origin + path)
      await page.evaluate(() => document.fonts.ready)
      const article = page.getByRole('article')
      await waitForExample(
        article,
        id === 294 ? '.cutStudy .shot' : audio.has(id) ? '.gateLab [data-ready=true]' : undefined,
      )
      assert.ok(
        await article
          .locator(
            id === 294
              ? '#playground .cutMonitor > div:not([hidden]) .shot img'
              : audio.has(id)
                ? '#playground .gateScore'
                : '#playground canvas',
          )
          .isVisible(),
        path + ' inline demo',
      )
      const headings = article
        .locator('#part0 section:not(.practiceCheck)')
        .getByRole('heading', { level: 2 })
      assert.deepEqual(
        await headings.allTextContents(),
        chapters.map((chapter) => chapter.heading),
        path,
      )
      const presets = article.locator('#playground .tryPair button')
      assert.ok((await presets.count()) >= 2, path)
      assert.equal(await article.locator('.practiceCheck .decision button').count(), 2, path)
      if (study) assert.equal(await article.locator('.study img').getAttribute('alt'), study, path)
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path)
      assert.equal(await article.locator('.pause[aria-label="Pause"]').count(), 0, path)
      await article.locator('#part0 .button').last().press('Enter')
      await page.locator('#part2:visible').waitFor()
      await page.keyboard.press('Tab')
      assert.ok(await page.evaluate(() => document.activeElement?.matches('#part2 a.reference')), path)
    }
  } catch (error) {
    throw new Error('Reader check failed on ' + page.url(), { cause: error })
  } finally {
    await page.close()
  }
  assert.deepEqual(errors, [])
  console.log('Verified mobile reading and keyboard access to references for ' + entries.length + ' terms')
}
