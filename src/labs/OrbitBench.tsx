import { useEffect, useRef, useState } from 'react'
import { Minus, Plus, RotateCcw, Expand, Shrink, Box } from 'lucide-react'
import { scenes } from '../worlds/lessons'
import { surfaces } from '../surfaces'
import { useSettings } from '../settings'
import { compactStudy } from './studies'
import { base } from '../catalog'
import { clamp } from '../temple/experiments'

type View = {
  draw: (a: number, b: number, x: number, y: number, zoom: number) => string | void
  dispose: () => void
}
async function create(el: HTMLCanvasElement, id: number): Promise<View> {
  if (scenes[id]) return (await import('../worlds/stage')).workshop(el, id)
  if (surfaces[id]) return (await import('../studio')).studio(el, id)
  return (await import('./runtime')).makeView(el, id)
}
export function Bench({ id }: { id: number }) {
  const { observation, controls: axes, method, linkKey } = compactStudy(id)!
  const custom = linkKey === 'model'
  const model = axes.map(([, min, max, start]) => [min, max, start] as const)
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
  const camera = useSettings('orbit', orbitRanges, custom ? { key: linkKey, ranges: model } : undefined)
  const [x, y, zoom] = camera.values
  const [result, setResult] = useState('')
  const [status, setStatus] = useState<'ready' | 'loading' | 'unavailable'>('loading')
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
          <span>
            <Box /> Interactive study
          </span>
          <button
            onClick={() => {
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
              custom ? `Interactive study · Horizontal ${x}°, vertical ${y}°, zoom ${zoom}%` : observation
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
          {status !== 'ready' && (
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
          <div className="benchReadout" role="status">
            {status === 'unavailable'
              ? 'Illustration · Controls unavailable'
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
        <fieldset disabled={status !== 'ready'}>
          {axes.map(([label, min, max, , unit], i) => {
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
                  onChange={(e) => update(i, e.currentTarget.valueAsNumber)}
                />
              </label>
            )
          })}
        </fieldset>
        <p id="studyHelp">{observation}</p>
        <details className="behind">
          <summary>How this study works</summary>
          <p>{method}</p>
          {custom && (
            <p>
              Drag the view or use the arrow keys to orbit. Press + or − to zoom and Home to center the view.
            </p>
          )}
        </details>
      </div>
      <dialog ref={dialog} onCancel={() => expand(false)} aria-label="Enlarged study" />
    </div>
  )
}
