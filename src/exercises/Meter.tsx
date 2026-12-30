import { useEffect, useRef, useState } from 'react'
import { linear, points, radius, shade, shadow, tunnel } from '../labs/pipeline/tunnel'
import type { ExerciseProps } from './types'

const display = Uint8ClampedArray.from({ length: 4097 }, (_, i) => {
  const l = i / 4096
  return 255 * (l <= 0.0031308 ? 12.92 * l : 1.055 * l ** (1 / 2.4) - 0.055)
})
const light = (data: Uint8ClampedArray, i: number) =>
  0.2126 * linear[data[i]] + 0.7152 * linear[data[i + 1]] + 0.0722 * linear[data[i + 2]]
export default function Meter({ values: [cover, time, lamp, weighted, guides] }: ExerciseProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [stats, set] = useState('')
  const source = useRef<ReturnType<typeof tunnel> | null>(null)
  const lampIndex = [-1, 6, 8][lamp]
  const point = points[lampIndex]
  const delta = (weighted && point?.central ? 6 : 2) / (weighted ? 32 : 24)
  const kinds = points.map(({ x, y }) => {
    const s = shade(x, y, radius(cover))
    return s === 0 ? 0 : s === 1 ? 2 : 1
  })
  useEffect(() => {
    const { sun, wall, meter } = (source.current ??= tunnel())
    const { mean, target, gain, r } = meter(cover, time, lampIndex, !!weighted)
    const c = canvas.current!.getContext('2d')!
    const frame = c.createImageData(600, 300)
    for (let i = 0; i < 180000; i++) {
      const col = i % 600,
        row = Math.floor(i / 600)
      const x = (col + 0.5) / 600,
        y = (row + 0.5) / 300
      const f = shade(x, y, r)
      const lampLight = point ? 2 * Math.exp(-(((x - point.x) * 80) ** 2 + ((y - point.y) * 40) ** 2)) : 0
      const offset = 4 * ((row * 2 + 1) * 1200 + col * 2 + 1)
      for (let k = 0; k < 3; k++) {
        const outdoor = linear[sun.pixels[offset + k]],
          indoor = linear[wall.pixels[offset + k]] * shadow
        const signal = (outdoor * (1 - f) + indoor * f + lampLight) * gain
        frame.data[i * 4 + k] = display[Math.min(4096, Math.round(signal * 4096))]
      }
      frame.data[4 * i + 3] = 255
    }
    c.putImageData(frame, 0, 0)
    set(
      'Mean ' +
        mean.toFixed(4) +
        ' · target ' +
        target.toFixed(2) +
        '×' +
        (target === 12 || target === 0.5 ? ' (clamped)' : '') +
        ' · gain ' +
        gain.toFixed(3) +
        '× · stripe ' +
        Math.round(100 * light(frame.data, 4 * (287 * 600 + 409))) +
        '%',
    )
  }, [cover, time, lampIndex, weighted, point])
  return (
    <>
      <div style={{ position: 'relative' }}>
        <canvas
          ref={canvas}
          width="600"
          height="300"
          className="fieldPlot"
          aria-label="Fixed tunnel exit. The lower lane stripe is measured separately from the lamp."
        />
        {guides === 1 && (
          <svg
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            viewBox="0 0 600 300"
            aria-hidden
          >
            {points.map(({ x, y, central }, i) => (
              <g
                key={i}
                transform={'translate(' + x * 600 + ' ' + y * 300 + ')'}
                strokeWidth={3}
                stroke={i === lampIndex ? '#ff8b38' : '#9bfcf4'}
                fill={i === lampIndex ? '#fff1c1' : '#0c1125'}
              >
                {kinds[i] === 0 ? (
                  <circle r="8" />
                ) : kinds[i] === 1 ? (
                  <path d="M0 -10l10 10-10 10-10-10Z" />
                ) : (
                  <rect x="-7" y="-7" width="14" height="14" />
                )}
                {weighted === 1 && central && <circle r="14" fill="none" strokeDasharray="4 3" />}
              </g>
            ))}
            <circle cx="409" cy="287" r="10" stroke="#fff" strokeWidth="2" fill="none" />
          </svg>
        )}
      </div>
      <p>
        {['○ open', '◇ feathered', '□ shaded']
          .map((s, k) => kinds.filter((t) => t === k).length + ' ' + s)
          .join(' · ')}
        {weighted ? ' · dashed ring = ×3' : ''}
      </p>
      <p role="status">
        {stats}
        <br />
        Increase in the meter reading from the lamp · +{(point ? delta : 0).toFixed(4)}
      </p>
      <details>
        <summary>Read the meter without guides</summary>
        <table className="fieldTable">
          <caption>Change from each meter’s own baseline</caption>
          <thead>
            <tr>
              <th>Lamp</th>
              <th>Uniform</th>
              <th>Center weighted</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Off</td>
              <td>0</td>
              <td>0</td>
            </tr>
            <tr>
              <td>Edge</td>
              <td>2 / 24</td>
              <td>2 / 32</td>
            </tr>
            <tr>
              <td>Center</td>
              <td>2 / 24</td>
              <td>6 / 32</td>
            </tr>
          </tbody>
        </table>
        <p>
          At 88% cover two central points are open. At 89% they straddle the feather. From 90% to 98% all 24
          points stay shaded while the exit shrinks. Every point contributes. The white circle tracks a fixed
          road pixel. Both views use the same meter. This smaller image samples the paintings at a lower
          resolution.
        </p>
      </details>
    </>
  )
}
