import { fields } from './exercises/specs'
import { audioStudies } from './practice/audio'
import { readings } from './readings'
import { paths } from './learning'
import { isolatedScene } from './evolution/sequence'
import { compactStudy, primaryStudy } from './labs/studies'
import { articleTemple as findExperiment, special } from './practice/modes'
import { scenes } from './worlds/lessons'
import { video, type Term } from './catalog'
import { plates } from './illustrations'
import { demos } from './demos'
import { surfaces } from './surfaces'
import { comparisons } from './comparisons'
export function coverage(t: Term) {
  const id = t.id,
    p = plates[id],
    sources = readings(t)
  return {
    primaryExample:
      id === 294
        ? 'storyboard'
        : audioStudies[id]
          ? 'audio'
          : special[id]?.key === 'badge'
            ? 'compass'
            : special[id]
              ? 'drawing'
              : findExperiment(id)
                ? 'temple'
                : 'study',
    diagram: !!p,
    slider: !!p?.control,
    lab: !!demos[id],
    materialLab: !!surfaces[id],
    learning: paths.some((c) => c.stages.some((s) => s.id === id)),
    evolution: !!isolatedScene(id),
    engineLab: !!findExperiment(id),
    sceneLab: !!scenes[id],
    three: id === 35 || (!!compactStudy(id) && !audioStudies[id]),
    study: !!primaryStudy(id),
    embedded: !!(special[id] || findExperiment(id) || compactStudy(id)),
    art: !!t.study,
    video: !!video[id],
    interactive: !!(
      id === 294 ||
      fields[id] ||
      audioStudies[id] ||
      p?.control ||
      demos[id] ||
      surfaces[id] ||
      scenes[id]
    ),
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
