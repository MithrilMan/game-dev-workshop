import { useEffect, useRef, type RefObject } from 'react'
import {
  Camera,
  Move3d,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ChevronsUp,
  ChevronsDown,
} from 'lucide-react'
import type { Location } from './scenes'
import type { View, Setup } from './sequence'

const moves = [
  ['KeyA', 'Strafe left', ArrowLeft],
  ['KeyW', 'Forward', ArrowUp],
  ['KeyS', 'Back', ArrowDown],
  ['KeyD', 'Strafe right', ArrowRight],
  ['KeyQ', 'Descend', ChevronsDown],
  ['KeyE', 'Ascend', ChevronsUp],
] as const
const keys = new Set<string>([...moves.map((m) => m[0]), 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'])
const clamp = (v: number, lo = -120, hi = 120) => Math.max(lo, Math.min(hi, v))

// No pointer lock. Keyboard controls only belong to the focused canvas.
export function CameraBar({
  place,
  setup,
  canvas,
  read,
  change,
}: {
  place: Location
  setup: Setup
  canvas: RefObject<HTMLCanvasElement | null>
  read: () => View | undefined
  change: (patch: Partial<Setup>) => void
}) {
  const { shot, free } = setup
  const active = !!free
  const current = useRef(free),
    emit = useRef(change)
  current.current = free
  emit.current = change
  function fly(forward: number, right: number, up: number, dx = 0, dy = 0) {
    if (!current.current) return
    const [x, y, z, h, v] = current.current
    const c = Math.cos(h),
      s = Math.sin(h),
      travel = forward * Math.cos(v)
    const next: View = [
      clamp(x + c * right - s * travel),
      clamp(y + up + forward * Math.sin(v), 0.22, 38),
      clamp(z - s * right - c * travel),
      Math.atan2(Math.sin(h - dx), Math.cos(h - dx)),
      clamp(v - dy, -1.5, 1.5),
    ]
    current.current = next
    emit.current({ free: next })
  }
  useEffect(() => {
    const el = canvas.current
    if (!active || !el) return
    const abort = new AbortController()
    const opts = { signal: abort.signal }
    const held = new Set<string>()
    let frame = 0,
      last = 0,
      drag: number | undefined,
      x = 0,
      y = 0
    function tick(now: number) {
      const dt = Math.max(0.001, Math.min(0.05, (now - last) / 1000))
      last = now
      const axis = (a: string, b: string) => Number(held.has(a)) - Number(held.has(b))
      fly(
        axis('KeyW', 'KeyS') * dt * 4,
        axis('KeyD', 'KeyA') * dt * 4,
        axis('KeyE', 'KeyQ') * dt * 3,
        axis('ArrowRight', 'ArrowLeft') * dt * 1.5,
        axis('ArrowDown', 'ArrowUp') * dt * 1.5,
      )
      frame = requestAnimationFrame(tick)
    }
    function stop() {
      held.clear()
      cancelAnimationFrame(frame)
      frame = 0
      drag = undefined
    }
    el.addEventListener(
      'keydown',
      (e) => {
        if (e.altKey || e.ctrlKey || e.metaKey || !keys.has(e.code)) return
        e.preventDefault()
        held.add(e.code)
        if (!frame) {
          last = performance.now() - 30
          tick(performance.now())
        }
      },
      opts,
    )
    el.addEventListener(
      'keyup',
      (e) => {
        held.delete(e.code)
        if (!held.size) stop()
      },
      opts,
    )
    el.addEventListener('blur', stop, opts)
    window.addEventListener('blur', stop, opts)
    el.addEventListener(
      'pointerdown',
      (e) => {
        if (e.button !== 0 || drag !== undefined) return
        el.focus({ preventScroll: true })
        el.setPointerCapture(e.pointerId)
        drag = e.pointerId
        x = e.clientX
        y = e.clientY
      },
      opts,
    )
    el.addEventListener(
      'pointermove',
      (e) => {
        if (drag !== e.pointerId) return
        const k = 2 / el.clientWidth
        fly(0, 0, 0, (e.clientX - x) * k, (e.clientY - y) * k)
        x = e.clientX
        y = e.clientY
      },
      opts,
    )
    el.addEventListener(
      'lostpointercapture',
      () => {
        drag = undefined
      },
      opts,
    )
    el.addEventListener(
      'wheel',
      (e) => {
        if (e.ctrlKey || e.metaKey) return
        e.preventDefault()
        fly(clamp(-e.deltaY * (e.deltaMode ? 0.1 : 0.006), -2, 2), 0, 0)
      },
      { ...opts, passive: false },
    )
    // Let keyboard users switch the named views and reveal the trace in sequence.
    if (!document.activeElement?.closest('.evTrace')) el.focus({ preventScroll: true })
    return () => {
      stop()
      abort.abort()
    }
  }, [active, canvas])
  return (
    <>
      <div className="evShots" role="group" aria-label="Camera">
        <b>
          <Camera size={17} /> Camera
        </b>
        {place.shots.map((name, i) => (
          <button
            key={name}
            aria-pressed={!free && shot === i}
            onClick={() => change({ shot: i, free: undefined })}
          >
            <img src={place.thumbnail(i)} alt="" />
            <span>{name}</span>
          </button>
        ))}
        <button
          className="evFly"
          aria-pressed={active}
          onClick={() => change({ free: active ? undefined : read() })}
        >
          <Move3d size={19} /> Free cam
        </button>
      </div>
      {active && (
        <div className="evFlight">
          <span id="flyHint">
            Drag to look · Scroll to fly · WASD to move · Q / E for height · Arrow keys to look · No
            collisions
          </span>
          <div>
            {moves.map(([key, label, Icon], i) => (
              <button
                key={key}
                aria-label={label}
                title={label}
                onClick={() =>
                  fly([0, 0.6, -0.6, 0, 0, 0][i], [-0.6, 0, 0, 0.6, 0, 0][i], [0, 0, 0, 0, -0.45, 0.45][i])
                }
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
