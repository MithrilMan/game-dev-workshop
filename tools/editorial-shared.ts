import { fields } from '../src/exercises/specs'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { domain } from '../src/labs/registry'
import type { coverage } from '../src/coverage'

type Audience = { id: number; facts: ReturnType<typeof coverage> }
type Scope = {
  title: string
  files: string[]
  applies?: (row: Audience) => boolean
}
const filesIn = (dir: string) =>
  readdirSync('src/' + dir)
    .sort()
    .filter((name) => /\.(tsx?|css)$/.test(name))
    .map((name) => dir + '/' + name)

// A file has one review owner. Data tables are evaluated per lesson in editorial.ts.
const scopes: Record<string, Scope> = {
  reader: {
    title: 'Reader, navigation and themes',
    files: [
      'App.tsx',
      'Article.tsx',
      'Listing.tsx',
      'Navigation.tsx',
      'header.css',
      'styles.css',
      'agents.css',
      'Offline.tsx',
      'offline.css',
      'main.tsx',
    ],
  },
  links: { title: 'Shared settings and history', files: ['settings.ts'] },
  practice: {
    title: 'Embedded and studio comparisons',
    files: [
      'practice/Example.tsx',
      'practice/practice.css',
      'practice/modes.ts',
      'labs/StudioHome.tsx',
      'labs/Bench.tsx',
      'labs/studies.ts',
      'labs/useLessonPanel.ts',
      'labs/lessons.css',
    ],
  },
  learn: {
    title: 'Learning path reader and checkpoints',
    files: [
      'Learn.tsx',
      'PathCards.tsx',
      'learn.css',
      'learn/workshop.css',
      'learn/Finale.tsx',
      'learn/GuidedLab.tsx',
      'learn/presets.ts',
    ],
    applies: (r) => r.facts.learning,
  },
  diagrams: {
    title: 'Diagram controls and enlargement',
    files: ['Diagram.tsx', 'illustrations/diagram.css', 'labs/Illustration.tsx'],
    applies: (r) => r.facts.diagram,
  },
  orbit: {
    title: 'Spatial viewer and camera controls',
    files: ['labs/OrbitBench.tsx', 'labs/spatial.ts'],
    applies: (r) => r.facts.three && domain(r.id) !== 'foliage' && r.id !== 35,
  },
  runtime: {
    title: 'Three.js study runtime and primitives',
    files: ['labs/runtime.ts', 'worlds/primitives.ts'],
    applies: (r) => r.facts.sceneLab || (!!domain(r.id) && domain(r.id) !== 'foliage'),
  },
  audio: {
    title: 'Audio player, transport and timing',
    files: filesIn('labs/audio').filter(
      (p) =>
        !['render.ts', 'towerRender.ts', 'towerPlan.ts', 'TowerChart.tsx', 'Timeline.tsx'].includes(
          p.split('/').pop()!,
        ),
    ),
    applies: (r) => r.facts.primaryExample === 'audio',
  },
  fieldStudies: {
    title: 'Secondary exercise layout',
    files: ['exercises/FieldStudy.tsx', 'exercises/fields.css'],
    applies: (r) => !!fields[r.id],
  },
  effects: {
    title: 'Effect labs',
    files: ['Lab.tsx', 'filters.ts', 'simulation.ts'],
    applies: (r) => r.facts.lab,
  },
  materials: {
    title: 'Material and scene viewer',
    files: ['studio.ts', 'MaterialLab.tsx', 'worlds/stage.ts'],
    applies: (r) => r.facts.materialLab || r.facts.sceneLab,
  },
  temple: {
    title: 'Temple viewer, passes and shaders',
    files: filesIn('temple').filter((p) => p !== 'temple/guidance.ts' && p !== 'temple/street.ts'),
    applies: (r) => r.facts.engineLab || r.facts.evolution,
  },
  evolution: {
    title: 'Scene evolution player and renderer',
    files: ['comparison', 'geometry', 'models', 'shaders', 'sequence', 'load', 'renderer', 'stage', 'actors']
      .map((n) => 'evolution/' + n + '.ts')
      .concat([
        'evolution/Viewport.tsx',
        'evolution/CameraBar.tsx',
        'evolution/Evolution.tsx',
        'evolution/evolution.css',
      ]),
    applies: (r) => r.facts.evolution,
  },
}
for (const group of ['craft', 'light', 'motion', 'pipeline', 'foliage']) {
  scopes[group] = {
    title: group[0].toUpperCase() + group.slice(1) + ' study renderer',
    files: filesIn('labs/' + group).filter(
      (p) => !p.endsWith('/index.ts') && !p.endsWith('Lessons.ts') && p !== 'labs/light/absorption.ts',
    ),
    applies: (r) => domain(r.id) === group,
  }
}

export const sharedPath = 'editorial/shared.json'
type Snapshot = { files: Record<string, string> } & (
  | { status: 'baseline' }
  | { status: 'verified' | 'needs-work' | 'deferred'; reason: string; reviewed: string }
)
export type SharedLog = Record<string, Snapshot>
export function snapshot() {
  const seen = new Set<string>()
  const files: Record<string, Record<string, string>> = {}
  for (const [key, scope] of Object.entries(scopes)) {
    files[key] = {}
    for (const file of scope.files) {
      const path = 'src/' + file
      assert.ok(!seen.has(path), 'Duplicate shared dependency ' + path)
      seen.add(path)
      files[key][path] = createHash('sha256')
        .update(readFileSync(path, 'utf8').replaceAll('\r\n', '\n'))
        .digest('hex')
    }
  }
  return files
}
export function sharedReport(rows: Audience[], log: SharedLog, update?: string[]) {
  const current = snapshot()
  for (const key of Object.keys(log)) assert.ok(Object.hasOwn(scopes, key), 'Retired shared review ' + key)
  if (update) {
    const [key, status, reason] = update
    assert.ok(
      Object.hasOwn(scopes, key) &&
        (status === 'verified' || status === 'needs-work' || status === 'deferred') &&
        reason?.trim() &&
        update.length === 3,
      'Use shared <scope> <verified|needs-work|deferred> "<evidence>"',
    )
    log[key] = {
      status,
      reason: reason.trim(),
      reviewed: new Date().toISOString().slice(0, 10),
      files: current[key],
    }
  }
  return Object.entries(scopes).map(([key, { title, applies }]) => {
    const stored = log[key]
    if (stored) {
      assert.ok(
        stored.files &&
          (stored.status === 'baseline' ||
            (['verified', 'needs-work', 'deferred'].includes(stored.status) &&
              stored.reason.trim() &&
              stored.reviewed)),
        key,
      )
    }
    const before = stored?.files ?? {},
      after = current[key]
    const changed = [...new Set([...Object.keys(before), ...Object.keys(after)])].filter(
      (p) => before[p] !== after[p],
    )
    const status = !stored ? 'unreviewed' : changed.length ? 'stale' : stored.status
    const ids = rows.filter((row) => !applies || applies(row)).map((r) => r.id)
    const decision =
      stored && stored.status !== 'baseline'
        ? { status: stored.status, reason: stored.reason, reviewed: stored.reviewed }
        : undefined
    return { key, title, status, changed, ids, decision }
  })
}
