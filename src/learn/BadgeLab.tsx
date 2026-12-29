import { useEffect, useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { useSettings } from '../settings'
import { samples } from './samples'
import type { createMedallion } from './medallion'

export function BadgeLab({ id, fail }: { id: number; fail: (failed: boolean) => void }) {
  const { labels, axes, note } = samples[id]!
  const { values, update, share, reset } = useSettings(
    'badge',
    axes.map(([, min, max, start]) => [min, max, start]),
  )
  const ref = useRef<HTMLCanvasElement>(null)
  const [studio, set] = useState<ReturnType<typeof createMedallion>>()
  const [colors, read] = useState<string[]>([])
  useEffect(() => {
    let disposed = false
    const el = ref.current!
    let renderer: ReturnType<typeof createMedallion> | undefined
    const lost = () => fail(true)
    el.addEventListener('webglcontextlost', lost)
    import('./medallion')
      .then(({ createMedallion }) => {
        if (disposed) return
        renderer = createMedallion(el, id)
        set(renderer)
      })
      .catch(() => {
        if (!disposed) lost()
      })
    return () => {
      disposed = true
      el.removeEventListener('webglcontextlost', lost)
      renderer?.dispose()
    }
  }, [id, fail])
  useEffect(() => {
    if (!studio) return
    try {
      read(studio.draw(values))
    } catch {
      fail(true)
    }
  }, [studio, values, fail])
  return (
    <div className="badgeLab" data-setting={share}>
      <div className="badgeScreen">
        <div className="badgePair">
          {labels.map((l, i) => (
            <span key={l}>
              <b>{i ? 'B' : 'A'}</b>
              {l}
            </span>
          ))}
        </div>
        <div className="badgeVisual">
          <canvas
            ref={ref}
            width={1000}
            height={510}
            role="img"
            aria-label={labels.join(' compared with ')}
          />
          {colors.length === 2 && (
            <>
              <i />
              <i />
            </>
          )}
        </div>
        {id === 35 && (
          <div className="badgePair colorPins">
            {colors.map((c, i) => (
              <output key={i} aria-label={labels[i] + ' sample'}>
                <span style={{ backgroundColor: c }} />
                {c}
              </output>
            ))}
          </div>
        )}
      </div>
      <fieldset disabled={!studio} aria-label="Compass material">
        {axes.map(([label, min, max, , unit], i) => (
          <label key={label}>
            {label}
            <output>
              {values[i]}
              {unit}
            </output>
            <input
              aria-label={label}
              type="range"
              min={min}
              max={max}
              value={values[i]}
              onChange={(e) => update(i, e.currentTarget.valueAsNumber)}
            />
          </label>
        ))}
        <button onClick={reset}>
          <RotateCcw />
          Reset
        </button>
      </fieldset>
      <p>{note}</p>
    </div>
  )
}
