import { scenes, type Axis } from './worlds/lessons'
import { useEffect, useRef, useState } from 'react'
import { Box, RotateCcw } from 'lucide-react'
import { surfaces } from './surfaces'
import { useSettings } from './settings'
type Engine = { draw: (primary: number, secondary: number) => string | void; dispose: () => void }

export function MaterialLab({ id }: { id: number }) {
  const [open, toggle] = useState(false)
  const [loading, status] = useState<'ready' | 'loading' | 'unavailable'>('loading')
  const scene = scenes[id]
  const { label, observation } = surfaces[id] ?? { label: '', observation: scene.observation }
  const axes: readonly Axis[] = scene?.controls ?? [
    [label, 0, 100, 80, '%'],
    ['Light angle', -180, 180, -50, '°'],
  ]
  const [result, display] = useState('')
  const canvas = useRef<HTMLCanvasElement>(null)
  const engine = useRef<Engine | null>(null)
  const { values, share, update, reset } = useSettings(
    scene ? 'scene' : 'surface',
    axes.map(([, min, max, start]) => [min, max, start] as const),
  )
  useEffect(() => {
    if (!open) return
    let active = true
    status('loading')
    const start = scene
      ? import('./worlds/stage').then((m) => m.workshop)
      : import('./studio').then((m) => m.studio)
    start
      .then((studio) => {
        if (!active || !canvas.current) return
        if (!canvas.current.getContext('webgl2', { antialias: true })) throw Error()
        engine.current = studio(canvas.current, id)
        status('ready')
      })
      .catch(() => {
        if (active) status('unavailable')
      })
    return () => {
      active = false
      engine.current?.dispose()
      engine.current = null
    }
  }, [open, id, scene])
  useEffect(() => {
    if (!open || loading !== 'ready') return
    const frame = requestAnimationFrame(() => {
      try {
        display(engine.current?.draw(values[0], values[1]) || '')
      } catch {
        engine.current?.dispose()
        engine.current = null
        status('unavailable')
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [open, loading, values])
  return (
    <div className="material" data-setting={share}>
      <button className="button" aria-expanded={open} onClick={() => toggle(!open)}>
        <Box />
        {open ? 'Close 3D lab' : scene ? 'Open 3D scene' : 'Open 3D material lab'}
      </button>
      {open && (
        <figure>
          <canvas
            ref={canvas}
            hidden={loading !== 'ready'}
            aria-label={scene ? scene.observation : 'Left at minimum, right at selected ' + label}
          />
          {loading === 'loading' && <p role="status">Preparing the studio…</p>}
          {loading === 'unavailable' && (
            <p role="status">
              3D is unavailable. This lab needs WebGL 2 and the local rendering module. The illustrated
              comparison above still works.
            </p>
          )}
          {loading === 'ready' && (
            <>
              <div className="controls">
                {axes.map(([name, min, max, , unit], i) => (
                  <label className="control" key={name}>
                    {name}
                    <input
                      type="range"
                      min={min}
                      max={max}
                      style={
                        { '--level': ((values[i] - min) * 100) / (max - min) + '%' } as React.CSSProperties
                      }
                      aria-label={name}
                      value={values[i]}
                      onChange={(e) => update(i, +e.target.value)}
                    />
                    <output>{id === 57 && i === 0 ? 100 + values[0] * 8 + ' nm' : values[i] + unit}</output>
                  </label>
                ))}
                <button
                  className="icon reset"
                  aria-label={scene ? 'Reset scene' : 'Reset material'}
                  onClick={reset}
                >
                  <RotateCcw />
                </button>
              </div>
              <figcaption>
                <b role="status">{scene ? result : 'Left at minimum · Right adjusted'}</b>
                <br />
                {observation} {scene?.method} Rendered locally with Three.js.
              </figcaption>
            </>
          )}
        </figure>
      )}
    </div>
  )
}
