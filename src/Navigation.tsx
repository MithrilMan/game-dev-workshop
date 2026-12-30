import { galleryPath } from './evolution/scenes'
import { learningPath } from './learning'
import { lessons } from './labs/registry'
import { articleTemple as findExperiment } from './practice/modes'
import { StudioLink } from './temple/Studio'
import { scenes } from './worlds/lessons'
import { surfaces } from './surfaces'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Route,
  BookOpen,
  Bot,
  Github,
  Star,
  Brush,
  Bookmark,
  Box,
  Boxes,
  ChevronRight,
  Cloud,
  Compass,
  Contrast,
  Diamond,
  Eye,
  Flame,
  Focus,
  Gamepad2,
  Gauge,
  Grid2x2,
  Layers3,
  Leaf,
  LibraryBig,
  Lightbulb,
  Menu,
  Moon,
  Mountain,
  Palette,
  PersonStanding,
  Search,
  Sparkles,
  Spline,
  Sun,
  SunMedium,
  Swords,
  TreePine,
  Waves,
  X,
  Zap,
  Monitor,
  Scan,
  Orbit,
  SlidersHorizontal,
} from 'lucide-react'
import {
  entries,
  home,
  base,
  repo,
  profileX,
  xHandle,
  agentsPath,
  groups,
  indexPath,
  interactive,
  labsPath,
  studioPath,
  preference,
  remember,
  savedPath,
  search,
  term,
  video,
  type Term,
  type Page,
} from './catalog'
import { demos } from './demos'
import { plates } from './illustrations'

const symbols = [
  Palette,
  Brush,
  Box,
  Layers3,
  Diamond,
  TreePine,
  Mountain,
  Leaf,
  Waves,
  Orbit,
  Sun,
  Lightbulb,
  Contrast,
  PersonStanding,
  Swords,
  Sparkles,
  Boxes,
  Eye,
  Cloud,
  Focus,
  SlidersHorizontal,
  Monitor,
  Scan,
  Gauge,
  Gamepad2,
]
export function Sidebar({ current }: { current: Page }) {
  return (
    <nav className="sidebar" aria-label="Encyclopedia">
      <a className="section" href={indexPath} aria-current={current.path === indexPath ? 'page' : undefined}>
        <LibraryBig />
        All entries <small>{entries.length}</small>
      </a>
      <a className="section" href={learningPath} aria-current={current.learning ? 'page' : undefined}>
        <Route />
        Learning paths
      </a>
      <a className="section" href={labsPath} aria-current={current.lab ? 'page' : undefined}>
        <Grid2x2 />
        Interactive labs <small>{interactive.length}</small>
      </a>
      <a className="section" href={studioPath} aria-current={current.studio ? 'page' : undefined}>
        <Box />
        3D studio
      </a>
      <a className="section" href={galleryPath} aria-current={current.evolution ? 'page' : undefined}>
        <Layers3 />
        Scene evolution
      </a>
      <a className="section drawerOnly" href={agentsPath}>
        <Bot />
        Agents
      </a>
      <a className="section drawerOnly" href={repo} target="_blank" rel="noopener noreferrer">
        <Github />
        Star on GitHub
      </a>
      <a className="section drawerOnly" href={profileX} target="_blank" rel="noopener noreferrer">
        <ArrowUpRight />@{xHandle} on X
      </a>
      <hr />
      <h2>Topics</h2>
      {groups.map((g, i) => {
        const Icon = symbols[i] ?? BookOpen,
          active = current.group === g
        return (
          <div key={g.name}>
            <a
              href={g.path}
              className={'topic' + (active ? ' active' : '')}
              aria-current={current.path === g.path ? 'page' : undefined}
            >
              <Icon />
              {g.name}
              <ChevronRight className="chev" />
            </a>
            {active && (
              <div className="children">
                {g.ids.map(term).map((t) => (
                  <a key={t.id} href={t.path} aria-current={t === current.item ? 'page' : undefined}>
                    {t.title}
                  </a>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </nav>
  )
}
export function SearchDialog({ close }: { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, update] = useState(''),
    [cursor, select] = useState(0)
  const result = query.trim() ? search(query) : interactive.slice(0, 5)
  useEffect(() => {
    dialog.current?.showModal()
  }, [])
  useEffect(() => {
    dialog.current?.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' })
  }, [cursor, query])
  return (
    <dialog
      ref={dialog}
      onClose={close}
      className="finder"
      aria-label="Search the catalog"
      onClick={(e) => {
        if (e.target === e.currentTarget) dialog.current?.close()
      }}
    >
      <div>
        <div className="field">
          <Search />
          <input
            autoFocus
            aria-label="Search by name or acronym"
            role="combobox"
            aria-controls="results"
            aria-expanded="true"
            aria-activedescendant={result.length ? 'row' + cursor : undefined}
            value={query}
            placeholder="Find a name or acronym…"
            onChange={(e) => {
              update(e.target.value)
              select(0)
            }}
            onKeyDown={(e) => {
              if (!result.length) return
              if (e.key === 'Enter') {
                e.preventDefault()
                location.href = result[cursor].path
              }
              if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault()
                select((cursor + (e.key === 'ArrowUp' ? -1 : 1) + result.length) % result.length)
              }
            }}
          />
          <button aria-label="Close search" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <p className="overline" role="status">
          {query.trim() ? result.length + ' results' : 'Start exploring'}
        </p>
        <div className="results" role="listbox" id="results" aria-label="Entries">
          {result.map((t, i) => (
            <a
              key={t.id}
              id={'row' + i}
              href={t.path}
              tabIndex={-1}
              role="option"
              aria-selected={cursor === i}
            >
              {demos[t.id] ? <Spline /> : <BookOpen />}
              <span>
                {t.title} <small>{t.acronym}</small>
                <small className="sub">{t.aliases[0] ?? groups[t.group].name}</small>
              </span>
              <ChevronRight />
            </a>
          ))}
        </div>
        {!result.length && <p className="empty">No entries found. Try a name or an acronym like SDF.</p>}
      </div>
    </dialog>
  )
}
export function Header({ current, count }: { current: Page; count: number }) {
  const [light, setLight] = useState(false),
    [finding, setFinding] = useState(false)
  const drawer = useRef<HTMLDialogElement>(null)
  const [menu, openMenu] = useState(false)
  useEffect(() => {
    if (menu) drawer.current?.showModal()
  }, [menu])
  useEffect(() => {
    setLight(preference('theme') === 'light')
    const onKey = (e: KeyboardEvent) => {
      if (
        ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') ||
        (e.key === '/' &&
          !e.ctrlKey &&
          !e.metaKey &&
          !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName))
      ) {
        e.preventDefault()
        if (!document.querySelector('dialog[open]')) setFinding(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  const label = light ? 'Use dark theme' : 'Use light theme'
  return (
    <header
      className={
        current.landing || current.evolution || current.studio || current.agents || current.learning
          ? 'front'
          : undefined
      }
    >
      <a className="skip" href="#content">
        Skip to content
      </a>
      <button className="mobile icon" aria-label="Open topics" onClick={() => openMenu(true)}>
        <Menu />
      </button>
      <a className="logo" aria-label="Game Dev Workshop" href={home}>
        <img src={base + '/mithril.webp'} width="56" height="56" alt="" />
        <span>Game Dev Workshop</span>
      </a>
      <nav className="frontnav" aria-label="Main">
        <a href={indexPath} aria-current={current.path === indexPath ? 'page' : undefined}>
          Encyclopedia
        </a>
        <a href={learningPath} aria-current={current.learning ? 'page' : undefined}>
          Learn
        </a>
        <a href={galleryPath} className="evolutionNav" aria-current={current.evolution ? 'page' : undefined}>
          <Layers3 aria-hidden="true" />
          Evolution
        </a>
        <a href={labsPath} aria-current={current.lab ? 'page' : undefined}>
          Labs
        </a>
        <a href={studioPath} aria-current={current.studio ? 'page' : undefined}>
          3D studio
        </a>
      </nav>
      <button
        className="search"
        aria-label="Search the catalog"
        aria-keyshortcuts="Control+k Meta+k /"
        onClick={() => setFinding(true)}
      >
        <Search />
        <span>Search terms…</span>
        <kbd>Ctrl K</kbd>
      </button>
      <div className="tools">
        <a
          href={agentsPath}
          className="agentNav"
          aria-label="Agents"
          title="Agents"
          aria-current={current.agents ? 'page' : undefined}
        >
          <Bot aria-hidden="true" />
          <span>Agents</span>
        </a>
        <a
          className="starNav"
          href={repo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Star on GitHub"
          title="Star on GitHub"
        >
          <Github aria-hidden="true" />
          <span>Star on GitHub</span>
          <Star aria-hidden="true" fill="currentColor" />
        </a>
        <a
          href={profileX}
          className="icon socialX"
          aria-label={xHandle + ' on X'}
          title={'@' + xHandle + ' on X'}
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" stroke="none">
            <path
              fillRule="evenodd"
              d="M2 3h6.5l5 6.7L19.3 3H22l-7.3 8.3L22 21h-6.5l-5.3-7.1L4 21H1.5l7.5-8.6ZM5.7 4.8l10.7 14.4h2L7.7 4.8Z"
            />
          </svg>
        </a>
        <i />
        <a
          className="saved icon"
          title={`Bookmarks (${count})`}
          href={savedPath}
          aria-label={'Bookmarks, ' + count}
        >
          <Bookmark />
          {count > 0 && <small>{count}</small>}
        </a>
        <button
          className="icon"
          aria-label={label}
          title={label}
          onClick={() => {
            const mode = light ? 'dark' : 'light'
            document.documentElement.dataset.theme = mode
            remember('theme', mode)
            setLight(!light)
          }}
        >
          {light ? <Moon /> : <SunMedium />}
        </button>
      </div>
      {menu && (
        <dialog
          ref={drawer}
          className="drawer"
          aria-label="Topics"
          onClose={() => openMenu(false)}
          onClick={(e) => {
            if (e.target === drawer.current) drawer.current.close()
          }}
        >
          <div>
            <button className="icon" aria-label="Close topics" onClick={() => drawer.current?.close()}>
              <X />
            </button>
            <Sidebar current={current} />
          </div>
        </dialog>
      )}
      {finding && <SearchDialog close={() => setFinding(false)} />}
    </header>
  )
}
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
      {t.study && (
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
