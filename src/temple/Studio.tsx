import { Divider } from './Divider'
import { settingsHash } from '../settings'
import { useState, useRef, useEffect } from 'react'
import {
  ArrowUpRight,
  Box,
  Link2,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Pause,
  Play,
  Move3d,
  Maximize2,
  Minimize2,
} from 'lucide-react'
import { base, studioPath, term } from '../catalog'
import { useEngine } from './useEngine'
import {
  keys,
  experiment,
  findExperiment,
  initial,
  views,
  clamp,
  limits,
  parse,
  fragment,
  type Setup,
  type Key,
} from './experiments'

export function StudioLink({ id }: { id?: number }) {
  const key = id && findExperiment(id)
  if (id && !key) return null
  return (
    <a className="studioLink" href={studioPath + (key ? '#' + key : '')}>
      <Box />
      <span>
        <strong>3D studio</strong>{' '}
        {key ? experiment(key).question : 'Explore The Sunken Temple and browse every technique'}
      </span>
      <ArrowUpRight />
    </a>
  )
}

function format(key: Key, i: number, n: number) {
  if (key === 'resolution' && i === 1) return n ? 'On' : 'Off'
  if (key === 'shadow' && i === 1) return 2 ** n + ' × ' + 2 ** n
  return n + experiment(key).axes[i][5]
}
function describe({ key, view }: Setup) {
  switch (view) {
    case 'Scene':
      return key === 'depth' ? 'Perspective depth' : experiment(key).title
    case 'Compare':
      return key === 'metal'
        ? 'Original / Adjusted'
        : key === 'resolution'
          ? 'Full / Scaled'
          : key === 'cel'
            ? 'Lit / Cel'
            : key === 'exposure'
              ? 'Clipped / Mapped'
              : key === 'depth'
                ? 'Linear / Perspective'
                : 'Off / On'
    case 'Isolate':
      return experiment(key).signal
    case 'Depth':
      return 'Linear · 0–24 m'
    case 'Normals':
      return 'View-space normals'
    case 'Wireframe':
      return 'Mesh topology'
  }
}
export function Studio({ notify, embedded }: { notify: (s: string) => void; embedded?: Key }) {
  const [setup, set] = useState(() => initial(embedded ?? 'focus'))
  const [playing, play] = useState(false)
  const [large, expand] = useState(false)
  const { key, knobs, view, split } = setup
  const info = experiment(key)
  const { canvas, engine, stats, failed } = useEngine(setup, playing)
  const pointer = useRef<{ x: number; y: number; pose: number[]; drag: boolean } | null>(null)
  const [link, setLink] = useState('')
  const expandButton = useRef<HTMLButtonElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  useEffect(() => {
    function sync() {
      if (embedded) {
        const hash = new URLSearchParams(location.hash.slice(1)).get('temple')
        if (hash?.startsWith('#' + embedded + '?')) set(parse(hash))
      } else set(parse(location.hash))
      setLink('')
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') expand(false)
    }
    sync()
    play(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    window.addEventListener('hashchange', sync)
    window.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('keydown', escape)
    }
  }, [embedded])
  useEffect(() => {
    if (!large) return
    const before = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    viewport.current?.focus()
    return () => {
      document.body.style.overflow = before
      expandButton.current?.focus()
    }
  }, [large])
  function change(part: Partial<Setup>) {
    set((prev) => ({ ...prev, ...part }))
    setLink('')
  }
  function adjust(i: number, n: number) {
    const next = knobs.slice()
    next[i] = n
    change({ knobs: next })
  }
  function move(x: number, y: number, zoom = 0, aim = 0, pose = setup.camera) {
    const camera = [x, y, zoom, aim].map((delta, i) => clamp(pose[i] + delta, limits[i][0], limits[i][1]))
    change({ camera })
  }
  function choose(k: Key) {
    if (k === key) return
    location.hash = k
    set(initial(k))
  }
  async function share() {
    const target =
      location.origin +
      (embedded && location.pathname !== studioPath
        ? location.pathname + settingsHash()
        : studioPath + fragment(setup))
    if (!embedded || location.pathname !== studioPath) history.replaceState(null, '', target)
    try {
      await navigator.clipboard.writeText(target)
      notify('Camera and settings copied')
    } catch {
      setLink(target)
    }
  }
  const debug = views.indexOf(view) >= 3
  return (
    <div
      className={embedded ? 'studio inlineStudio' : 'studio'}
      data-setting={embedded ? 'temple=' + encodeURIComponent(fragment(setup)) : undefined}
    >
      <div className="studioTitle">
        {embedded ? (
          <a className="openTemple" href={studioPath + fragment(setup)}>
            <Box />
            Open in studio
            <ArrowUpRight />
          </a>
        ) : (
          <div>
            <div className="eyebrow">
              <Box /> Real-time 3D studio
            </div>
            <h1>The Sunken Temple</h1>
          </div>
        )}
        <div className="toolrow">
          <button
            onClick={() => {
              set(initial(key))
              setLink('')
              if (!embedded) history.replaceState(null, '', '#' + key)
            }}
          >
            <RotateCcw /> Reset
          </button>
          <button onClick={share}>
            <Link2 /> Share setup
          </button>
        </div>
      </div>
      {link && (
        <input
          className="setupUrl"
          aria-label="Link to settings"
          readOnly
          value={link}
          onFocus={(e) => e.target.select()}
        />
      )}
      {!embedded && (
        <div className="experiments" role="group" aria-label="Experiments">
          <button
            aria-label="Previous experiment"
            onClick={() => choose(keys[(keys.indexOf(key) + keys.length - 1) % keys.length])}
          >
            <ChevronLeft />
          </button>
          <select aria-label="Choose experiment" value={key} onChange={(e) => choose(e.target.value as Key)}>
            {Array.from(new Set(keys.map((k) => experiment(k).group))).map((group) => (
              <optgroup key={group} label={group}>
                {keys
                  .filter((k) => experiment(k).group === group)
                  .map((k) => (
                    <option key={k} value={k}>
                      {experiment(k).title}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
          <button
            aria-label="Next experiment"
            onClick={() => choose(keys[(keys.indexOf(key) + 1) % keys.length])}
          >
            <ChevronRight />
          </button>
          <span>
            {keys.indexOf(key) + 1} / {keys.length}
          </span>
          <div className="quickPick">
            {(['focus', 'occlusion', 'sight', 'distance', 'sparks'] as Key[]).map((k) => (
              <button key={k} aria-pressed={key === k} onClick={() => choose(k)}>
                {experiment(k).title}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="rig">
        <div
          className={'monitor' + (large ? ' expanded' : '')}
          tabIndex={-1}
          ref={viewport}
          onKeyDown={(e) => {
            if (!large || e.key !== 'Tab') return
            const focus = viewport.current!.querySelectorAll<HTMLElement>(
              'button:not([disabled]),canvas,input',
            )
            if (
              e.target === viewport.current ||
              (!e.shiftKey && e.target === focus[focus.length - 1]) ||
              (e.shiftKey && e.target === focus[0])
            ) {
              e.preventDefault()
              focus[e.shiftKey ? focus.length - 1 : 0].focus()
            }
          }}
        >
          <div className="displays" role="group" aria-label="Render view">
            {views.map((v) => (
              <button key={v} disabled={failed} aria-pressed={view === v} onClick={() => change({ view: v })}>
                {v}
              </button>
            ))}
            <button
              ref={expandButton}
              aria-label={large ? 'Exit expanded view' : 'Expand view'}
              onClick={() => expand(!large)}
            >
              {large ? <Minimize2 /> : <Maximize2 />}
            </button>
          </div>
          <div className="stage">
            <canvas
              tabIndex={failed ? -1 : 0}
              ref={canvas}
              aria-label="Temple viewport. Arrow keys orbit, plus and minus zoom. W and S raise and lower the target."
              aria-describedby="hint"
              onPointerDown={(e) => {
                if (!e.isPrimary || e.button !== 0) return
                e.currentTarget.setPointerCapture(e.pointerId)
                pointer.current = { x: e.clientX, y: e.clientY, pose: setup.camera, drag: false }
              }}
              onPointerMove={(e) => {
                const start = pointer.current
                if (!start || !e.isPrimary) return
                const dx = e.clientX - start.x,
                  dy = e.clientY - start.y
                if (Math.hypot(dx, dy) > 4) start.drag = true
                if (start.drag)
                  move(
                    (-dx * 130) / e.currentTarget.clientWidth,
                    (dy * 64) / e.currentTarget.clientHeight,
                    0,
                    0,
                    start.pose,
                  )
              }}
              onPointerCancel={() => {
                pointer.current = null
              }}
              onPointerUp={(e) => {
                if (!e.isPrimary) return
                if (pointer.current && !pointer.current.drag && key === 'focus' && !debug) {
                  const r = e.currentTarget.getBoundingClientRect()
                  const z = engine.current?.pick(
                    (e.clientX - r.left) / r.width,
                    (e.clientY - r.top) / r.height,
                  )
                  if (z) adjust(0, clamp(Math.round(z * 10) / 10, 1, 32))
                }
                pointer.current = null
              }}
              onKeyDown={(e) => {
                const deltas: Record<string, [number, number, number?, number?]> = {
                  ArrowLeft: [-4, 0],
                  ArrowRight: [4, 0],
                  ArrowUp: [0, 3],
                  ArrowDown: [0, -3],
                  '+': [0, 0, -0.4],
                  '=': [0, 0, -0.4],
                  '-': [0, 0, 0.4],
                  w: [0, 0, 0, 0.15],
                  s: [0, 0, 0, -0.15],
                }
                if (deltas[e.key]) {
                  e.preventDefault()
                  move(...deltas[e.key])
                }
              }}
            />
            {!failed && stats && (
              <>
                <span className="monitorLabel">
                  {describe(setup)}
                  {key === 'resolution'
                    ? ' · ' + Math.round(stats.w * knobs[0]) + ' × ' + Math.round(stats.h * knobs[0])
                    : ''}
                </span>
                {view === 'Compare' && (
                  <Divider value={split} move={(n) => change({ split: n })} labels={describe(setup)} />
                )}
                <div className="zoom">
                  <button aria-label="Zoom out" onClick={() => move(0, 0, 0.6)}>
                    <Minus />
                  </button>
                  <button aria-label="Zoom in" onClick={() => move(0, 0, -0.6)}>
                    <Plus />
                  </button>
                </div>
                {key === 'sparks' && (
                  <button className="timeline" onClick={() => play(!playing)}>
                    {playing ? <Pause /> : <Play />}
                    {playing ? 'Pause' : 'Play'}
                  </button>
                )}
              </>
            )}
            {(!stats || failed) && (
              <div
                className="poster"
                role="status"
                style={{ backgroundImage: 'url(' + base + '/art/far-1000.webp)' }}
              >
                <span>
                  {failed
                    ? 'Still preview · Live rendering unavailable. Check WebGL 2 and reload, or use the linked lesson below.'
                    : 'Loading temple geometry…'}
                </span>
              </div>
            )}
          </div>
          <div className="telemetry">
            <span>
              <Move3d />{' '}
              {view === 'Compare' ? 'Drag the line to compare · Drag elsewhere to orbit' : 'Drag to orbit'}{' '}
              {key === 'focus' && !debug ? '· Tap to focus' : ''}
            </span>
            {stats && !failed && (
              <code>
                {key === 'sparks'
                  ? stats.live + ' sparks'
                  : stats.triangles.toLocaleString('en-US') + ' triangles'}{' '}
                · {stats.w} × {stats.h} · {stats.hdr ? 'HDR' : 'LDR'}
              </code>
            )}
          </div>
        </div>
        <div className="settingsPanel">
          <div className="eyebrow">
            {info.group} / {info.title}
          </div>
          <h2>{info.question}</h2>
          {debug && (
            <button className="returnToScene" onClick={() => change({ view: 'Scene' })}>
              Return to the effect →
            </button>
          )}
          <fieldset disabled={failed || debug}>
            {info.axes.map(([label, min, max, step], i) => (
              <label key={label}>
                <span>
                  {label} <strong>{format(key, i, knobs[i])}</strong>
                </span>
                <input
                  type="range"
                  aria-label={label}
                  aria-valuetext={format(key, i, knobs[i])}
                  min={min}
                  max={max}
                  step={step}
                  value={knobs[i]}
                  onChange={(e) => adjust(i, e.target.valueAsNumber)}
                />
              </label>
            ))}
          </fieldset>
          <p id="hint">{info.tryIt}</p>
        </div>
      </div>
      {embedded ? (
        <details className="behind">
          <summary>How this pass works</summary>
          <p>{info.method}</p>
          <p>
            Drag to orbit or use the arrow keys. Press + / − to zoom and W / S to change height. In Compare,
            drag the white line or use the arrow keys on its handle.
          </p>
        </details>
      ) : (
        <>
          <div className="studioNotes">
            <div>
              <h2>Inside the pass</h2>
              <p>{info.method}</p>
              <p className="lessonLinks">
                {info.terms.map((id) => (
                  <a href={term(id).path} key={id}>
                    {term(id).title} <ArrowUpRight />
                  </a>
                ))}
              </p>
            </div>
            <div>
              <h2>Inspect the scene</h2>
              <p>
                Compare splits one camera between two renders. Isolate reveals the signal behind the effect.
                Depth maps distance to brightness. Normals reconstruct surface direction from nearby depths.
                Wireframe hides occluded edges with a depth prepass.
              </p>
              <p>
                Focus the viewport and use the arrow keys to orbit, + / − to zoom and W / S to change height.
                Escape closes the expanded view.
              </p>
            </div>
          </div>
          <div className="moreLabs">
            <h2>{keys.length} temple experiments</h2>
            {keys.map((k, i) => (
              <a
                key={k}
                href={'#' + k}
                onClick={() => {
                  choose(k)
                  window.scrollTo(0, 0)
                }}
                aria-current={key === k ? 'true' : undefined}
              >
                <small>{String(i + 1).padStart(2, '0')}</small>
                <div>
                  <strong>{experiment(k).title}</strong>
                  <p>{experiment(k).question}</p>
                </div>
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
