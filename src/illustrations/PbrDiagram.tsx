import { useEffect, useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { useSettings } from '../settings'
import { drawing, plates } from './index'
import { prepareSpheres } from './reflectance'

const controls = [
  { label: 'Key light angle', min: -78, max: 78, initial: -38, format: (v: number) => v + '°' },
  { label: 'Roughness', min: 25, max: 90, initial: 34, format: (v: number) => (v / 100).toFixed(2) },
]

export function PbrDiagram() {
  const { values, update, reset, share } = useSettings(
    'diagram',
    controls.map((c) => [c.min, c.max, c.initial]),
  )
  const [angle, roughness] = values
  const host = useRef<HTMLDivElement>(null)
  const render = useRef<ReturnType<typeof prepareSpheres>>(undefined)
  const [ready, setReady] = useState(false)
  const plate = plates[33]
  useEffect(() => {
    render.current = prepareSpheres(Array.from(host.current!.querySelectorAll('canvas')))
    return () => {
      render.current = undefined
    }
  }, [])
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (!render.current) return
      render.current(angle, roughness / 100)
      setReady(true)
    })
    return () => cancelAnimationFrame(frame)
  }, [angle, roughness])
  return (
    <figure
      className="diagram"
      data-setting={share}
      aria-label="Diffuse and specular light on paint and metal"
    >
      <div className="pbrSplit" ref={host}>
        <div className="pbrLead">
          <strong>Where does the color go?</strong>
          Both spheres have the same <span>orange base color</span>, roughness and white lights. Only
          metalness changes between rows.
        </div>
        <div hidden={!ready}>
          <div className="pbrColumns">
            <strong>
              Diffuse<small>Body color</small>
            </strong>
            <i />
            <strong>
              Specular<small>Reflection</small>
            </strong>
            <i />
            <strong>
              Result<small>Both together</small>
            </strong>
          </div>
          {plate.labels.map((label, i) => (
            <div key={label} className="pbrRow">
              <div className="pbrLabel">
                <b>{label}</b>
                <span>Metalness {i}</span>
              </div>
              <div className="pbrColumns" aria-hidden="true">
                <canvas width="192" height="192" />
                <i>+</i>
                <canvas width="192" height="192" />
                <i>=</i>
                <canvas width="192" height="192" />
              </div>
              {i === 0 ? (
                <>
                  Light scattered inside the paint looks <b>orange</b>. The reflection at the surface stays{' '}
                  <b>white</b>.
                </>
              ) : (
                <>
                  The black disk means <b>zero diffuse light</b>. The metal gets its orange color from{' '}
                  <b>the reflection itself</b>.
                </>
              )}
            </div>
          ))}
          <div className="pbrControls">
            {controls.map(({ label, min, max, format }, i) => (
              <label key={label}>
                {label}
                <output>{format(values[i])}</output>
                <input
                  type="range"
                  min={min}
                  max={max}
                  aria-label={label}
                  aria-valuetext={format(values[i])}
                  value={values[i]}
                  onChange={(e) => update(i, e.currentTarget.valueAsNumber)}
                />
              </label>
            ))}
            <button type="button" onClick={reset} aria-label="Reset illustration">
              <RotateCcw size={15} /> Reset
            </button>
          </div>
        </div>
        <details open={!ready}>
          <summary>Trace the light paths</summary>
          <section>
            {plate.labels.map((label, i) => (
              <div key={label}>
                <svg
                  viewBox="0 0 240 140"
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{ __html: drawing(33, !!i, ((angle + 78) / 156) * 100) }}
                />
                {label}
              </div>
            ))}
          </section>
          White arrows show white light. Paint scatters orange light back out of its body. The metal tints the
          reflection and absorbs the remaining light. Arrow length carries no information about brightness.
        </details>
      </div>
      <figcaption>
        {ready && plate.caption} This opaque surface model adds diffuse and GGX specular light before display
        mapping. It uses direct lighting only.
      </figcaption>
    </figure>
  )
}
