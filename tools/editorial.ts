import { exercises } from '../src/practice/catalog'
import { special } from '../src/practice/modes'
import { lessonFor } from '../src/learn/lessons'
import { paths } from '../src/learning'
import { samples } from '../src/learn/samples'
import { gallery, locationFor } from '../src/evolution/scenes'
import { primaryStudy } from '../src/labs/studies'
import { lessons, domain } from '../src/labs/registry'
import { scenes } from '../src/worlds/lessons'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { entries, base, readings, groups, video, type Term } from '../src/catalog'
import { coverage } from '../src/coverage'
import { drawing, plates } from '../src/illustrations'
import { demos } from '../src/demos'
import { surfaces } from '../src/surfaces'
import rubric from '../editorial/rubric.json'
import destinations from '../editorial/links.json'

const checks: Record<string, { checked: string; method: string }> = destinations
const linked = new Set(entries.flatMap((t) => readings(t).map((r) => r.url)))
for (const [url, check] of Object.entries(checks)) {
  assert.ok(linked.has(url), 'Retire obsolete link record for ' + url)
  assert.ok(['http', 'web'].includes(check.method) && /^\d{4}-\d{2}-\d{2}$/.test(check.checked), url)
}
const out = 'editorial'
const directory = 'editorial/reviews'
const read = (path: string) => readFileSync(path, 'utf8').replaceAll('\r\n', '\n')
const sha = (v: unknown) => createHash('sha256').update(JSON.stringify(v)).digest('hex')
const scriptDigest = (...scripts: string[]) => sha(scripts.map((p) => read('src/' + p)))
const workshop = sha([
  scriptDigest(
    ...readdirSync('src/temple')
      .sort()
      .map((f) => 'temple/' + f),
  ),
  createHash('sha256').update(readFileSync('public/art/temple.glb')).digest('hex'),
])
const evolutionCode = new Map(
  gallery.map((place) => {
    const names = [
      'comparison',
      'geometry',
      'models',
      'shaders',
      'sequence',
      'load',
      ...(place.key === 'harbor' ? ['renderer'] : ['stage', 'actors']),
      place.key,
    ]
    const sources = scriptDigest(
      ...names.map((name) => 'evolution/' + name + '.ts'),
      'evolution/Viewport.tsx',
      'evolution/CameraBar.tsx',
      'evolution/Evolution.tsx',
      'evolution/evolution.css',
      'temple/Divider.tsx',
    )
    const frames = Array.from({ length: place.layers.length + 1 }, (_, i) =>
      sha(readFileSync('public' + place.frame(i).slice(base.length))),
    )
    const files: Record<string, string[]> = {
      dragon: ['wyrm.glb', 'dragon.webp', 'terrain.webp'],
      tactical: ['guard.glb', 'terrain.webp'],
      forest: ['owl.glb', 'terrain.webp', 'realms.webp'],
      temple: ['lion.glb', 'terrain.webp', 'realms.webp'],
      harbor: ['launch.glb', 'shops.webp'],
      neon: ['coupe.glb', 'shops.webp', 'signs.webp'],
      coast: ['sail.glb', 'coast.webp'],
    }
    const scenery = (files[place.key] ?? []).map((name) => sha(readFileSync('public/scenery/' + name)))
    return [
      place.key,
      sha([sources, place.layers, place.shots, place.selected, place.loop ?? false, frames, scenery]),
    ]
  }),
)
const benchCode = scriptDigest('labs/OrbitBench.tsx', 'labs/studies.ts', 'labs/lessons.css')
const studyRenderer = scriptDigest('labs/runtime.ts', 'worlds/primitives.ts')
const implementations = new Map<string, string>()
function modelDigest(id: number) {
  const group = domain(id)
  if (!group)
    return [
      primaryStudy(id),
      benchCode,
      scenes[id] ? [worldCode, scriptDigest('worlds/' + modules[scenes[id].theme] + '.ts')] : materialCode,
    ]
  if (!implementations.has(group)) {
    const dir = 'labs/' + group + '/'
    implementations.set(
      group,
      scriptDigest(
        ...readdirSync('src/' + dir)
          .sort()
          .filter((f) => /\.(tsx?|css)$/.test(f))
          .map((f) => dir + f),
      ),
    )
  }
  if (group === 'foliage')
    return [lessons[id], scriptDigest('labs/Bench.tsx', 'labs/lessons.css'), implementations.get(group)]
  return [lessons[id], benchCode, studyRenderer, implementations.get(group)]
}
const settings = scriptDigest('settings.ts')
const plateCode = scriptDigest('Diagram.tsx')
const plateStyle = scriptDigest('illustrations/diagram.css')
const pbrCode = scriptDigest('illustrations/PbrDiagram.tsx', 'illustrations/reflectance.ts')
const labCode = scriptDigest('Lab.tsx', 'filters.ts', 'simulation.ts')
const materialCode = scriptDigest('studio.ts', 'MaterialLab.tsx')
const worldCode = scriptDigest('worlds/stage.ts', 'worlds/primitives.ts', 'MaterialLab.tsx')
const modules = {
  island: 'landscape',
  waves: 'landscape',
  shadows: 'courtyard',
  ruins: 'courtyard',
  relief: 'workbench',
  forge: 'workbench',
}
const articleCode = scriptDigest(
  'App.tsx',
  'Navigation.tsx',
  'header.css',
  'styles.css',
  'agents.css',
  'Offline.tsx',
  'offline.css',
  'learn.css',
  'labs/Illustration.tsx',
)
const pathCode = scriptDigest(
  'Learn.tsx',
  'learn.css',
  'learn/workshop.css',
  'learn/Finale.tsx',
  'learn/GuidedLab.tsx',
  'learn/presets.ts',
)
const badgeCode = scriptDigest('learn/BadgeLab.tsx', 'learn/medallion.ts')
const practiceCode = scriptDigest(
  'practice/Example.tsx',
  'practice/practice.css',
  'practice/modes.ts',
  'labs/StudioHome.tsx',
  'learn/GuidedLab.tsx',
  'learn/workshop.css',
)
function pathDigest(id: number) {
  return paths.flatMap(({ stages, ...course }) =>
    stages
      .filter((s) => s.id === id)
      .map(({ url, ...stage }) => [
        { ...course, url: course.slug },
        stages.map((s) => s.id),
        stage,
        settings,
        pathCode,
        sha(readFileSync('public/learn/' + id + '.webp')),
        samples[id] ? [badgeCode, samples[id]] : primaryStudy(id) ? modelDigest(id) : workshop,
      ]),
  )
}
const assets = readdirSync('public/studies')
const renders = sha(
  readdirSync('public/art')
    .sort()
    .filter((f) => f.endsWith('.webp') && !f.startsWith('observatory'))
    .map((f) => sha(readFileSync('public/art/' + f))),
)
type Decision = {
  status: 'verified' | 'needs-work' | 'deferred'
  reason: string
  version: number
  fingerprint: string
  reviewed: string
}
type RecordFile = {
  id: number
  schema: number
  reviews: Record<string, Decision>
}
type Criteria = Record<string, { version: number; requires?: string; watch: string[]; question: string }>
const criteria: Criteria = rubric.criteria
const states = ['verified', 'needs-work', 'deferred']
const filename = (id: number) => directory + '/' + id + '.json'
const [mode, key, aspect, judgment, reason] = process.argv.slice(2)
const pending = new Map<number, Map<string, Pick<Decision, 'status' | 'reason'>>>()
const writes = new Map<string, RecordFile>()
if (mode) {
  assert.ok(
    mode === 'record' || mode === 'import',
    'Use record <id> <criterion> <status> <reason> or import <file.json>',
  )
  const batch: unknown = mode === 'record' ? [[Number(key), aspect, judgment, reason]] : JSON.parse(read(key))
  assert.ok(Array.isArray(batch) && batch.length)
  for (const tuple of batch) {
    assert.ok(Array.isArray(tuple) && tuple.length === 4)
    const [id, field, status, note] = tuple
    assert.ok(
      entries.some((t) => t.id === id) &&
        typeof field === 'string' &&
        Object.hasOwn(criteria, field) &&
        states.includes(status) &&
        typeof note === 'string' &&
        note.trim(),
      'Invalid decision for ' + id,
    )
    const fields = pending.get(id) ?? new Map()
    assert.ok(!fields.has(field), 'Duplicate decision ' + id + ' ' + field)
    fields.set(field, { status, reason: note.trim() })
    pending.set(id, fields)
  }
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
  const sourceLinks = readings(t).map(({ title, url }) => ({
    title,
    url,
    check: checks[url] ?? null,
  }))
  const facts = {
    ...coverage(t),
    checkedLinks: sourceLinks.filter((r) => r.check).length,
  }
  const p = plates[id],
    slug = t.path.split('/').at(-2)!
  const image = facts.art ? sha(readFileSync('public/studies/' + id + '.webp')) : null
  const diagram = p
    ? sha([
        ...(id === 33 ? [pbrCode] : []),
        p.labels,
        p.caption,
        p.control,
        ...(p.readout ? [Array.from({ length: 101 }, (_, v) => p.readout!(v / 100))] : []),
        [0, 25, 50, 76, 100].map((v) => [drawing(id, true, v), drawing(id, false, v)]),
      ])
    : null
  const inputs: Record<string, unknown> = {
    practice: [
      exercises[id],
      practiceCode,
      settings,
      special[id]
        ? id === 35
          ? [badgeCode, lessonFor(35).cues, special[id], sha(readFileSync('public/learn/35.webp'))]
          : [special[id], scriptDigest('practice/StyleStudy.tsx')]
        : facts.engineLab
          ? workshop
          : modelDigest(id),
    ],
    prose: [t.title, t.aliases, t.intro, t.guide, t.chapters, t.use, t.limit, t.related],
    references: [readings(t), video[id]],
    drawing: p ? [plateCode, plateStyle, diagram] : null,
    model: facts.study ? modelDigest(id) : null,
    workshop: facts.engineLab ? workshop : null,
    pathLesson: facts.learning ? pathDigest(id) : null,
    scene: facts.evolution ? evolutionCode.get(locationFor(id)!.key) : null,
    presentation: [articleCode, benchCode, practiceCode],
    art: [image, t.study],
    behavior: facts.interactive
      ? [
          settings,
          ...(domain(id) === 'foliage' ? [modelDigest(id)] : []),
          p?.control ? [plateCode, diagram] : null,
          facts.lab ? [demos[id], labCode, renders] : null,
          facts.materialLab ? [surfaces[id], materialCode] : null,
          ...(scenes[id]
            ? [[scenes[id], worldCode, scriptDigest('worlds/' + modules[scenes[id].theme] + '.ts')]]
            : []),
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
    const update = pending.get(id)?.get(field)
    if (update) {
      assert.ok(applies && !migrate, 'Migrate the file or check that the format is present')
      stored.reviews[field] = {
        ...update,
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
  if (pending.has(id)) writes.set(file, stored)
  const backlog = review
    .filter((r) => !['absent', 'verified'].includes(r.status))
    .map((r) => r.field + '/' + r.status)
  if (!facts.sections) backlog.push('chapters/missing')
  if (facts.checkedLinks < facts.sourceCount) backlog.push('links/unchecked')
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
    sourceLinks,
    review,
    retired,
    backlog,
  }
}
function generateReport() {
  const rows = entries.map(report)
  for (const [file, record] of writes) writeFileSync(file, JSON.stringify(record, null, 2) + '\n')
  // Keep each entry on its own line so unrelated editorial changes merge cleanly.
  const data =
    '{"rubric":' +
    JSON.stringify(rubric) +
    ',"rows":[\n' +
    rows.map((row) => JSON.stringify(row)).join(',\n') +
    '\n]}\n'
  writeFileSync(out + '/coverage.json', data)
  const html = read('tools/editorial.html').replace('__WORKSHOP_INVENTORY__', () =>
    data.replaceAll('<', '\\u003c'),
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
  console.log('Open editorial/index.html or read editorial/coverage.json')
}
generateReport()
