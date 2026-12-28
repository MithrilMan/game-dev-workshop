import { isolatedScene } from './evolution/sequence'
import { compactStudy, primaryStudy } from './labs/studies'
import { findExperiment } from './temple/experiments'
import { scenes } from './worlds/lessons'
import { readings, video, type Term } from './catalog'
import { plates } from './illustrations'
import { demos } from './demos'
import { surfaces } from './surfaces'
import { comparisons } from './comparisons'
export function coverage(t: Term) {
  const id = t.id,
    p = plates[id],
    sources = readings(t)
  return {
    diagram: !!p,
    slider: !!p?.control,
    lab: !!demos[id],
    materialLab: !!surfaces[id],
    evolution: !!isolatedScene(id),
    engineLab: !!findExperiment(id),
    sceneLab: !!scenes[id],
    three: !!(compactStudy(id)),
    study: !!primaryStudy(id),
    embedded: !!(findExperiment(id) || compactStudy(id)),
    art: !!t.study,
    video: !!video[id],
    interactive: !!(p?.control || demos[id] || surfaces[id] || scenes[id]),
    imagegen: !!t.study,
    comparisons: comparisons.filter((c) => c.ids.includes(id) || c.overview === id).map((c) => c.slug),
    guidedSources: sources.filter((s) => s.guide).length,
    sourceCount: sources.length,
    sourceHosts: new Set(sources.map((s) => new URL(s.url).hostname)).size,
    sections: t.chapters.length,
    proseWords: [t.intro, t.guide, t.use, t.limit, ...t.chapters.flatMap((s) => s.paragraphs)]
      .join(' ')
      .trim()
      .split(/\s+/).length,
  }
}
