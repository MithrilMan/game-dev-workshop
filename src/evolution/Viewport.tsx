import { useEffect, useRef, useState } from 'react'
import { Gauge, Pause, Play } from 'lucide-react'
import type { Location } from './scenes'
import { Divider } from '../temple/Divider'
import { sequenceFor, type Setup } from './sequence'
import type { createHarbor } from './renderer'

type Engine = ReturnType<typeof createHarbor>
export type Status = 'loading' | 'ready' | 'stills'
type Props = {
  place: Location
  setup: Setup
  status: Status
  setStatus: (state: Status) => void
  change: (edit: Partial<Setup>) => void
  playing: boolean
  play: (value: boolean) => void
}
export function Viewport({ place, setup, status, setStatus, change, playing, play }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const engine = useRef<Engine | undefined>(undefined)
  const { shots } = place
  const { left, right, labels } = sequenceFor(place).pair(setup)
  const movement = place.key === 'harbor' ? 'voyage' : 'motion'
  const { compare, split, time, shot } = setup
  const [revision, resize] = useState(0)
  const [timing, setTiming] = useState<ReturnType<Engine['measure']>>()
  const [busy, measure] = useState(false)
  const ready = status === 'ready'
  const stills = status === 'stills'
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
  }, [setStatus, play, place])
  const schedule = useRef(() => {})
  useEffect(() => {
    if (!playing) position.current = time
    move.current = () => engine.current?.draw(left, right, compare ? split : 0, position.current / 100, shot)
    schedule.current()
  }, [left, right, compare, split, time, shot, playing])
  useEffect(() => {
    if (!playing || !ready) return
    let last = performance.now(),
      frame = 0
    function step(now: number) {
      if (visible.current && !document.hidden) {
        const prev = position.current
        position.current = Math.min(100, prev + Math.min(100, now - last) / 240)
        schedule.current()
        if (Math.round(prev) !== Math.round(position.current))
          onTime.current({ time: Math.round(position.current) })
        if (position.current === 100) {
          play(false)
          return
        }
      }
      last = now
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [ready, playing, play])
  useEffect(() => setTiming(undefined), [left, right, shot, time, revision, playing])
  useEffect(() => {
    if (!busy) return
    const timer = setTimeout(() => {
      try {
        setTiming(engine.current?.measure(left, right, time / 100, shot))
        schedule.current()
      } finally {
        measure(false)
      }
    }, 40)
    return () => clearTimeout(timer)
  }, [busy, left, right, time, shot])
  const step = Math.floor(Math.log2(right + 1))
  const still = place.frame
  return (
    <>
      <div className="harborGlass">
        <canvas ref={canvas} aria-label={place.alt} />
        {!ready && (
          <>
            <img src={still(stills ? step : place.layers.length)} alt={place.alt} />
            {compare && stills && (
              <img
                src={still(0)}
                alt="Base scene without effects"
                style={{ clipPath: 'inset(0 ' + (100 - split) + '% 0 0)' }}
              />
            )}
          </>
        )}
        {compare && (
          <>
            <Divider value={split} move={(n) => change({ split: n })} labels={labels.join(' / ')} />
            {split > 20 && <span className="tagLeft">{labels[0]}</span>}
            {split < 76 && <span className="tagRight">{labels[1]}</span>}
          </>
        )}
        {!ready && (
          <span role="status" className="stillNote">
            {stills ? 'Recorded frames · WebGL 2 unavailable' : 'Preparing scene…'}
          </span>
        )}
      </div>
      {stills ? (
        <p className="evHint">
          Recorded stages use the first camera. Custom mixes open at the selected lesson. Live effects,
          movement and timing need WebGL 2.
        </p>
      ) : (
        <div className="voyage">
          <button
            disabled={!ready || busy}
            title={(playing ? 'Pause ' : 'Play ') + movement}
            aria-label={(playing ? 'Pause ' : 'Play ') + movement}
            onClick={() => {
              if (!playing && time === 100) {
                position.current = 0
                change({ time: 0 })
              }
              play(!playing)
            }}
          >
            {playing ? <Pause /> : <Play />}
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
              play(false)
              change({ time: e.currentTarget.valueAsNumber })
            }}
          />
          <span>{time}%</span>
          <select
            value={shot}
            disabled={!ready}
            aria-label="Camera"
            onChange={(e) => change({ shot: Number(e.target.value) })}
          >
            {shots.map((s, i) => (
              <option value={i} key={s}>
                {s}
              </option>
            ))}
          </select>
          <button
            className="measure"
            disabled={!ready || busy}
            aria-label="Measure render time"
            title="Measure render time"
            onClick={() => {
              play(false)
              measure(true)
            }}
          >
            <Gauge />
            <span>{busy ? 'Timing…' : 'Measure'}</span>
          </button>
        </div>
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
