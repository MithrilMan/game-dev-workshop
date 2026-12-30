import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

// Use the catalog as the reference for reader-visible content after hydration.
export async function checkReader(context, origin, entries) {
  const audio = new Set(
    JSON.parse(readFileSync('dist/api/catalog.json', 'utf8'))
      .entries.filter((t) => t.coverage.primaryExample === 'audio')
      .map((t) => t.id),
  )
  const queue = entries.slice()
  const errors = []
  async function visit() {
    const page = await context.newPage()
    page.setDefaultTimeout(7500)
    page.on('pageerror', (err) => errors.push(err.message))
    await page.setViewportSize({ width: 320, height: 780 })
    try {
      while (queue.length) {
        const { path, chapters, study, id } = queue.shift()
        await page.goto(origin + path)
        await page.evaluate(() => document.fonts.ready)
        const article = page.getByRole('article')
        // WebGL draws on intersection. An illustrated opening can fill the phone screen.
        await article.locator('#playground').scrollIntoViewIfNeeded()
        await article
          .locator(
            id === 294
              ? '.cutStudy .shot'
              : audio.has(id)
                ? '.gateLab [data-ready=true]'
                : '.monitorLabel, .benchInner fieldset:enabled input, .badgeLab fieldset:enabled input',
          )
          .first()
          .waitFor({ timeout: 20000 })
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
  }
  await Promise.all([visit(), visit(), visit()])
  assert.deepEqual(errors, [])
  console.log('Verified mobile reading and keyboard access to references for ' + entries.length + ' terms')
}
