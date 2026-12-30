import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Square, Minus, Plus, RotateCcw, Expand, Shrink, Box } from 'lucide-react'
import { scenes } from '../worlds/lessons'
import { surfaces } from '../surfaces'
import { useSettings } from '../settings'
import { compactStudy } from './studies'
import { recordedStudies } from './recorded'
import { base } from '../catalog'
import { clamp } from '../temple/experiments'

type View = {
  draw: (a: number, b: number, x: number, y: number, zoom: number) => string | void
  dispose: () => void
}
async function create(el: HTMLCanvasElement, id: number): Promise<View> {
  if (id === 237) return (await import('./aces/view')).makeView(el)
  if (scenes[id]) return (await import('../worlds/stage')).workshop(el, id)
  if (surfaces[id]) return (await import('../studio')).studio(el, id)
  return (await import('./runtime')).makeView(el, id)
}
export function Bench({ id }: { id: number }) {
  const { observation, controls: axes, method, linkKey, cycle } = compactStudy(id)!
  const [playing, play] = useState(false)
  const custom = linkKey === 'model'
  // A retired ACES control used the full 0–100 range. Old links still restore exposure and camera.
  const model = axes.map(([, min, max, start], i) => [min, id === 237 && i === 1 ? 100 : max, start] as const)
  const orbitRanges: [number, number, number][] = [
    [-52, 52, 0],
    [-45, 45, 0],
    [75, 205, 100],
  ]
  const { values, update, share, reset } = useSettings(
    linkKey,
    model,
    custom ? { key: 'orbit', ranges: orbitRanges } : undefined,
  )
  useEffect(() => {
    if (id === 237 && values[1] > axes[1][2]) update(1, axes[1][3])
  }, [id, values, axes])
  const camera = useSettings('orbit', orbitRanges, custom ? { key: linkKey, ranges: model } : undefined)
  const [x, y, zoom] = camera.values
  const [result, setResult] = useState('')
  const [status, setStatus] = useState<'ready' | 'loading' | 'unavailable'>('loading')
  const still = status === 'unavailable' ? recordedStudies[id] : undefined
  useEffect(() => {
    if (!playing || !cycle || status !== 'ready') return
    const { axis: index, milliseconds, once } = cycle
    const [, first, last] = axes[index]
    const span = last - first
    let tick = once ? first : values[index]
    let phase = tick - first
    let previous: number | undefined
    if (once) update(index, first)
    const stop = () => play(false)
    const resetClock = () => {
      previous = undefined
    }
    // A slider can have many more steps than the display can show in one replay.
    function advance(now: number) {
      if (previous !== undefined && !document.hidden) phase += (now - previous) * span / milliseconds
      previous = now
      if (once && phase >= span) {
        update(index, last)
        stop()
        return
      }
      phase %= span
      const next = first + Math.floor(phase)
      if (next !== tick) {
        tick = next
        update(index, next)
      }
      frame = requestAnimationFrame(advance)
    }
    let frame = requestAnimationFrame(advance)
    document.addEventListener('visibilitychange', resetClock)
    window.addEventListener('hashchange', stop)
    return () => {
      document.removeEventListener('visibilitychange', resetClock)
      window.removeEventListener('hashchange', stop)
      cancelAnimationFrame(frame)
    }
  }, [cycle, playing, status])
  const [large, expand] = useState(false)
  const canvas = useRef<HTMLCanvasElement>(null)
  const box = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const handle = useRef<View | null>(null)
  const ptr = useRef<{ px: number; py: number; x: number; y: number } | null>(null)
  const [size, resize] = useState(0)
  useEffect(() => {
    const el = canvas.current!
    let active = true
    function fail() {
      if (active) setStatus('unavailable')
    }
    el.addEventListener('webglcontextlost', fail)
    create(el, id)
      .then((v) => {
        if (!active) return v.dispose()
        handle.current = v
        setStatus('ready')
      })
      .catch(fail)
    const observer = new ResizeObserver(() => resize(el.clientWidth))
    observer.observe(el)
    return () => {
      active = false
      observer.disconnect()
      el.removeEventListener('webglcontextlost', fail)
      handle.current?.dispose()
      handle.current = null
    }
  }, [id])
  useEffect(() => {
    if (status !== 'ready') return
    const frame = requestAnimationFrame(() => {
      try {
        setResult(handle.current!.draw(values[0], values[1], x, y, zoom) || '')
      } catch (e) {
        setStatus('unavailable')
        console.error(e)
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [status, values, x, y, zoom, size, large])
  useEffect(() => {
    const host = box.current!,
      modal = dialog.current!,
      parent = host.parentElement!
    if (!large) return
    modal.append(host)
    modal.showModal()
    const before = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = before
      parent.insertBefore(host, modal)
      modal.close()
      toggle.current?.focus({ preventScroll: true })
    }
  }, [large])
  function orbit(h: number, v: number) {
    camera.update(0, clamp(Math.round(h), -52, 52))
    camera.update(1, clamp(Math.round(v), -45, 45))
  }
  const zoomBy = (delta: number) => camera.update(2, clamp(zoom + delta, 75, 205))
  return (
    <div
      className="bench"
      data-setting={[share, custom && camera.share].filter(Boolean).join('&') || undefined}
    >
      <div className="benchInner" ref={box}>
        <div className="benchHead">
          {cycle ? (
            <button disabled={status !== 'ready'} onClick={() => play(!playing)}>
              {!playing ? <Play /> : cycle.once ? <Square /> : <Pause />}
              {!playing ? 'Play' : cycle.once ? 'Stop' : 'Pause'}
            </button>
          ) : (
            <span>
              <Box /> Interactive study
            </span>
          )}
          <button
            onClick={() => {
              play(false)
              reset()
              camera.reset()
            }}
          >
            <RotateCcw /> Reset
          </button>
          <button
            ref={toggle}
            aria-label={large ? 'Close enlarged study' : 'Enlarge study'}
            onClick={() => expand(!large)}
          >
            {large ? <Shrink /> : <Expand />}
          </button>
        </div>
        <div className="benchGlass">
          <canvas
            ref={canvas}
            aria-label={
              id === 237
                ? `Pan both pictures · Horizontal ${x}, vertical ${y}, zoom ${zoom}%`
                : custom
                  ? `Interactive study · Horizontal ${x}°, vertical ${y}°, zoom ${zoom}%`
                  : observation
            }
            aria-describedby="studyHelp"
            tabIndex={custom && status === 'ready' ? 0 : -1}
            onPointerDown={(e) => {
              if (!custom || e.button !== 0 || !e.isPrimary) return
              ptr.current = { px: e.clientX, py: e.clientY, x, y }
              e.currentTarget.setPointerCapture(e.pointerId)
            }}
            onPointerMove={(e) => {
              const p = ptr.current
              if (p && e.isPrimary)
                orbit(
                  p.x + ((p.px - e.clientX) * 120) / e.currentTarget.clientWidth,
                  p.y + ((e.clientY - p.py) * 96) / e.currentTarget.clientHeight,
                )
            }}
            onLostPointerCapture={() => {
              ptr.current = null
            }}
            onKeyDown={(e) => {
              if (!custom) return
              switch (e.key) {
                case 'ArrowLeft':
                  orbit(x - 4, y)
                  break
                case 'ArrowRight':
                  orbit(x + 4, y)
                  break
                case 'ArrowUp':
                  orbit(x, y + 4)
                  break
                case 'ArrowDown':
                  orbit(x, y - 4)
                  break
                case '+':
                case '=':
                  zoomBy(10)
                  break
                case '-':
                  zoomBy(-10)
                  break
                case 'Home':
                  camera.reset()
                  break
                default:
                  return
              }
              e.preventDefault()
            }}
          />
          {still && <img className="recordedStudy" src={base + '/comparisons/' + id + '.webp'} alt={still} />}
          {!still && status !== 'ready' && (
            <div
              role="status"
              style={
                status === 'unavailable'
                  ? {
                      background:
                        'linear-gradient(#091024a8, #091024ea), url(' +
                        base +
                        '/studies/' +
                        id +
                        '.webp) center / cover',
                    }
                  : undefined
              }
            >
              {status === 'loading'
                ? 'Preparing the live study…'
                : 'Live study unavailable. This view needs WebGL 2. Continue with the illustrated lesson.'}
            </div>
          )}
        </div>
        <div className="benchBar">
          <div className="benchReadout" role="status" aria-live={playing ? 'off' : 'polite'}>
            {status === 'unavailable'
              ? still
                ? 'Recorded example · WebGL 2 unavailable'
                : 'Illustration · Controls unavailable'
              : result ||
                (linkKey === 'surface'
                  ? 'Left at minimum · Right adjusted'
                  : custom
                    ? 'Drag to orbit · Arrow keys rotate · Home centers'
                    : 'Adjust the settings below')}
          </div>
          {custom && status === 'ready' && (
            <div className="glassTools">
              <button aria-label="Zoom out" onClick={() => zoomBy(-10)}>
                <Minus />
              </button>
              <button aria-label="Zoom in" onClick={() => zoomBy(10)}>
                <Plus />
              </button>
            </div>
          )}
        </div>
        <fieldset hidden={!!still} disabled={status !== 'ready'}>
          {axes.map(([label, min, max, , unit, choices], i) => {
            if (choices)
              return (
                <label key={label}>
                  <span>{label}</span>
                  <select
                    aria-label={label}
                    value={values[i]}
                    onChange={(e) => update(i, Number(e.target.value))}
                  >
                    {choices.map((option, k) => (
                      <option key={option} value={min + k}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              )
            const value = id === 57 && !i ? 100 + values[i] * 8 + ' nm' : values[i] + unit
            return (
              <label key={label}>
                <span>
                  {label}
                  <output>{value}</output>
                </span>
                <input
                  aria-label={label}
                  type="range"
                  min={min}
                  max={max}
                  value={values[i]}
                  aria-valuetext={value}
                  onChange={(e) => {
                    if (cycle?.axis === i) play(false)
                    update(i, e.currentTarget.valueAsNumber)
                  }}
                />
              </label>
            )
          })}
        </fieldset>
        <p id="studyHelp">{still ?? observation}</p>
        <details className="behind">
          <summary>How this study works</summary>
          <p>{method}</p>
          {custom && status === 'ready' && (
            <p>
              Drag the view or use the arrow keys to {id === 237 ? 'pan both pictures' : id === 225 ? 'look around' : 'orbit'}. Press + or
              − to zoom and Home to center the view.
            </p>
          )}
        </details>
      </div>
      <dialog ref={dialog} onCancel={() => expand(false)} aria-label="Enlarged study" />
    </div>
  )
}
