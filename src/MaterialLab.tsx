import { useEffect, useRef, useState } from 'react'
import { Box, RotateCcw } from 'lucide-react'
import { surfaces } from './surfaces'
import { useSettings } from './settings'
import type { studio } from './studio'

export function MaterialLab({ id }: { id: number }) {
  const [open, toggle] = useState(false)
  const [loading, status] = useState<'ready' | 'loading' | 'unavailable'>('loading')
  const { label, observation } = surfaces[id]
  const canvas = useRef<HTMLCanvasElement>(null)
  const engine = useRef<ReturnType<typeof studio> | null>(null)
  const { values, share, update, reset } = useSettings('surface', [
    [0, 100, 80],
    [-180, 180, -50],
  ])
  useEffect(() => {
    if (!open) return
    let active = true
    status('loading')
    import('./studio')
      .then(({ studio }) => {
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
  }, [open, id])
  useEffect(() => {
    if (open && loading === 'ready') engine.current?.draw(values[0], values[1])
  }, [open, loading, values])
  return (
    <div className="material" data-setting={share}>
      <button className="button" aria-expanded={open} onClick={() => toggle(!open)}>
        <Box />
        {open ? 'Close 3D lab' : 'Open 3D material lab'}
      </button>
      {open && (
        <figure>
          <canvas
            ref={canvas}
            hidden={loading !== 'ready'}
            aria-label={'Left at minimum, right at selected ' + label}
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
                {[label, 'Light angle'].map((name, i) => (
                  <label className="control" key={name}>
                    {name}
                    <input
                      type="range"
                      min={i ? -180 : 0}
                      max={i ? 180 : 100}
                      style={
                        { '--level': (i ? (values[i] + 180) / 3.6 : values[i]) + '%' } as React.CSSProperties
                      }
                      aria-label={name}
                      value={values[i]}
                      onChange={(e) => update(i, +e.target.value)}
                    />
                    <output>
                      {i ? values[i] + '°' : id === 57 ? 100 + values[0] * 8 + ' nm' : values[0] + '%'}
                    </output>
                  </label>
                ))}
                <button className="icon reset" aria-label="Reset material" onClick={reset}>
                  <RotateCcw />
                </button>
              </div>
              <figcaption>
                <b>Left at minimum · Right adjusted</b>
                <br />
                {observation} Rendered locally with Three.js.
              </figcaption>
            </>
          )}
        </figure>
      )}
    </div>
  )
}
