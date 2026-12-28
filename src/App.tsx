import { locationFor } from './evolution/scenes'
import { isolatedScene } from './evolution/sequence'
import { Evolution } from './evolution/Evolution'
import { Learn } from './Learn'
import { Offline } from './Offline'
import { Agents } from './Agents'
import { StudioHome } from './labs/StudioHome'
import { Studio } from './temple/Studio'
import { findExperiment } from './temple/experiments'
import { Bench } from './labs/Bench'
import { scenes } from './worlds/lessons'
import { comparisons, comparisonPath } from './comparisons'
import { Discover } from './Discover'
import { Compare } from './Compare'
import { MaterialLab } from './MaterialLab'
import { surfaces } from './surfaces'
import { settingsHash } from './settings'
import { useState, useEffect } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  ExternalLink,
  FlaskConical,
  Github,
  Link2,
  Play,
  TriangleAlert,
} from 'lucide-react'
import {
  entries,
  indexPath,
  page,
  preference,
  remember,
  base,
  repo,
  profileX,
  agentsPath,
  term,
  video,
  readings,
  type Term,
  type Page,
} from './catalog'
import { demos } from './demos'
import { Header, Listing, Sidebar } from './Navigation'
import { Lab } from './Lab'
import { Illustration } from './labs/Illustration'

export function App({ path }: { path: string }) {
  const current = page(path)
  const [saved, save] = useState<number[]>([])
  const [message, setMessage] = useState('')
  useEffect(() => {
    if (import.meta.env.DEV || !document.querySelector('link[rel=canonical]'))
      document.title = current.title + ' · Game Dev Workshop'
    const read = () =>
      save(
        preference('saved')
          .split(',')
          .map(Number)
          .filter((n) => term(n)),
      )
    read()
    window.addEventListener('storage', read)
    window.addEventListener('pageshow', read)
    const nav = document.querySelector('aside .sidebar')
    const selected = nav?.querySelector<HTMLElement>('.children [aria-current],.topic.active')
    if (nav && selected && selected.offsetTop + 50 > nav.clientHeight)
      nav.scrollTop = selected.offsetTop - nav.clientHeight * 0.5
    return () => {
      window.removeEventListener('storage', read)
      window.removeEventListener('pageshow', read)
    }
  }, [current.title])
  useEffect(() => {
    if (message) {
      const timeout = setTimeout(() => setMessage(''), 3000)
      return () => clearTimeout(timeout)
    }
  }, [message])
  const wide = current.evolution || current.landing || current.studio || current.agents || !!current.learning
  const item = current.item
  return (
    <>
      <Header current={current} count={saved.length} />
      {!wide && (
        <aside>
          <Sidebar current={current} />
        </aside>
      )}
      <main id="content" className={wide ? 'landing' : undefined}>
        {current.landing ? (
          <Discover />
        ) : current.evolution ? (
          <Evolution place={current.place} notify={setMessage} />
        ) : current.learning ? (
          <Learn page={current.learning} notify={setMessage} />
        ) : current.agents ? (
          <Agents />
        ) : current.studio ? (
          <StudioHome notify={setMessage} />
        ) : current.comparison ? (
          <Compare group={current.comparison} />
        ) : item ? (
          <Article
            {...{ item, current }}
            saved={saved.includes(item.id)}
            notify={setMessage}
            toggle={() => {
              const next = saved.includes(item.id) ? saved.filter((n) => n !== item.id) : [item.id, ...saved]
              if (remember('saved', next.join(','))) {
                save(next)
                setMessage(next.includes(item.id) ? 'Entry saved' : 'Bookmark removed')
              } else setMessage('Browser storage is unavailable')
            }}
          />
        ) : (
          <Listing current={current} saved={saved} />
        )}
        <footer>
          <span>
            By <a href="https://github.com/MithrilMan">MithrilMan</a> · <a href={profileX}>X / Twitter</a>
          </span>
          <a href={repo}>GitHub</a>
          <a href={agentsPath}>Agents</a>
          <a href={base + '/llms.txt'}>llms.txt</a>
          <a href={base + '/credits.txt'}>Credits & licenses</a>
          <Offline />
        </footer>
      </main>
      <div role="status" className={message ? 'toast' : ''}>
        {message}
      </div>
    </>
  )
}

type ArticleProps = {
  current: Page
  item: Term
  saved: boolean
  notify: (s: string) => void
  toggle: () => void
}
function Article({ current, item: t, saved, notify, toggle }: ArticleProps) {
  const [copied, mark] = useState(false)
  const [section, choose] = useState(0)
  const temple = findExperiment(t.id)
  const secondary = temple && (surfaces[t.id] || scenes[t.id])
  useEffect(() => {
    const restore = () => {
      const hash = new URLSearchParams(location.hash.slice(1))
      if (demos[t.id] && hash.has('lab')) choose(1)
    }
    restore()
    window.addEventListener('hashchange', restore)
    return () => window.removeEventListener('hashchange', restore)
  }, [t.id])
  const bookmark = saved ? 'Remove bookmark' : 'Bookmark entry'
  const otherNames = t.aliases.filter((a) => a !== t.acronym)
  const next = term((t.id % entries.length) + 1),
    prev = term(t.id === 1 ? entries.length : t.id - 1)
  const tabs = [
    ['Overview', BookOpen],
    ['Effect lab', FlaskConical],
    [video[t.id] ? 'Sources & video' : 'Sources', Clapperboard],
  ] as const
  const issue = (type: 'Source' | 'Correction') =>
    repo +
    '/issues/new?' +
    new URLSearchParams({
      template: type.toLowerCase() + '.yml',
      title: '[' + type + '] ' + t.title,
      entry: t.title,
    })
  return (
    <article>
      <div className="topline">
        <nav className="crumb" aria-label="Breadcrumb">
          <a href={indexPath}>Encyclopedia</a>
          <ChevronRight />
          <a href={current.group?.path}>{current.group?.name}</a>
        </nav>
        <div className="actions">
          <button
            className="icon"
            aria-label={bookmark}
            title={bookmark}
            aria-pressed={saved}
            onClick={toggle}
          >
            <Bookmark fill={saved ? 'currentColor' : 'none'} />
          </button>
          <button
            className="icon"
            title="Copy link with current settings"
            aria-label="Copy link"
            onClick={async () => {
              const link = location.origin + t.path + settingsHash()
              try {
                await navigator.clipboard.writeText(link)
                mark(true)
                notify('Link copied')
                setTimeout(() => mark(false), 1800)
              } catch {
                window.prompt('Copy entry link', link)
              }
            }}
          >
            {copied ? <Check /> : <Link2 />}
          </button>
          <i />
          <a className="icon step" href={prev.path} aria-label={'Previous, ' + prev.title} title={prev.title}>
            <ChevronLeft />
          </a>
          <a className="icon step" href={next.path} aria-label={'Next, ' + next.title} title={next.title}>
            <ChevronRight />
          </a>
        </div>
      </div>
      <h1>
        {t.title}
        {t.acronym && (
          <>
            {' '}
            <span className="chip">{t.acronym}</span>
          </>
        )}
      </h1>
      <p className="intro">{t.intro}</p>
      <div className="lessonGrid">
        <div className="lessonPlay" id="playground">
          {temple ? (
            <Studio topic={t.id} key={t.id} embedded={temple} notify={notify} />
          ) : (
            <Bench id={t.id} />
          )}
        </div>
        <div className="reading">
          <div className="tabs" role="group" aria-label="Entry sections">
            {tabs.map(([title, Icon], i) =>
              !demos[t.id] && i === 1 ? null : (
                <button
                  key={title}
                  aria-pressed={i === section}
                  aria-controls={'part' + i}
                  onClick={(e) => {
                    choose(i)
                    const bar = e.currentTarget.parentElement!
                    if (
                      bar.getBoundingClientRect().top <=
                      document.querySelector('header')!.getBoundingClientRect().bottom + 3
                    )
                      bar.parentElement!.scrollIntoView()
                  }}
                >
                  <Icon />
                  {title}
                </button>
              ),
            )}
          </div>
          <a
            tabIndex={section === 2 ? -1 : 0}
            className="backToLab"
            href="#playground"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('playground')?.scrollIntoView()
              document.querySelector<HTMLCanvasElement>('#playground canvas')?.focus({ preventScroll: true })
            }}
          >
            ↑ Back to demo
          </a>
          <div className="prose" id="part0" hidden={section !== 0}>
            <h2>How it works</h2>
            <p>{t.guide}</p>
            <Illustration id={t.id} />
            {isolatedScene(t.id) && (
              <a className="evRelated" href={isolatedScene(t.id)}>
                Compare {t.title} in {locationFor(t.id)?.title} ↗
              </a>
            )}
            {secondary && <MaterialLab id={t.id} />}
            {t.study && (
              <figure className="study">
                <img
                  loading="lazy"
                  src={base + '/studies/' + t.id + '.webp'}
                  width="744"
                  height="496"
                  alt={t.study}
                />
                <figcaption>
                  <span className="overline">Concept art · ImageGen</span>
                  <span aria-hidden="true">{t.study}</span>
                </figcaption>
              </figure>
            )}
            {t.chapters.map(({ heading, paragraphs }) => (
              <section key={heading}>
                <h2>{heading}</h2>
                {paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </section>
            ))}
            <h2>In practice</h2>
            <p>{t.use}</p>
            {otherNames.length > 0 && (
              <p>
                <b>Also searchable as</b>
                <br />
                {otherNames.join(' · ')}
              </p>
            )}
            <h2>
              <TriangleAlert />
              Trade-off
            </h2>
            <p>{t.limit}</p>
            {comparisons
              .filter((c) => c.ids.includes(t.id) || c.overview === t.id)
              .map((c) => (
                <a key={c.slug} className="relatedCompare" href={comparisonPath(c.slug)}>
                  {c.question}
                  <ArrowUpRight />
                </a>
              ))}
            <button
              className="button"
              onClick={() => {
                choose(2)
                const sources = document.querySelector<HTMLButtonElement>('.tabs [aria-controls="part2"]')
                sources?.focus({ preventScroll: true })
                document.querySelector('.reading')?.scrollIntoView()
              }}
            >
              <BookOpen />
              Explore {readings(t).length} {readings(t).length === 1 ? 'source' : 'sources'}
            </button>
          </div>
          {demos[t.id] && (
            <div className="prose" id="part1" hidden={section !== 1}>
              {demos[t.id] && (
                <>
                  <Lab id={t.id} />
                  <h2>What to look for</h2>
                  <p>{demos[t.id].hint}</p>
                  <h2>About this demo</h2>
                  <p>{demos[t.id].method}</p>
                </>
              )}
              <h2>Compare with</h2>
              {t.related
                .slice(0, 2)
                .map(term)
                .map((r) => (
                  <p key={r.id}>
                    <a href={r.path}>
                      {r.title} <ArrowDownRight />
                    </a>
                    <br />
                    {r.intro}
                  </p>
                ))}
            </div>
          )}
          <div className="prose" id="part2" hidden={section !== 2}>
            <h2>Further reading</h2>
            {readings(t).map(({ title: label, url, guide }) => (
              <a key={url} className="reference" href={url} target="_blank" rel="noreferrer">
                <span>
                  {label}
                  {guide && <small>{guide}</small>}
                </span>
                <ExternalLink />
              </a>
            ))}
            {video[t.id] && <Movie data={video[t.id]} active={section === 2} />}
          </div>
        </div>
      </div>
      <div className="contribute">
        <h2>
          <Github />
          Improve this entry
        </h2>
        <p>
          Check{' '}
          <a href={repo + '/issues?q=' + encodeURIComponent('is:issue "' + t.title + '"')}>existing issues</a>{' '}
          before opening a public proposal.
        </p>
        <div>
          <a href={issue('Source')}>Suggest a source</a>
          <a
            href={issue('Correction')}
            onClick={(e) => {
              const link = new URL(issue('Correction'))
              if (settingsHash()) link.searchParams.set('entry', t.title + ' ' + t.path + settingsHash())
              e.currentTarget.href = link.toString()
            }}
          >
            Report a correction
          </a>
          <a href={repo + '/issues/new?template=topic.yml'}>Request a topic</a>
        </div>
      </div>
      <h2>Related entries</h2>
      <div className="related">
        {t.related.map(term).map((r) => (
          <a href={r.path} key={r.id}>
            {r.title}
            <ArrowUpRight />
          </a>
        ))}
      </div>
      <div className="neighbors">
        <a href={prev.path}>
          <ChevronLeft />
          {prev.title}
        </a>
        <a href={next.path}>
          {next.title}
          <ChevronRight />
        </a>
      </div>
    </article>
  )
}
function Movie({ data: [id, title, author], active }: { data: string[]; active: boolean }) {
  const [load, setLoad] = useState(false)
  useEffect(() => {
    if (!active) setLoad(false)
  }, [active])
  return (
    <>
      <h2>Watch in English</h2>
      <a
        className="reference"
        href={'https://www.youtube.com/watch?v=' + id}
        target="_blank"
        rel="noreferrer"
      >
        {title} · {author}
        <ExternalLink />
      </a>
      {load && active ? (
        <iframe
          allowFullScreen
          title={title}
          src={'https://www.youtube-nocookie.com/embed/' + id}
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <>
          <p>The player contacts YouTube only when you load it. Use the title to open the video directly.</p>
          <button className="button" onClick={() => setLoad(true)}>
            <Play />
            Load video
          </button>
        </>
      )}
    </>
  )
}
