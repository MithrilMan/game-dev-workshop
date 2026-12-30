import openings from '../content/illustrated.json'
import { recordedStudies } from '../src/labs/recorded'
import { fields } from '../src/exercises/specs'
import { readings } from '../src/readings'
import { sceneAssets } from './scene-assets'
import { exercises, restaurantReadings } from '../src/practice/catalog'
import { sharedReport, sharedPath, type SharedLog } from './editorial-shared'
import { experiment, findExperiment, initial } from '../src/temple/experiments'
import { guidance } from '../src/temple/guidance'
import { panels, eventTable } from '../src/labs/audio/panels'
import { special, articleHash } from '../src/practice/modes'
import { lessonFor, detailedStage } from '../src/learn/lessons'
import { paths } from '../src/learning'
import { samples } from '../src/learn/samples'
import { gallery, locationFor } from '../src/evolution/scenes'
import { compactStudy, primaryStudy } from '../src/labs/studies'
import { domain } from '../src/labs/registry'
import { scenes } from '../src/worlds/lessons'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { entries, base, groups, video, type Term } from '../src/catalog'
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
const templeAsset = sha(readFileSync('public/art/temple.glb'))
function workshop(id: number) {
  const key = findExperiment(id)
  const scene = key === 'prepass' ? scriptDigest('temple/street.ts') : templeAsset
  return key ? [key, experiment(key), guidance[id], initial(key, id), scene] : null
}
const evolutionCode = new Map(
  gallery.map((place) => {
    const sources = scriptDigest('evolution/' + place.key + '.ts')
    const frames = Array.from({ length: place.layers.length + 1 }, (_, i) =>
      sha(readFileSync('public' + place.frame(i).slice(base.length))),
    )
    const scenery = sceneAssets[place.key].map((name) => sha(readFileSync('public/scenery/' + name)))
    return [
      place.key,
      sha([sources, place.layers, place.shots, place.selected, place.loop ?? false, frames, scenery]),
    ]
  }),
)
const audioFiles: Record<number, string[]> = {
  290: ['motor', 'latch', 'slam'],
  291: ['pulse', 'latch', 'reply'],
  292: ['motor', 'latch', 'bell'],
  293: ['pulse', 'drums'],
}
assert.deepEqual(
  new Set(readdirSync('public/audio')),
  new Set(
    Object.values(audioFiles)
      .flat()
      .map((x) => x + '.wav'),
  ),
)
function modelDigest(id: number) {
  const study = compactStudy(id)
  if (study?.linkKey === 'audio') {
    const [a, b] = exercises[id]
    const code =
      id === 290 || id === 291
        ? scriptDigest('labs/audio/render.ts', 'labs/audio/Timeline.tsx')
        : scriptDigest('labs/audio/towerRender.ts', 'labs/audio/towerPlan.ts', 'labs/audio/TowerChart.tsx')
    return [
      study,
      panels[id],
      code,
      [a, b].map(([, v]) => eventTable(id, v[0], v[1])),
      audioFiles[id].map((name) => [name, sha(readFileSync('public/audio/' + name + '.wav'))]),
    ]
  }
  const still = recordedStudies[id] && [
    recordedStudies[id],
    sha(readFileSync('public/comparisons/' + id + '.webp')),
  ]
  if (id === 237)
    return [
      study,
      domain(id),
      scriptDigest('labs/aces/view.ts'),
      sha(readFileSync('tools/bake-aces.py', 'utf8').replaceAll('\r\n', '\n')),
      ...['sunbird.webp', 'aces-sdr.bin'].map((f) => sha(readFileSync('public/comparisons/' + f))),
      still,
    ]
  if (id === 166) return [study, domain(id), scriptDigest('labs/motion/lift.ts')]
  if (id === 105) return [study, domain(id), scriptDigest('labs/light/pool.ts', 'labs/light/waterLens.ts'), still]
  if (id === 113) return [study, scriptDigest('worlds/coinShadow.ts'), still]
  if (id === 139) return [study, domain(id), scriptDigest('labs/light/engravedShield.ts'), still]
  if (id === 141) return [study, domain(id), scriptDigest('labs/light/bridgeMaps.ts'), still]
  if (id === 143) return [study, domain(id), scriptDigest('labs/light/contact.ts'), still]
  if (id === 145)
    return [study, domain(id), scriptDigest('labs/light/capsules.ts', 'labs/light/footprint.ts'), still]
  if (id === 111) return [study, domain(id), scriptDigest('labs/light/gallery.ts'), still]
  if (id === 120) return [study, domain(id), scriptDigest('labs/light/gate.ts')]
  if (id === 288) return [study, domain(id), scriptDigest('labs/pipeline/gatehouse.ts'), still]
  if (id === 223)
    return [
      study,
      domain(id),
      scriptDigest('labs/pipeline/impact.ts', 'labs/pipeline/hall.ts', 'illustrations/jolt.ts'),
      still,
    ]
  if (id === 224)
    return [
      study,
      domain(id),
      scriptDigest('labs/pipeline/followRunner.ts', 'labs/pipeline/viaduct.ts', 'illustrations/follow.ts'),
      still,
    ]
  if (id === 225) return [study, domain(id), scriptDigest('labs/pipeline/citadel.ts'), still]
  if (id === 239)
    return [
      study,
      domain(id),
      scriptDigest('labs/pipeline/exposure.ts', 'labs/pipeline/passArtwork.ts', 'labs/pipeline/tunnel.ts'),
    ]
  if (id === 179) return [study, domain(id), scriptDigest('labs/motion/grain.ts', 'illustrations/samplePattern.ts'), still]
  if (id === 247) return [study, domain(id), scriptDigest('labs/pipeline/shield.ts'), still]
  if (id === 265) return [study, domain(id), scriptDigest('labs/pipeline/relay.ts'), still]
  if (id === 258) return [study, domain(id), scriptDigest('labs/pipeline/porcelain.ts'), still]
  if (id === 248) return [study, domain(id), scriptDigest('labs/pipeline/clusters.ts'), still]
  if (id === 210) return [study, domain(id), scriptDigest('labs/motion/cloudFarms.ts'), still]
  if (id === 160) return [study, domain(id), scriptDigest('labs/motion/pennant.ts'), still]
  if (id === 201) return [study, domain(id), scriptDigest('labs/motion/portcullis.ts', 'illustrations/order.ts'), still]
  if (id === 193) return [study, domain(id), scriptDigest('labs/motion/pottery.ts'), still]
  if (id === 176) return [study, domain(id), scriptDigest('labs/motion/eddies.ts'), still]
  if (id === 144) return [study, domain(id), scriptDigest('labs/light/eclipse.ts'), still]
  if (id === 137) return [study, domain(id), scriptDigest('labs/light/terrace.ts'), still]
  if (id === 170) return [study, domain(id), scriptDigest('labs/motion/veil.ts', 'labs/motion/noise.ts'), still]
  if (id === 173) return [study, domain(id), scriptDigest('labs/motion/brazier.ts'), still]
  if (id === 150) return [study, domain(id), scriptDigest('labs/motion/sleeves.ts', 'labs/motion/kinematics.ts'), still]
  if (id === 149) return [study, domain(id), scriptDigest('labs/motion/expressions.ts'), still]
  if (id === 40 || id === 41) return [study, scriptDigest('worlds/workbench.ts'), still]
  if (id === 4) return [study, domain(id), scriptDigest('labs/craft/mill.ts'), still]
  if (id === 19) return [study, domain(id), scriptDigest('labs/craft/banners.ts'), still]
  if (id === 34) return [study, domain(id), scriptDigest('labs/craft/redPaint.ts'), still]
  if (id === 80) return [study, domain(id), scriptDigest('labs/craft/impostor.ts'), still]
  if (id === 44) return [study, domain(id), scriptDigest('labs/craft/weave.ts'), still]
  if (id === 46) return [study, domain(id), scriptDigest('labs/craft/packedTile.ts'), still]
  if (id === 60) return [study, domain(id), scriptDigest('labs/craft/sundown.ts', 'illustrations/order.ts'), still]
  if (id === 53) return [study, domain(id), scriptDigest('labs/dials.ts'), still]
  if (still && surfaces[id]) return [study, domain(id), still]
  if (id === 87) return [study, domain(id), scriptDigest('labs/light/burnedChart.ts'), still]
  if (id === 88) return [study, domain(id), scriptDigest('labs/light/pavement.ts'), still]
  if (id === 86) return [study, domain(id), scriptDigest('labs/light/marble.ts'), still]
  if (id === 97) return [study, domain(id), scriptDigest('labs/light/sunset.ts'), still]
  if (id === 92) return [study, domain(id), scriptDigest('labs/light/coast.ts'), still]
  if (id === 100) return [study, domain(id), scriptDigest('labs/light/harbour.ts'), still]
  if (id === 103) return [study, domain(id), scriptDigest('labs/light/absorption.ts'), still]
  return [study, domain(id), scenes[id] && scriptDigest('worlds/' + modules[scenes[id].theme] + '.ts')]
}
const pbrCode = scriptDigest('illustrations/PbrDiagram.tsx', 'illustrations/reflectance.ts')
const modules = {
  island: 'landscape',
  waves: 'landscape',
  shadows: 'courtyard',
  ruins: 'courtyard',
  relief: 'workbench',
  forge: 'workbench',
}
const cutArt = ['looks', 'reveals'].map((name) => sha(readFileSync('public/eyeline/' + name + '.webp')))
const cutEvidence = [scriptDigest('exercises/Cut.tsx', 'exercises/Cut.css'), ...cutArt]
const fieldFiles: Record<number, string[]> = {
  148: ['Cuff.tsx', 'motion/cuffView.ts', 'motion/poses.css'],
  156: ['Tread.tsx', 'motion/stance.ts', 'motion/poses.css'],
  164: ['Dodge.tsx', 'action/controls.css'],
  167: ['Trail.tsx', 'action/swing.ts', 'action/controls.css'],
  174: ['Spark.tsx'],
  239: ['Meter.tsx', '../labs/pipeline/tunnel.ts', '../labs/pipeline/passArtwork.ts'],
}
const neonGuide = [
  scriptDigest('evolution/ReflectionGuide.tsx', 'evolution/reflection.ts'),
  ...['a', 'b', 'a-base', 'b-base'].map((s) => sha(readFileSync('public/scenes/neon-turn-' + s + '.webp'))),
]
const badgeCode = scriptDigest('learn/BadgeLab.tsx', 'learn/medallion.ts')
function pathDigest(id: number) {
  return paths.flatMap(({ stages, ...course }) =>
    stages
      .filter((s) => s.id === id)
      .map(detailedStage)
      .map(({ url, ...stage }) => [
        { ...course, url: course.slug },
        stages.map((s) => s.id),
        stage,
        sha(readFileSync('public/learn/' + id + '.webp')),
        samples[id] ? [badgeCode, samples[id]] : primaryStudy(id) ? modelDigest(id) : workshop(id),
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
if (mode && mode !== 'shared') {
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
  const chapter = (openings as Partial<Record<number, number>>)[id]
  if (chapter !== undefined) {
    assert.ok(t.study && t.chapters[chapter - 1] && plates[id], 'Incomplete illustrated lesson ' + id)
  }
  const facts = {
    diagramChapter: chapter,
    ...coverage(t),
    checkedLinks: sourceLinks.filter((r) => r.check).length,
  }
  const p = plates[id],
    slug = t.path.split('/').at(-2)!
  const image = facts.art ? sha(readFileSync('public/studies/' + id + '.webp')) : null
  const diagram = p
    ? sha([
        ...(id === 33 ? [pbrCode] : []),
        ...(p.studyBackdrop ? [image] : []),
        p.labels,
        p.caption,
        p.control,
        ...(p.initial == null ? [] : [p.initial]),
        ...(p.readout ? [Array.from({ length: 101 }, (_, v) => p.readout!(v / 100))] : []),
        [0, 25, 50, p.initial ?? 76, 100].map((v) => [drawing(id, true, v), drawing(id, false, v)]),
      ])
    : null
  const model = facts.study ? modelDigest(id) : null
  const pass = facts.engineLab ? workshop(id) : null
  const [a, b] = id === 35 ? lessonFor(id).cues : exercises[id]
  const inputs: Record<string, unknown> = {
    practice: [
      exercises[id],
      [articleHash(id, a), articleHash(id, b)],
      special[id]
        ? id === 35
          ? [badgeCode, lessonFor(35).cues, special[id], sha(readFileSync('public/learn/35.webp'))]
          : id === 294
            ? [special[id], cutEvidence, image]
            : [special[id], scriptDigest('practice/StyleStudy.tsx')]
        : (pass ?? model),
    ],
    prose: [
      t.title,
      t.aliases,
      t.intro,
      t.guide,
      t.chapters,
      t.use,
      t.limit,
      t.related,
      ...(id === 294 ? restaurantReadings : []),
    ],
    references: [readings(t), video[id]],
    drawing: diagram,
    model,
    workshop: pass,
    pathLesson: facts.learning ? pathDigest(id) : null,
    scene:
      id === 96
        ? [evolutionCode.get(locationFor(id)!.key), neonGuide]
        : facts.evolution
          ? evolutionCode.get(locationFor(id)!.key)
          : null,
    presentation: [facts.primaryExample, special[id], model, pass],
    art: id === 294 ? [image, t.study, ...cutArt] : [image, t.study],
    behavior: facts.interactive
      ? [
          facts.primaryExample === 'audio' || domain(id) === 'foliage' ? model : null,
          p?.control ? diagram : null,
          facts.lab ? [demos[id], renders] : null,
          ...(fields[id]
            ? [fields[id], scriptDigest(...fieldFiles[id].map((name) => 'exercises/' + name))]
            : []),
          ...(id === 294 ? [cutEvidence, special[id]] : []),
          facts.materialLab ? surfaces[id] : null,
          scenes[id] ? modelDigest(id) : null,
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
  const log: SharedLog = JSON.parse(read(sharedPath))
  const shared = sharedReport(rows, log, mode === 'shared' ? process.argv.slice(3) : undefined)
  if (mode === 'shared') writeFileSync(sharedPath, JSON.stringify(log, null, 2) + '\n')
  for (const [file, record] of writes) writeFileSync(file, JSON.stringify(record, null, 2) + '\n')
  // Keep each entry on its own line so unrelated editorial changes merge cleanly.
  const data =
    '{"rubric":' +
    JSON.stringify(rubric) +
    ',"shared":' +
    JSON.stringify(shared) +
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
  const open = shared.filter((item) => !['baseline', 'verified'].includes(item.status))
  console.log(
    rows.flatMap((r) => r.review).filter((r) => r.status === 'stale').length +
      ' stale entry checks · ' +
      open.length +
      ' open shared checks',
  )
  for (const item of open) console.log(item.key, item.status, item.changed.join(', '))
  console.log('Open editorial/index.html or read editorial/coverage.json')
}
generateReport()
