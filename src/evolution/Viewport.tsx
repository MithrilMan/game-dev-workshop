import { useEffect, useRef, useState } from 'react'
import { CameraBar } from './CameraBar'
import { term } from '../catalog'
import { Gauge, Pause, Play } from 'lucide-react'
import type { Location } from './scenes'
import { Divider } from '../temple/Divider'
import { sequenceFor, type Setup } from './sequence'
import type { createScene } from './load'
import { pavement, turnFor, type Turn } from './reflection'
import { ReflectionGuide, TraceMarker } from './ReflectionGuide'

type Engine = Awaited<ReturnType<typeof createScene>>
export type Status = 'loading' | 'ready' | 'stills'
type Props = {
  place: Location
  setup: Setup
  status: Status
  setStatus: (state: Status) => void
  tour: boolean
  run: (value: boolean) => void
  change: (edit: Partial<Setup>, advancing?: boolean) => void
  playing: boolean
  play: (value: boolean) => void
}
export function Viewport({ place, setup, status, setStatus, change, playing, play, tour, run }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const engine = useRef<Engine | undefined>(undefined)
  const { free } = setup
  const sweep = useRef<HTMLDivElement>(null)
  const wipe = useRef(0)
  const stillBefore = useRef<HTMLImageElement>(null)
  const step = Math.floor(Math.log2(setup.mask + 1))
  const { left, right, labels } = sequenceFor(place).pair(setup)
  const movement = place.key === 'harbor' ? 'voyage' : 'motion'
  const { compare, split, time, shot } = setup
  const [revision, resize] = useState(0)
  const [timing, setTiming] = useState<ReturnType<Engine['measure']>>()
  const [busy, measure] = useState(false)
  const loading = status === 'loading'
  const ready = status === 'ready'
  const stills = status === 'stills'
  const guiding = place.layers[setup.selected].id === 96 && !tour
  const turn = guiding && !playing ? turnFor(setup) : undefined
  const [revealed, reveal] = useState(false)
  const [probe, sample] = useState<{ turn: Turn; point?: Turn['recorded'] }>()
  const hidden = compare && split === 100
  const point = stills ? turn?.recorded : turn && probe?.turn === turn && !hidden ? probe.point : undefined
  const onTime = useRef(change)
  onTime.current = change
  const move = useRef<(() => void) | undefined>(undefined)
  const position = useRef(time)
  const visible = useRef(true)
  useEffect(() => {
    const el = canvas.current!
    let active = true
    const fail = () => {
      if (!active) return
      active = false
      engine.current?.dispose()
      engine.current = undefined
      play(false)
      run(false)
      setStatus('stills')
    }
    function redraw() {
      if (!engine.current) return
      try {
        move.current?.()
      } catch {
        fail()
      }
    }
    el.addEventListener('webglcontextlost', fail)
    import('./load')
      .then(async ({ createScene }) => {
        if (!active) return
        const engineInstance = await createScene(el, place.key)
        if (!active) {
          engineInstance.dispose()
          return
        }
        engine.current = engineInstance
        redraw()
        if (active) setStatus('ready')
      })
      .catch(fail)
    const observer = new ResizeObserver(() => {
      resize((v) => v + 1)
      redraw()
    })
    observer.observe(el)
    const inView = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting
    })
    inView.observe(el)
    let frame = 0
    schedule.current = () => {
      if (!active || frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        redraw()
      })
    }
    return () => {
      active = false
      el.removeEventListener('webglcontextlost', fail)
      observer.disconnect()
      inView.disconnect()
      cancelAnimationFrame(frame)
      engine.current?.dispose()
      engine.current = undefined
    }
  }, [setStatus, play, place, run])
  const schedule = useRef(() => {})
  useEffect(() => {
    if (!playing && !tour) position.current = time
    move.current = () => {
      const splitAt = tour ? wipe.current : compare ? split : 0
      engine.current?.draw(
        tour && step > 0 ? sequenceFor(place).buildTo(step - 1) : left,
        right,
        splitAt,
        position.current / 100,
        shot,
        free,
      )
      if (sweep.current) {
        sweep.current.style.left = splitAt + '%'
        sweep.current.hidden = splitAt <= 0 || splitAt >= 100
      }
      if (stillBefore.current) stillBefore.current.style.clipPath = 'inset(0 ' + (100 - splitAt) + '% 0 0)'
    }
    schedule.current()
  }, [left, right, compare, split, time, shot, playing, free, tour, step, place])
  // The draw callback above runs first. Sample once per pose or resolution,
  // never during playback, free flight or a swipe of the divider.
  useEffect(() => {
    if (!turn) reveal(false)
    if (!turn || !ready || !revealed || hidden) return
    const frame = requestAnimationFrame(() => {
      const current = engine.current
      if (current && 'probe' in current) sample({ turn, point: current.probe(pavement) })
    })
    return () => cancelAnimationFrame(frame)
  }, [turn, ready, revealed, hidden, revision])
  const latest = useRef(setup)
  latest.current = setup
  // One clock for the actors, the camera and both sides of each reveal.
  useEffect(() => {
    if ((!playing && !tour) || (!ready && !stills)) return
    const { buildTo } = sequenceFor(place)
    const n = place.layers.length,
      period = 3200
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const start = latest.current
    let index = Math.floor(Math.log2(start.mask + 1))
    let last = performance.now(),
      frame = 0,
      elapsed = -650
    if (tour) position.current = start.time
    const speed = place.loop
      ? 120
      : tour
        ? Math.max(150, ((n - index) * period + 650) / Math.max(1, 100 - start.time))
        : 240
    function stepFrame(now: number) {
      if (visible.current && !document.hidden) {
        const dt = Math.max(0, Math.min(100, now - last))
        if (tour) {
          elapsed += dt
          if (elapsed >= 0) {
            if (index === n) {
              run(false)
              if (place.loop && ready && !reduce) play(true)
              return
            }
            index++
            onTime.current({ mask: buildTo(index), selected: index - 1 }, true)
            elapsed -= period
          }
          const p = Math.min(1, Math.max(0, (elapsed + period) / 1550))
          wipe.current = reduce ? 0 : 100 * (1 - p * p * (3 - 2 * p))
        }
        if (ready) {
          const prev = position.current
          const next = prev + dt / speed
          position.current = place.loop ? next % 100 : Math.min(100, next)
          if (Math.round(prev) !== Math.round(position.current))
            onTime.current({ time: Math.round(position.current) })
          if (!tour && position.current === 100) play(false)
        }
        if (stills) move.current?.()
        else schedule.current()
      }
      last = now
      frame = requestAnimationFrame(stepFrame)
    }
    frame = requestAnimationFrame(stepFrame)
    return () => {
      wipe.current = 0
      cancelAnimationFrame(frame)
    }
  }, [ready, playing, tour, stills, place, play, run])
  useEffect(() => setTiming(undefined), [left, right, shot, time, revision, playing, free, tour])
  useEffect(() => {
    if (!busy) return
    const timer = setTimeout(() => {
      try {
        setTiming(engine.current?.measure(left, right, time / 100, shot, free))
        schedule.current()
      } finally {
        measure(false)
      }
    }, 40)
    return () => clearTimeout(timer)
  }, [busy, left, right, time, shot, free])

  const still = place.frame
  return (
    <>
      <div className="harborGlass">
        <canvas
          ref={canvas}
          aria-hidden={!ready}
          tabIndex={ready && free ? 0 : undefined}
          aria-describedby={free ? 'flyHint' : undefined}
          aria-label={place.alt}
        />
        {loading && (
          <div className="evLoading" role="status">
            Loading scene…
          </div>
        )}
        {stills && (
          <>
            <img src={turn?.still ?? still(step)} alt={turn?.description ?? place.alt} />
            {compare && (
              <img
                src={turn?.without ?? still(0)}
                alt={turn ? 'Wet road with reflections disabled' : 'Base scene without effects'}
                style={{ clipPath: 'inset(0 ' + (100 - split) + '% 0 0)' }}
              />
            )}
          </>
        )}
        {revealed && point && <TraceMarker point={point} />}
        {tour && step > 0 && (
          <>
            {stills && (
              <img ref={stillBefore} src={still(step - 1)} alt="" style={{ clipPath: 'inset(0 100% 0 0)' }} />
            )}
            <div ref={sweep} className="evSweep" hidden />
            <span className="evReveal">+ {term(place.layers[step - 1].id).title}</span>
          </>
        )}
        {!loading && compare && (
          <>
            <Divider value={split} move={(n) => change({ split: n })} labels={labels.join(' / ')} />
            {split > 20 && <span className="tagLeft">{labels[0]}</span>}
            {split < 76 && <span className="tagRight">{labels[1]}</span>}
          </>
        )}
        {stills && (
          <span role="status" className="stillNote">
            {turn ? 'Recorded · ' + turn.label : 'Recorded frames · WebGL 2 unavailable'}
          </span>
        )}
      </div>
      {guiding && !loading && (
        <ReflectionGuide
          turn={turn}
          point={point}
          split={compare ? split : 0}
          recorded={stills}
          revealed={revealed}
          reveal={reveal}
          choose={(view) => {
            play(false)
            change(view.setup)
          }}
        />
      )}
      {stills ? (
        <p className="evHint">
          {turn
            ? 'Recorded camera pair. '
            : 'Recorded stages use the first camera. Custom mixes open at the selected lesson. '}
          Live effects, movement and timing need WebGL 2.
        </p>
      ) : (
        <>
          <div className="voyage">
            <button
              disabled={!ready || busy}
              title={(playing || tour ? 'Pause ' : 'Play ') + movement}
              aria-label={(playing || tour ? 'Pause ' : 'Play ') + movement}
              onClick={() => {
                if (tour) {
                  run(false)
                  return
                }
                if (!playing && time === 100) {
                  position.current = 0
                  change({ time: 0 })
                }
                play(!playing)
              }}
            >
              {playing || tour ? <Pause /> : <Play />}
            </button>
            <input
              type="range"
              min={0}
              max={100}
              value={time}
              aria-label={place.key === 'harbor' ? 'Voyage position' : 'Scene time'}
              aria-valuetext={time + '%'}
              disabled={!ready}
              onChange={(e) => {
                run(false)
                play(false)
                change({ time: e.currentTarget.valueAsNumber })
              }}
            />
            <span>{time}%</span>

            <button
              className="measure"
              disabled={!ready || busy}
              aria-label="Measure render time"
              title="Measure render time"
              onClick={() => {
                run(false)
                play(false)
                measure(true)
              }}
            >
              <Gauge />
              <span>{busy ? 'Timing…' : 'Measure'}</span>
            </button>
          </div>
          {ready && (
            <CameraBar {...{ place, setup, canvas, change }} read={() => engine.current?.currentView()} />
          )}
        </>
      )}
      {ready && (busy || timing) && (
        <div className="evTiming" role="status">
          {busy
            ? 'Sampling both renders…'
            : timing && (
                <>
                  <b>
                    {labels[0]} {timing.left} ms · {labels[1]} {timing.right} ms
                  </b>
                  <small>
                    Median of three single views at {timing.size} on this device. Includes CPU work and
                    waiting for a GPU pixel readback. Excludes the divider. Small differences can be noise.
                  </small>
                </>
              )}
        </div>
      )}
    </>
  )
}
