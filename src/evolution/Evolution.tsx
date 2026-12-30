import { useEffect, useState, useRef } from 'react'
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Copy,
  Layers,
  Play,
  Pause,
  Link2,
  RotateCcw,
} from 'lucide-react'
import { galleryPath, gallery, type Location } from './scenes'
import { term } from '../catalog'
import { Viewport, type Status } from './Viewport'
import { turnFor } from './reflection'
import { modes, sequenceFor, encode, type Setup } from './sequence'

export function EvolutionFeature({ featured = false }: { featured?: boolean }) {
  return (
    <a className="evFeature" href={featured ? gallery[0].path : galleryPath}>
      <img
        loading={featured ? 'eager' : 'lazy'}
        src={gallery[0].poster}
        width="1360"
        height="765"
        alt={gallery[0].alt}
      />
      <div>
        <span className="evOver">
          <Layers />
          Scene evolution
        </span>
        <strong>{featured ? 'Lantern Harbor' : 'Build the scene'}</strong>
        <p>
          {featured
            ? gallery[0].summary
            : 'Explore seven worlds, from a luminous forest to a rain-soaked street. Switch one technique at a time and see what makes the difference.'}
        </p>
        <span className="evStart">
          {featured ? 'Try all 12 layers' : 'Explore 7 scenes'} <ArrowUpRight />
        </span>
      </div>
    </a>
  )
}

export function Evolution({ place, notify }: { place?: Location; notify: (s: string) => void }) {
  if (place) return <Player key={place.key} place={place} notify={notify} />
  return (
    <div className="evolution evGallery">
      <span className="evOver">
        <Layers /> Interactive collection
      </span>
      <h1>Scene Evolution</h1>
      <p>
        Seven worlds. Sixty techniques. Watch each layer arrive in motion, fly through the scene or isolate a
        single effect.
      </p>
      <EvolutionFeature featured />
      <div className="evCards">
        {gallery.slice(1).map((s) => (
          <a href={s.path} key={s.key}>
            <img src={s.poster} width="640" height="360" alt={s.alt} loading="lazy" />
            <div>
              <span className="evOver">
                {s.layers.length} layers · {term(s.layers[s.selected].id).title}
              </span>
              <h2>
                {s.title} <ArrowUpRight />
              </h2>
              <p>{s.summary}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
function Player({ place, notify }: { place: Location; notify: (s: string) => void }) {
  const { layers } = place
  const { initial, pair, buildTo, decode, makeBrief } = sequenceFor(place)
  function asStages(s: Setup): Setup {
    if (place.key === 'neon' && turnFor(s)) return s
    const stage = layers.findIndex((_, i) => buildTo(i + 1) === s.mask)
    const n = s.mode !== 'Build' ? s.selected + 1 : s.mask === 0 ? 0 : stage < 0 ? s.selected + 1 : stage + 1
    return { ...initial, mask: buildTo(n), selected: Math.max(n - 1, 0), compare: s.compare, split: s.split }
  }

  const toolbar = useRef<HTMLDivElement>(null)
  const [origin, originAt] = useState('')
  useEffect(() => originAt(location.origin), [])
  const [state, set] = useState(initial)
  const [status, setStatus] = useState<Status>('loading')
  const [playing, play] = useState(false)
  const [tour, run] = useState(false)
  const [manual, show] = useState('')
  const stills = status === 'stills'
  // Keep the reflection lesson and its dedicated stills reachable on entry and reset.
  const startView =
    stills && place.key === 'neon' ? { ...initial, mask: buildTo(initial.selected + 1) } : initial
  useEffect(() => {
    function read() {
      if (location.hash === '#content') return
      play(
        !stills && !location.hash && !!place.loop && !matchMedia('(prefers-reduced-motion: reduce)').matches,
      )
      run(false)
      const saved = decode(location.hash)
      set(!location.hash ? startView : stills ? asStages(saved) : saved)
    }
    read()
    window.addEventListener('hashchange', read)
    return () => window.removeEventListener('hashchange', read)
  }, [stills, place.loop])
  function change(edit: Partial<Setup>, advancing = false) {
    if (!advancing && ('mask' in edit || 'mode' in edit || 'selected' in edit || 'compare' in edit))
      run(false)
    show('')
    set((prev) => ({ ...prev, ...edit }))
  }
  const { mode, mask, selected, compare } = state
  const { right } = pair(state)
  const stage = layers[selected]
  const course = term(stage.id)
  const count = layers.filter((l) => l.bit & right).length
  const building = mode === 'Build'
  const cumulative = building && mask === buildTo(count)
  const baseOnly = building && mask === 0
  function toggleTour() {
    if (tour) {
      run(false)
      return
    }
    play(false)
    show('')
    const start = cumulative && count < layers.length ? count : 0
    set((prev) => ({
      ...prev,
      mode: 'Build',
      compare: false,
      time: start && prev.time < 100 ? prev.time : 0,
      mask: buildTo(start),
      selected: Math.max(0, start - 1),
    }))
    run(true)
    const controls = toolbar.current
    if (controls && controls.getBoundingClientRect().top + (controls.clientWidth * 9) / 16 + 65 > innerHeight)
      controls.scrollIntoView({ block: 'start' })
  }
  function build(n: number) {
    change({ mode: 'Build', mask: buildTo(n), selected: Math.max(n - 1, 0) })
  }
  function focus(i: number) {
    change({ selected: i, ...(stills ? { mask: buildTo(i + 1), mode: 'Build', free: undefined } : {}) })
  }
  async function copy(brief: boolean) {
    play(false)
    run(false)
    const root = location.origin
    const value = brief ? makeBrief(state, root) : root + place.path + encode(state)
    try {
      await navigator.clipboard.writeText(value)
      show('')
      notify(brief ? 'Agent brief copied' : 'Scene link copied')
    } catch {
      show(value)
    }
  }
  const context = layers
    .filter((l) => stage.support & l.bit)
    .map((l) => term(l.id).title)
    .join(', ')
  return (
    <div className="evolution">
      <div className="evHeading">
        <div>
          <a href={galleryPath} className="evOver">
            <Layers /> All scenes
          </a>
          <h1>{place.title}</h1>
        </div>
        <div className="evActions">
          <button
            onClick={() => {
              play(false)
              change(startView)
            }}
          >
            <RotateCcw />
            Reset
          </button>
          <button onClick={() => copy(false)}>
            <Link2 />
            Copy link
          </button>
          <button className="evPrimary" disabled={!right} onClick={() => copy(true)}>
            <Copy />
            Copy for agent
          </button>
        </div>
      </div>
      <nav className="evSwitch" aria-label="Scenes">
        {gallery.map((s) => (
          <a key={s.key} href={s.path} aria-current={place === s ? 'page' : undefined}>
            {s.title}
          </a>
        ))}
      </nav>
      <label className="evPicker">
        Scene
        <select value={place.path} onChange={(e) => location.assign(e.target.value)}>
          {gallery.map((s) => (
            <option key={s.key} value={s.path}>
              {s.title}
            </option>
          ))}
        </select>
      </label>
      {manual && (
        <label className="evManual">
          Copy the selected text
          <textarea readOnly value={manual} onFocus={(e) => e.target.select()} autoFocus />
        </label>
      )}
      <div className="evGrid">
        <div className="evMain">
          <div ref={toolbar} className="evControls">
            <div role="group" aria-label="Comparison mode">
              {modes.map((m) => (
                <button
                  key={m}
                  disabled={stills && m !== 'Build'}
                  aria-pressed={mode === m}
                  onClick={() =>
                    change({
                      mode: m,
                      compare: m === 'Build' ? compare : true,
                      split: state.split === 100 || state.split === 0 ? 50 : state.split,
                    })
                  }
                >
                  {m}
                </button>
              ))}
            </div>
            <button
              className="evAuto evPrimary"
              disabled={status === 'loading'}
              aria-label={tour ? 'Pause sequence' : 'Play sequence'}
              onClick={toggleTour}
            >
              {tour ? <Pause /> : <Play />}
              {tour ? 'Pause sequence' : 'Play sequence'}
            </button>
            <button aria-pressed={compare} onClick={() => change({ compare: !compare })}>
              <Columns2 />
              Split
            </button>
          </div>
          <div className="evViewer">
            <Viewport {...{ place, setup: state, status, setStatus, change, playing, play, tour, run }} />
          </div>
          <div className="evTimeline">
            <div>
              <b>Build sequence</b>{' '}
              <span>
                {cumulative
                  ? baseOnly
                    ? 'Base scene'
                    : selected === count - 1
                      ? count + ' / ' + layers.length + ' · ' + course.title
                      : count + ' / ' + layers.length + ' layers'
                  : building
                    ? 'Custom mix'
                    : mode}
              </span>
            </div>
            <div className="evSteps">
              <button
                aria-label="Previous stage"
                disabled={cumulative && count === 0}
                onClick={() => build(Math.max(0, (cumulative ? count : selected + 1) - 1))}
              >
                <ChevronLeft />
              </button>
              <input
                type="range"
                min="0"
                max={layers.length}
                value={cumulative ? count : selected + 1}
                aria-label="Build sequence"
                aria-valuetext={
                  cumulative
                    ? baseOnly
                      ? 'Base scene'
                      : count + ' layers through ' + term(layers[count - 1].id).title
                    : 'Resume sequence at ' + course.title
                }
                onChange={(e) => build(e.currentTarget.valueAsNumber)}
              />
              <button
                aria-label="Next stage"
                disabled={cumulative && count === layers.length}
                onClick={() => build(Math.min(layers.length, cumulative ? count + 1 : selected + 1))}
              >
                <ChevronRight />
              </button>
            </div>
            <div className="evEnds">
              <button onClick={() => build(0)}>Base</button>
              <button onClick={() => build(layers.length)}>Full scene</button>
            </div>
          </div>
        </div>
        <section className="evLayers" aria-label="Effects">
          <div className="evLayerHead">
            <h2>{building ? 'Layers' : mode === 'Isolate' ? 'Isolate a layer' : 'Remove a layer'}</h2>
            <span>
              {count} / {layers.length} on
            </span>
          </div>
          <p>
            {stills
              ? 'Choose a recorded stage.'
              : building
                ? 'Toggle a check to mix. Pick a name to inspect.'
                : mode === 'Isolate'
                  ? 'Compare one effect with its reference.'
                  : 'Start with all effects. Pick one to switch off.'}
          </p>
          <div className="evList">
            {layers.map(({ id, bit }, i) => (
              <div key={id} className={'evRow' + (selected === i ? ' picked' : '')}>
                {building && !stills ? (
                  <label>
                    <input
                      type="checkbox"
                      checked={!!(mask & bit)}
                      aria-label={'Enable ' + term(id).title}
                      onChange={() => change({ mask: mask ^ bit, selected: i })}
                    />
                    <span>
                      <Check />
                    </span>
                  </label>
                ) : (
                  <span className="evIndex">{String(i + 1).padStart(2, '0')}</span>
                )}
                <button aria-pressed={selected === i} onClick={() => focus(i)}>
                  {term(id).title}
                  {selected === i && <ChevronRight />}
                </button>
              </div>
            ))}
          </div>
        </section>
        <section className="evLesson" aria-live="polite">
          <div className="evLessonTop">
            <span className="evOver">
              {String(selected + 1).padStart(2, '0')} / {layers.length} ·{' '}
              {building
                ? mask & stage.bit
                  ? 'Enabled'
                  : 'Disabled'
                : mode === 'Isolate'
                  ? 'Isolated'
                  : 'Removed'}
            </span>
            <a href={course.path + '#playground'}>
              Open lesson <ArrowUpRight />
            </a>
          </div>
          <h2>{course.title}</h2>
          <p>{stage.watch}</p>
          <p className="evHint">{stage.method}</p>
          {building && !stills && stage.support !== 0 && (mask & stage.support) !== stage.support && (
            <small>For a clearer comparison, isolate this layer with {context}.</small>
          )}
          {mode === 'Isolate' && <small>Shared reference · {context || 'Base scene only'}</small>}
          {building && !stills && (
            <button
              className="evInline"
              onClick={() => change({ mode: 'Isolate', compare: true, split: 50 })}
            >
              Isolate {course.title}
              <ChevronRight />
            </button>
          )}
        </section>
        <section className="evBrief">
          <h2>
            <Layers />
            Take it into your game
          </h2>
          <p>
            {count
              ? 'Copy a brief for ' +
                count +
                (count === 1 ? ' active technique' : ' active techniques') +
                ' in the result, including the scene link, lessons and JSON sources.'
              : 'Enable a layer to include it in your brief.'}{' '}
            Nothing is sent to a service.
          </p>
          <details>
            <summary>Review the brief</summary>
            <pre>{right ? makeBrief(state, origin) : 'No layers selected.'}</pre>
          </details>
        </section>
      </div>
    </div>
  )
}
