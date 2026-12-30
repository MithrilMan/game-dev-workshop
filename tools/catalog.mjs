import { chapters } from './chapters.mjs'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const read = (file) => readFileSync(file, 'utf8')
const base = new URL(process.env.SITE_URL || 'http://localhost/').pathname.replace(/\/$/, '')
assert.match(base, /^(\/[a-zA-Z0-9._-]+)*$/)
const topics = JSON.parse(read('content/topics.json'))
const notes = ['art', 'world', 'lighting', 'effects', 'pipeline', 'audio'].flatMap((file) =>
  read('content/' + file + '.txt')
    .trim()
    .split(/\r?\n/)
    .map((line) => line.split('|')),
)
const byId = new Map(notes.map((fields) => [Number(fields[0]), fields]))
assert.equal(byId.size, notes.length, 'Duplicate text ID')
const studies = {
  ...JSON.parse(read('content/studies.json')),
  ...JSON.parse(read('content/studies-extra.json')),
  ...JSON.parse(read('content/studies-field.json')),
  ...JSON.parse(read('content/studies-expedition.json')),
  ...JSON.parse(read('content/studies-collection.json')),
}
const redirections = { '/indice/': '/browse/', '/salvati/': '/saved/' }
const entries = []
const shortNames = [
  'A2C',
  'NPR',
  'SubD',
  'PBR',
  'POM',
  'SSS',
  'VT',
  'PCG',
  'VAT',
  'SDF',
  'SSR',
  'RTR',
  'AO',
  'GI',
  'IBL',
  'IES',
  'SSGI',
  'RTGI',
  'DFAO',
  'CSM',
  'PCF',
  'MoCap',
  'IK',
  'FBIK',
  'WPO',
  'FoW',
  'LoS',
  'DoF',
  'OIT',
  'AF',
  'TAA',
  'TSR',
  'DRS',
  'VRS',
  'RVT',
  'MPC',
]
const slug = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-$/, '')
const groups = topics.map(({ name, legacy, terms }, group) => {
  const path = '/topics/' + slug(name) + '/'
  if (legacy) {
    assert.match(legacy, /^\/argomenti\/[a-z0-9-]+\/$/)
    redirections[legacy] = path
  }
  const ids = terms.map(({ id, name: original, search = '' }) => {
    assert.ok(
      Number.isInteger(id) && id > 0 && id <= notes.length && !entries[id - 1],
      'Duplicate or invalid ID for ' + original,
    )
    const fields = byId.get(id)
    assert.ok(fields, 'Missing text for ' + original)
    const title = original.split(' (')[0]
    const [key, synonyms, intro, use, limit, links, guide] = fields
    assert.equal(+key, id)
    assert.equal(fields.length, 7, 'Check content for ' + title)
    assert.ok(fields.every((s) => s.trim()))
    const aliases = [...new Set(synonyms.split(',').filter((s) => s.toLowerCase() !== title.toLowerCase()))]
    const related = links.split(' ').map(Number)
    const acronym = aliases.find((s) => shortNames.includes(s)) ?? ''
    const path = '/terms/' + slug(title) + '/'
    redirections['/voci/' + slug(title) + '/'] = path
    entries[id - 1] = {
      id,
      title,
      aliases,
      acronym,
      original,
      group,
      intro,
      use,
      limit,
      guide,
      related,
      path: base + path,
      search,
      hasStudy: Boolean(studies[id]),
      study: studies[id] || '',
      chapters: chapters(slug(title)),
    }
    return id
  })
  return { name, ids, path: base + path }
})
assert.ok(groups.length >= 25 && entries.length >= 288, 'The original catalog must remain available')
assert.equal(new Set(groups.map((g) => g.path)).size, groups.length, 'Duplicate group')
const chapterNames = new Set(entries.map((t) => slug(t.title) + '.md'))
for (const file of readdirSync('content/chapters'))
  assert.ok(chapterNames.has(file), 'Unmatched chapter ' + file)
const readings = JSON.parse(read('content/sources.json'))
assert.equal(new Set(readings.map((s) => s.url)).size, readings.length, 'Duplicate source URL')
for (const { url, title, terms, guide } of readings) {
  assert.ok(typeof guide === 'string' && guide.trim(), 'Missing reading note for ' + title)
  assert.equal(terms.length, new Set(terms).size, 'Repeated term for ' + title)
  const address = new URL(url)
  assert.ok(
    address.protocol === 'https:' && !address.username && !address.password && title.trim() && terms.length,
    url,
  )
  assert.ok(
    terms.every((id) => entries[id - 1]),
    'Unknown source association for ' + title,
  )
}
assert.equal(entries.length, notes.length)
for (const field of ['path', 'guide', 'intro', 'use', 'limit'])
  assert.equal(new Set(entries.map((t) => t[field])).size, entries.length)
for (const t of entries) {
  assert.ok(t.chapters.length >= 2, 'Missing lesson sections for ' + t.title)
  assert.ok(readings.filter((r) => r.terms.includes(t.id)).length >= 2, 'Missing references for ' + t.title)
  assert.ok(
    t.related.every((id) => id !== t.id && entries[id - 1]),
    'Invalid related ID on ' + t.title,
  )
  assert.ok(!t.original.includes('(') || t.original.endsWith('(' + t.acronym + ')'))
}
writeFileSync(
  'src/generated.json',
  JSON.stringify({
    groups,
    entries,
    base,
    redirections,
    siteOrigin: new URL(process.env.SITE_URL || 'http://127.0.0.1:4173/').origin,
  }),
)
console.log(
  entries.length +
    ' entries · ' +
    groups.length +
    ' topics · ' +
    entries.reduce((a, t) => a + t.related.length, 0) +
    ' related links',
)
