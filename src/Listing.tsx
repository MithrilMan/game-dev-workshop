import { lessons } from './labs/registry'
import { articleTemple as findExperiment } from './practice/modes'
import { StudioLink } from './temple/Studio'
import { scenes } from './worlds/lessons'
import { surfaces } from './surfaces'
import { useState } from 'react'
import {
  Compass,
  Search,
  Zap,
  Spline,
  Box,
  Boxes,
  Monitor,
  BookOpen,
  ArrowUpRight,
  Flame,
} from 'lucide-react'
import {
  entries,
  interactive,
  term,
  indexPath,
  groups,
  video,
  repo,
  base,
  search,
  type Page,
  type Term,
} from './catalog'
import { demos } from './demos'
import { plates } from './illustrations'
import { symbols } from './Navigation'

export function Listing({ current, saved }: { current: Page; saved: number[] }) {
  const [filter, setFilter] = useState('')
  const [mode, filterBy] = useState('')
  const found = search(filter)
  const list = (
    current.saved
      ? saved.map(term)
      : current.lab
        ? interactive
        : current.group
          ? current.group.ids.map(term)
          : current.path === indexPath
            ? [...entries].sort((a, b) => a.title.localeCompare(b.title, 'en'))
            : []
  ).filter(
    (t) =>
      found.includes(t) &&
      (!mode ||
        (mode === 'demo' && demos[t.id]) ||
        (mode === 'schema' && plates[t.id]?.control) ||
        (mode === '3d' && (t.id === 35 || surfaces[t.id] || scenes[t.id] || lessons[t.id])) ||
        (mode === 'engine' && findExperiment(t.id)) ||
        (mode === 'video' && video[t.id])),
  )
  if (filter.trim()) list.sort((a, b) => found.indexOf(a) - found.indexOf(b))
  return (
    <>
      <a className="crumb" href={indexPath}>
        <Compass /> Encyclopedia
      </a>
      <h1>{current.title}</h1>
      {!current.saved && (
        <p className="intro" role="status">
          {list.length} {list.length === 1 ? 'entry' : 'entries'} · {list.filter((t) => demos[t.id]).length}{' '}
          effect labs ·{' '}
          {list.filter((t) => t.id === 35 || surfaces[t.id] || scenes[t.id] || lessons[t.id]).length} 3D
          studies · {list.filter((t) => plates[t.id]?.control).length} adjustable diagrams ·{' '}
          {list.filter((t) => findExperiment(t.id)).length} temple lessons ·{' '}
          {list.filter((t) => video[t.id]).length} videos
        </p>
      )}
      {current.lab && <StudioLink />}
      {current.lab && (
        <p className="intro">
          Open any entry to try its live example alongside the explanation. Each comparison also opens in the
          shared studio.
        </p>
      )}
      {current.saved && <p className="intro">Entries saved in this browser.</p>}
      <div className="filters">
        <label className="field">
          <Search />
          <input
            type="search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            aria-label="Filter entries"
            placeholder="Filter entries…"
          />
        </label>
        <button aria-pressed={mode === 'demo'} onClick={() => filterBy(mode === 'demo' ? '' : 'demo')}>
          <Zap />
          Effect labs
        </button>
        {!current.lab && (
          <button
            aria-pressed={mode === 'schema'}
            onClick={() => filterBy(mode === 'schema' ? '' : 'schema')}
          >
            <Spline />
            Diagram sliders
          </button>
        )}
        <button aria-pressed={mode === '3d'} onClick={() => filterBy(mode === '3d' ? '' : '3d')}>
          <Box />
          3D studies
        </button>
        <button aria-pressed={mode === 'engine'} onClick={() => filterBy(mode === 'engine' ? '' : 'engine')}>
          <Boxes />
          Temple scenes
        </button>
        <button aria-pressed={mode === 'video'} onClick={() => filterBy(mode === 'video' ? '' : 'video')}>
          <Monitor />
          With video
        </button>
      </div>
      {!list.length && (
        <div className="empty">
          {current.saved && !saved.length ? 'Bookmark an entry to find it here.' : 'No matching entries.'}{' '}
          <a href={indexPath}>Browse all entries</a>
        </div>
      )}
      <p className="request">
        Missing a term? <a href={repo + '/issues/new?template=topic.yml'}>Suggest a topic on GitHub</a>
      </p>
      <div className="list">
        {list.map((t) => (
          <Entry key={t.id} t={t} />
        ))}
      </div>
    </>
  )
}
function Entry({ t }: { t: Term }) {
  const Icon = symbols[t.group] ?? BookOpen
  return (
    <a className="entry" href={t.path}>
      {t.hasStudy && (
        <img className="thumbnail" src={base + '/studies/' + t.id + '.webp?preview'} alt="" loading="lazy" />
      )}
      <span className="overline">
        <Icon />
        {groups[t.group].name}
      </span>
      <strong>
        {t.title} <ArrowUpRight />
      </strong>
      <span>{t.aliases.find((name) => name !== t.acronym) ?? t.acronym}</span>
      <div className="badges">
        {demos[t.id] && (
          <small>
            <Flame />
            Lab
          </small>
        )}
        {plates[t.id] && (
          <small>
            <Spline />
            {plates[t.id].control ? 'Adjustable' : 'Illustrated'}
          </small>
        )}
        {(t.id === 35 || surfaces[t.id] || scenes[t.id] || lessons[t.id]) && (
          <small>
            <Box />
            3D
          </small>
        )}
        {findExperiment(t.id) && (
          <small>
            <Boxes />
            Temple
          </small>
        )}
        {video[t.id] && (
          <small>
            <Monitor />
            Video
          </small>
        )}
      </div>
    </a>
  )
}
