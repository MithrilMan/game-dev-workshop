import { readFileSync, existsSync } from 'node:fs'
import assert from 'node:assert/strict'

// A deliberately small Markdown subset. Render ordinary text, not contributor HTML.
export function chapters(slug) {
  const file = 'content/chapters/' + slug + '.md'
  if (!existsSync(file)) return []
  const blocks = readFileSync(file, 'utf8')
    .trim()
    .replaceAll('\r', '')
    .split(/\n\s*\n/)
  const sections = []
  for (const block of blocks) {
    if (block.startsWith('## ')) {
      assert.ok(!block.includes('\n') && block.slice(3).trim(), file + ' has an invalid heading')
      sections.push({ heading: block.slice(3).trim(), paragraphs: [] })
    } else {
      assert.ok(sections.length && !block.startsWith('#'), file + ' needs a level two heading')
      sections.at(-1).paragraphs.push(block.replaceAll('\n', ' '))
    }
  }
  assert.ok(sections.length && sections.every((s) => s.paragraphs.length), file + ' has an empty section')
  return sections
}
