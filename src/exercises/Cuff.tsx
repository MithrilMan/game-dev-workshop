import { useEffect, useMemo, useRef } from 'react'
import type { ExerciseProps } from './types'
import { cuff, sleeveView, thumbnail, type Cuff } from './motion/cuffView'
import './motion/poses.css'

function Preview({
  cut,
  diameter,
  zoom,
  guides,
  name,
}: {
  cut: Cuff
  diameter: number
  zoom: boolean
  guides: boolean
  name: string
}) {
  const sleeve = useRef<HTMLCanvasElement>(null)
  const raster = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const ctx = sleeve.current?.getContext('2d')
    if (ctx) sleeveView(ctx, cut)
  }, [cut])
  useEffect(() => {
    const ctx = raster.current?.getContext('2d')
    if (ctx) thumbnail(ctx, cut, diameter)
  }, [cut, diameter])
  const size = zoom ? 112 : (diameter * 4) / 3
  return (
    <div className="cuffView">
      <strong>{name}</strong>
      <canvas ref={sleeve} width="488" height="320" aria-label={name + ' · gold center ring on the sleeve'} />
      <div className="cuffRaster">
        <div style={{ width: size, height: size }}>
          <canvas
            ref={raster}
            width={(diameter * 4) / 3}
            height={(diameter * 4) / 3}
            aria-label={
              name +
              ' · ' +
              (Math.abs(cut.width - cut.height) < 1e-8 ? 'equal diameters' : 'flatter vertically') +
              ', ' +
              diameter +
              ' px at rest'
            }
          />
          {guides && (
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <circle
                cx="50"
                cy="50"
                r="37.5"
                stroke="#fff"
                fill="none"
                strokeDasharray="4 3"
                strokeWidth="2"
              />
              <path
                d={'M50 ' + (50 - 37.5 * cut.height) + 'v' + 75 * cut.height}
                stroke="#180e30"
                strokeWidth="2"
              />
              <path
                d={'M' + (50 - 37.5 * cut.width) + ' 50h' + 75 * cut.width}
                stroke="#180e30"
                strokeDasharray="2 3"
                strokeWidth="2"
              />
            </svg>
          )}
        </div>
      </div>
    </div>
  )
}

const percent = (q: number) => Number((q * 100).toFixed(1)) + '%'

export default function CuffExercise({ values, update }: ExerciseProps) {
  const [angle, span, small, zoom, guides] = values
  const cuts = useMemo(() => [cuff(angle, span, false), cuff(angle, span, true)], [angle, span])
  const names = guides ? ['A · Bend (Z)', 'B · Twist (X)'] : ['A', 'B']
  return (
    <>
      <div className="cuffPair">
        {cuts.map((cut, i) => (
          <Preview
            key={i}
            cut={cut}
            name={names[i]}
            diameter={small ? 12 : 48}
            zoom={!!zoom}
            guides={!!guides}
          />
        ))}
      </div>
      <div className="motionKeys" role="group" aria-label="Angle presets and guides">
        {[0, 45, 90].map((a) => (
          <button type="button" key={a} aria-pressed={angle === a} onClick={() => update(0, a)}>
            {a}°
          </button>
        ))}
        <button type="button" aria-pressed={!!guides} onClick={() => update(4, 1 - guides)}>
          {guides ? 'Hide guides' : 'Reveal'}
        </button>
      </div>
      {guides ? (
        <>
          <table className="fieldTable">
            <caption>Diameters at {angle}° · dashed circle at rest</caption>
            <thead>
              <tr>
                <th scope="col">Vertex pair</th>
                <th scope="col">A</th>
                <th scope="col">B</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">0–12 · solid</th>
                {cuts.map((c, i) => (
                  <td key={i}>{percent(c.height)}</td>
                ))}
              </tr>
              <tr>
                <th scope="row">6–18 · dotted</th>
                {cuts.map((c, i) => (
                  <td key={i}>{percent(c.width)}</td>
                ))}
              </tr>
            </tbody>
          </table>
          <p>
            {angle === 0
              ? 'Both sections match the resting circle.'
              : 'The bend shortens one diameter. The twist shortens both equally. Compare at 90° to see why measuring just one width can be misleading.'}{' '}
            These are mesh lengths before rasterization.
          </p>
        </>
      ) : (
        <p>Reveal the two axes and the measured lengths after comparing the shapes.</p>
      )}
    </>
  )
}
