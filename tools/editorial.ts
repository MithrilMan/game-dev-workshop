import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { entries, base, readings, groups, video, type Term } from '../src/catalog'
import { coverage } from '../src/coverage'
import { drawing, plates } from '../src/illustrations'
import { demos } from '../src/demos'
import { surfaces } from '../src/surfaces'
import rubric from '../editorial/rubric.json'

const out = '.work/editorial'
const directory = 'editorial/reviews'
const read = (path: string) => readFileSync(path, 'utf8').replaceAll('\r\n', '\n')
const sha = (v: unknown) => createHash('sha256').update(JSON.stringify(v)).digest('hex')
const scriptDigest = (...scripts: string[]) => sha(scripts.map((p) => read('src/' + p)))
const settings = scriptDigest('settings.ts')
const plateCode = scriptDigest('Diagram.tsx')
const labCode = scriptDigest('Lab.tsx', 'filters.ts', 'simulation.ts')
const materialCode = scriptDigest('studio.ts', 'MaterialLab.tsx')
const articleCode = scriptDigest('App.tsx', 'styles.css')
const assets = readdirSync('public/studies')
const renders = sha(
  readdirSync('public/art')
    .sort()
    .filter((f) => !f.startsWith('observatory'))
    .map((f) => sha(readFileSync('public/art/' + f))),
)
type Decision = {
  status: 'verified' | 'needs-work' | 'deferred'
  reason: string
  version: number
  fingerprint: string
  reviewed: string
}
type RecordFile = { id: number; schema: number; reviews: Record<string, Decision> }
type Criteria = Record<string, { version: number; requires?: string; watch: string[]; question: string }>
const criteria: Criteria = rubric.criteria
const states = ['verified', 'needs-work', 'deferred']
const filename = (id: number) => directory + '/' + id + '.json'
const [mode, key, aspect, judgment, reason] = process.argv.slice(2)
if (mode) {
  assert.equal(
    mode,
    'record',
    'Usage: npm run editorial -- record <id> <criterion> <verified|needs-work|deferred> "<evidence or next step>"',
  )
  assert.ok(
    entries.some((t) => t.id === Number(key)) &&
      Object.hasOwn(criteria, aspect) &&
      states.includes(judgment) &&
      reason?.trim(),
  )
}
mkdirSync(directory, { recursive: true })
mkdirSync(out, { recursive: true })
for (const file of readdirSync(directory))
  assert.ok(
    entries.some((t) => file === t.id + '.json'),
    'Orphaned review ' + file,
  )
const ids = new Set(entries.filter((t) => t.study).map((t) => t.id + '.webp'))
assert.deepEqual(new Set(assets), ids, 'Caption and study files must match')
function report(t: Term) {
  const { id } = t
  const facts = coverage(t)
  const p = plates[id],
    slug = t.path.split('/').at(-2)!
  const image = facts.art ? sha(readFileSync('public/studies/' + id + '.webp')) : null
  const diagram = p
    ? sha([
        p.labels,
        p.caption,
        p.control,
        [0, 25, 50, 76, 100].map((v) => [drawing(id, true, v), drawing(id, false, v)]),
      ])
    : null
  const inputs: Record<string, unknown> = {
    prose: [t.title, t.aliases, t.intro, t.guide, t.chapters, t.use, t.limit, t.related],
    references: [readings(t), video[id]],
    drawing: p ? [plateCode, diagram] : null,
    presentation: articleCode,
    art: [image, t.study],
    behavior: facts.interactive
      ? [
          settings,
          p?.control ? [plateCode, diagram] : null,
          facts.lab ? [demos[id], labCode, renders] : null,
          facts.materialLab ? [surfaces[id], materialCode] : null,
        ]
      : null,
  }
  const file = filename(id)
  const stored: RecordFile = existsSync(file)
    ? JSON.parse(read(file))
    : { id, schema: rubric.schema, reviews: {} }
  assert.equal(stored.id, id, file)
  assert.ok(Number.isInteger(stored.schema) && stored.reviews, file)
  const migrate = stored.schema !== rubric.schema
  const review = Object.entries(criteria).map(([field, rule]) => {
    assert.ok(rule.question && Number.isInteger(rule.version) && rule.version > 0 && rule.watch.length)
    const watch = rule.watch.map((k) => {
      assert.ok(Object.hasOwn(inputs, k), 'Unknown input ' + k)
      return inputs[k]
    })
    if (rule.requires)
      assert.equal(
        typeof facts[rule.requires as keyof typeof facts],
        'boolean',
        'Unknown coverage flag for ' + field,
      )
    const applies = !rule.requires || !!facts[rule.requires as keyof typeof facts]
    const fingerprint = sha([field, rule, watch])
    if (mode && id === +key && field === aspect) {
      assert.ok(applies && !migrate, 'Migrate the file or check that the format is present')
      stored.reviews[field] = {
        status: judgment as Decision['status'],
        reason,
        version: rule.version,
        fingerprint,
        reviewed: new Date().toISOString().slice(0, 10),
      }
    }
    const d = stored.reviews[field]
    if (d && !migrate)
      assert.ok(
        states.includes(d.status) &&
          d.reason?.trim() &&
          d.fingerprint &&
          d.reviewed &&
          Number.isInteger(d.version),
        file,
      )
    const status = !applies
      ? 'absent'
      : migrate
        ? 'migrate'
        : !d
          ? 'unreviewed'
          : d.version !== rule.version
            ? 'migrate'
            : d.fingerprint !== fingerprint
              ? 'stale'
              : d.status
    return { field, status, decision: d }
  })
  const retired = Object.keys(stored.reviews).filter((k) => !Object.hasOwn(criteria, k))
  if (mode && id === +key) writeFileSync(file, JSON.stringify(stored, null, 2) + '\n')
  const backlog = review
    .filter((r) => !['absent', 'verified'].includes(r.status))
    .map((r) => r.field + '/' + r.status)
  if (!facts.sections) backlog.push('chapters/missing')
  if (facts.sourceCount < 2) backlog.push('sources/single')
  if (migrate || retired.length) backlog.push('schema/migrate')
  return {
    id,
    title: t.title,
    aliases: t.aliases,
    topic: groups[t.group].name,
    path: t.path.slice(base.length),
    chapter: 'content/chapters/' + slug + '.md',
    file,
    facts,
    review,
    retired,
    backlog,
  }
}
function generateReport() {
  const rows = entries.map(report)
  const data = { rubric, rows }
  writeFileSync(out + '/coverage.json', JSON.stringify(data, null, 2) + '\n')
  const html = read('tools/editorial.html').replace('/*REPORT*/', () =>
    JSON.stringify(data).replaceAll('<', '\\u003c'),
  )
  writeFileSync(out + '/index.html', html)
  console.log(
    'Editorial inventory for ' +
      rows.length +
      ' entries · ' +
      rows.filter((t) => t.facts.sections).length +
      ' expanded · ' +
      rows.filter((t) => t.facts.sourceCount === 1).length +
      ' single-source · ' +
      rows.filter((t) => t.backlog.length === 0).length +
      ' with no open checks',
  )
  console.log('Open .work/editorial/index.html or read .work/editorial/coverage.json')
}
generateReport()
