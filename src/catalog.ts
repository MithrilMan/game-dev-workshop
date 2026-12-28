import { galleryPath, gallery } from './evolution/scenes'
import { learningPath, learningPages, learnPage } from './learning'
import { lessons } from './labs/registry'
import { findExperiment } from './temple/experiments'
import { scenes } from './worlds/lessons'
import { surfaces } from './surfaces'
import { comparisons, comparisonPath } from './comparisons'
import data from './generated.json'
import sources from '../content/sources.json'
import { demos } from './demos'

export const { groups, entries, base, siteOrigin } = data
export const repo = 'https://github.com/MithrilMan/game-dev-workshop'
export const xHandle = 'FabioAngela79'
export const profileX = 'https://x.com/' + xHandle
export const home = base + '/'
export const redirects: Record<string, string> = Object.fromEntries(
  Object.entries(data.redirections).map(([k, v]) => [base + k, base + v]),
)
export type Term = (typeof entries)[number]
export const termJSON = (entry: Term) => base + '/api' + entry.path.slice(base.length, -1) + '.json'
export const term = (id: number) => entries[id - 1]
const examples = [112, 219, 197, 83, 172]
export const interactive = [
  ...examples,
  ...entries
    .filter((t) => lessons[t.id] || demos[t.id] || surfaces[t.id] || scenes[t.id] || findExperiment(t.id))
    .map((t) => t.id)
    .filter((n) => !examples.includes(n)),
].map(term)
export const indexPath = base + '/browse/',
  agentsPath = base + '/agents/',
  studioPath = base + '/studio/',
  labsPath = base + '/demo/',
  savedPath = base + '/saved/'
export const routes = [
  home,
  learningPath,
  ...learningPages,
  ...comparisons.map((c) => comparisonPath(c.slug)),
  indexPath,
  agentsPath,
  galleryPath,
  ...gallery.map((s) => s.path),
  studioPath,
  labsPath,
  savedPath,
  ...[...groups, ...entries].map((t) => t.path),
]
export function page(path: string) {
  const landing = path === home
  const comparison = comparisons.find((c) => comparisonPath(c.slug) === path)
  const item = entries.find((t) => t.path === path)
  const group = item ? groups[item.group] : groups.find((g) => g.path === path)
  const saved = path === savedPath
  const lab = path === labsPath
  const place = gallery.find((s) => s.path === path)
  const evolution = !!place || path === galleryPath
  const studio = path === studioPath
  const agents = path === agentsPath
  const learning = learnPage(path)
  const title = evolution
    ? place
      ? place.title + ' · Scene Evolution'
      : 'Scene Evolution'
    : learning
      ? learning.title
      : agents
        ? 'Agents'
        : studio
          ? '3D Studio · The Sunken Temple'
          : landing
            ? 'The visual game development encyclopedia'
            : (comparison?.title ??
              item?.title ??
              group?.name ??
              (saved
                ? 'Bookmarks'
                : lab
                  ? 'Interactive labs'
                  : path === indexPath
                    ? 'All entries'
                    : 'Page not found'))
  const description = evolution
    ? (place?.summary ??
      'Explore seven interactive scenes. Build the image layer by layer and isolate individual game rendering techniques.')
    : learning
      ? learning.description
      : agents
        ? 'Give a coding agent your game design goal and constraints. Compare techniques, plan an engine-specific implementation and verify it in play.'
        : studio
          ? 'Explore the Sunken Temple in real time. Orbit a sword, focus the camera, filter shadows and inspect the depth buffer in this interactive Three.js workshop.'
          : (comparison?.question ??
            item?.intro ??
            (lab
              ? 'Explore game graphics with interactive comparisons and simulations.'
              : 'A visual guide to game art and development. ' +
                (group
                  ? group.ids
                      .map((id) => term(id).title)
                      .join(', ')
                      .slice(0, 100) + '…'
                  : 'Explore ' + entries.length + ' illustrated terms, with examples and sources.')))
  return {
    path,
    place,
    evolution,
    learning,
    agents,
    studio,
    landing,
    comparison,
    item,
    group,
    saved,
    lab,
    title,
    description,
  }
}
export type Page = ReturnType<typeof page>
const normalize = (s: string) =>
  s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
const index = entries.map((t) => {
  const names = [t.title, ...t.aliases, t.search].map(normalize)
  return { t, names, keys: [...names, groups[t.group].name].map(normalize).join(' ') }
})
export function search(input: string) {
  const query = normalize(input)
  if (!query) return entries
  const words = query.split(' ')
  return index
    .filter(({ keys }) => words.every((w) => keys.includes(w)))
    .map(({ t, names }) => ({
      t,
      rank:
        names[0] === query
          ? 0
          : names.includes(query)
            ? 1
            : names.some((n) => n.startsWith(query))
              ? 2
              : names.some((n) => n.includes(query))
                ? 3
                : 4,
    }))
    .sort((a, b) => a.rank - b.rank)
    .map(({ t }) => t)
}

export const readings = (t: Term) => sources.filter((s) => s.terms.includes(t.id))
export const video: Record<number, [string, string, string]> = {
  112: ['4P97Za7jHig', 'Easy Ambient Occlusion in Blender', 'Sina Sinaie'],
  219: ['5M8lkcSaVng', 'Cinematic Depth of Field · Tips & Tricks', 'Unreal Engine'],
  197: ['rQG9aUWarwE', 'Field of view visualisation (E01)', 'Sebastian Lague'],
  83: ['71gny-kYRw0', 'Inigo Quilez · Unlocking Creativity with Signed Distance Fields', 'ACM SIGGRAPH'],
  172: ['mgZ5GQXv0w8', 'GPUParticles3D (Godot 4)', 'Arcane Energy'],
}
export function preference(key: string, fallback = '') {
  try {
    return localStorage.getItem('gdw.' + key) ?? fallback
  } catch {
    return fallback
  }
}
export function remember(key: string, value: string) {
  try {
    localStorage.setItem('gdw.' + key, value)
    return true
  } catch {
    return false
  }
}
