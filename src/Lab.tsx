import { useSettings } from './settings'
import { base } from './catalog'
import { useState, useRef, useEffect, type CSSProperties, type RefObject } from 'react'
import { ChevronsLeftRight, Expand, Maximize, Minimize, Pause, Play, RotateCcw, Move } from 'lucide-react'
import { demos, type Parameter } from './demos'
import { drawField, drawMap, drawSparks, type Point } from './simulation'
import { renderFilter } from './filters'

function Photo({ name, opacity = 1 }: { name: string; opacity?: number }) {
  return (
    <img
      alt=""
      draggable="false"
      width={2200}
      height={1100}
      style={{ opacity }}
      src={base + '/art/' + name + '-1000.webp'}
      srcSet={base + '/art/' + name + '-1000.webp 1000w, ' + base + '/art/' + name + '-2200.webp 2200w'}
      sizes="(max-width: 720px) 680px, (max-width: 1360px) 80vw, 1100px"
    />
  )
}
function Control({
  param: [label, min, max, , unit = '', choices],
  value,
  onChange,
}: {
  param: Parameter
  value: number
  onChange: (v: number) => void
}) {
  const readout = choices?.[value] ?? value + unit
  return (
    <label className="control">
      {label}
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        aria-label={label}
        aria-valuetext={readout}
        style={{ '--level': (100 * (value - min)) / (max - min) + '%' } as CSSProperties}
        onChange={(e) => onChange(+e.target.value)}
      />
      <output>{readout}</output>
    </label>
  )
}
export function Lab({ id }: { id: number }) {
  const { params, compare, hint, method } = demos[id]
  const origin: Point = id === 83 ? [426, 86] : [214, 155]
  const {
    values: all,
    update: adjust,
    share,
    reset,
  } = useSettings('lab', [
    ...params.map(([, min, max, v]) => [min, max, v] as const),
    [0, 100, 43],
    [4, 596, origin[0]],
    [4, 296, origin[1]],
  ])
  const values = all.slice(0, params.length),
    split = all[params.length]
  const move = (v: number) => adjust(params.length, v)
  const point: Point = [all[params.length + 1], all[params.length + 2]]
  const setPoint = ([x, y]: Point) => {
    adjust(params.length + 1, Math.round(x))
    adjust(params.length + 2, Math.round(y))
  }
  const explored = useRef(new Set<number>())
  const [paused, pause] = useState(true)
  const [expanded, expand] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const restoreFocus = useRef(false)
  const launcher = useRef<HTMLButtonElement>(null)
  const animated = [172, 173, 174].includes(id)
  const wide = expanded ? 'Collapse lab' : 'Expand lab'
  useEffect(() => {
    if (animated) pause(matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [animated])
  useEffect(() => {
    if (expanded) dialog.current?.showModal()
    else if (restoreFocus.current) {
      launcher.current?.focus()
      restoreFocus.current = false
    }
  }, [expanded])
  const content = (
    <>
      <div className={'stage' + (compare ? ' compare' : '')}>
        {compare ? (
          <Comparison {...{ id, values, split, move, compare }} />
        ) : (
          <Scene {...{ id, values, paused, point, setPoint, explored }} />
        )}
        <button
          className="overlay maximize"
          ref={expanded ? undefined : launcher}
          aria-label={wide}
          title={wide}
          onClick={() => {
            if (expanded) dialog.current?.close()
            else {
              restoreFocus.current = true
              expand(true)
            }
          }}
        >
          {expanded ? <Minimize /> : <Maximize />}
        </button>
        {animated && (
          <button
            className="overlay pause"
            aria-label={paused ? 'Play' : 'Pause'}
            onClick={() => pause(!paused)}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        )}
      </div>
      <div className="controls">
        {params.map((param, i) => (
          <Control key={param[0]} {...{ param }} value={values[i]} onChange={(value) => adjust(i, value)} />
        ))}
        <button
          className="icon reset"
          title="Reset parameters"
          aria-label="Reset parameters"
          onClick={() => {
            reset()
            explored.current.clear()
          }}
        >
          <RotateCcw />
        </button>
      </div>
    </>
  )
  return (
    <>
      <figure data-setting={share} className="lab" aria-label={hint}>
        {!expanded && content}
      </figure>
      {expanded && (
        <dialog className="lab large" ref={dialog} onClose={() => expand(false)} aria-label={hint}>
          {content}
        </dialog>
      )}
      <details className="caption">
        <summary>
          {compare ? <ChevronsLeftRight /> : animated ? <Expand /> : <Move />}
          {compare ? 'Drag to compare' : animated ? 'CPU simulation' : 'Use pointer or arrow keys'}{' '}
          <span>About this demo</span>
        </summary>
        <p>
          {hint} {method}
        </p>
      </details>
    </>
  )
}
function Comparison({
  id,
  values: [a, b],
  split,
  move,
  compare,
}: {
  id: number
  values: number[]
  split: number
  move: (n: number) => void
  compare: string[]
}) {
  const left = useRef<HTMLCanvasElement>(null),
    right = useRef<HTMLCanvasElement>(null)
  const photo = id === 112 || id === 219
  useEffect(() => {
    if (photo) return
    let cancelled = false
    const img = new Image()
    img.onload = () => {
      if (!cancelled && right.current) renderFilter(img, right.current, left.current, id, a)
    }
    img.src = base + '/art/far-1000.webp'
    return () => {
      cancelled = true
    }
  }, [id, photo, a])
  return (
    <>
      {id === 60 ? (
        <canvas ref={left} width={1000} height={500} />
      ) : (
        <Photo name={id === 112 ? 'base' : id === 219 ? 'near' : 'far'} />
      )}
      <div
        className="effect"
        style={{
          clipPath: 'inset(0 0 0 ' + split + '%)',
          opacity: id === 112 ? a / 100 : id === 219 ? b / 100 : 1,
        }}
      >
        {id === 112 ? (
          <>
            <Photo name="near" />
            <Photo name="far" opacity={(b - 36) / 114} />
          </>
        ) : id === 219 ? (
          <Photo name={['front', 'focus', 'back'][a]} />
        ) : (
          <canvas ref={right} width={1000} height={500} />
        )}
      </div>
      {compare.map((s, i) => (
        <span key={s} className={'tag ' + (i ? 'after' : 'before')} hidden={i ? split > 79 : split < 21}>
          {s}
        </span>
      ))}
      <div className="divider" style={{ left: split + '%' }}>
        <span>
          <ChevronPair />
        </span>
      </div>
      <input
        aria-label="Compare images"
        className="scrubber"
        type="range"
        min="0"
        max="100"
        value={split}
        aria-valuetext={split + '% ' + compare[0]}
        onChange={(e) => move(+e.target.value)}
      />
    </>
  )
}
function ChevronPair() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m8 8-4 4 4 4m8-8 4 4-4 4" />
    </svg>
  )
}

type SceneProps = {
  id: number
  values: number[]
  paused: boolean
  point: Point
  setPoint: (point: Point) => void
  explored: RefObject<Set<number>>
}
function useAnimation(
  ref: RefObject<HTMLCanvasElement | null>,
  enabled: boolean,
  values: number[],
  id: number,
) {
  const time = useRef(3)
  useEffect(() => {
    if (id < 172 || id > 174) return
    const canvas = ref.current!,
      ctx = canvas.getContext('2d')!
    let frame = 0,
      previous = 0
    function tick(now: number) {
      if (previous) time.current += Math.min(0.06, (now - previous) / 1000)
      previous = now
      drawSparks(
        ctx,
        time.current,
        values[0],
        id === 174 ? 2.3 : values[1] / 1000,
        id === 174 ? values[1] / 100 : 0.42,
      )
      if (enabled) frame = requestAnimationFrame(tick)
    }
    tick(0)
    return () => cancelAnimationFrame(frame)
  }, [enabled, values, ref, id])
}
function Scene({ id, values, paused, point, setPoint, explored }: SceneProps) {
  const field = id === 83,
    map = id >= 197
  const ref = useRef<HTMLCanvasElement>(null)
  const [status, update] = useState('')
  const [patrol, observe] = useState('')
  useAnimation(ref, !paused, values, id)
  useEffect(() => {
    const ctx = ref.current!.getContext('2d')!
    if (field) update(drawField(ctx, point, values))
    if (map) {
      const result = drawMap(ctx, point, values, explored.current)
      update(result.summary)
      observe(result.patrol)
    }
  }, [field, map, point, values, explored])
  function place(x: number, y: number) {
    setPoint([Math.max(4, Math.min(x, 596)), Math.max(4, Math.min(y, 296))])
  }
  function pointer(e: React.PointerEvent<HTMLCanvasElement>) {
    const box = e.currentTarget.getBoundingClientRect()
    place(((e.clientX - box.left) * 600) / box.width, ((e.clientY - box.top) * 300) / box.height)
  }
  return (
    <>
      <canvas
        width={1200}
        height={600}
        ref={ref}
        className={map || field ? 'movable' : ''}
        aria-label={
          field
            ? 'Distance probe, use arrow keys'
            : map
              ? 'Map, move the scout with arrow keys'
              : 'Stream of sparks'
        }
        tabIndex={field || map ? 0 : undefined}
        onKeyDown={(e) => {
          const dir: Record<string, Point> = {
            ArrowLeft: [-1, 0],
            ArrowRight: [1, 0],
            ArrowDown: [0, 1],
            ArrowUp: [0, -1],
          }
          if (dir[e.key]) {
            e.preventDefault()
            const [x, y] = dir[e.key]
            place(point[0] + x * 8, point[1] + y * 8)
          }
        }}
        onPointerDown={(e) => {
          if (field || map) {
            e.currentTarget.setPointerCapture(e.pointerId)
            pointer(e)
          }
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) pointer(e)
        }}
      />
      {map && (
        <span className="tag before" role="status" style={{ top: 'auto', bottom: 10 }}>
          {patrol}
        </span>
      )}
      <span className="tag before" role="status">
        {status ||
          (id === 172 || id === 173
            ? '≈ ' + Math.round((values[0] * values[1]) / 1000) + ' live sparks'
            : '2D simulation · CPU')}
      </span>
    </>
  )
}
