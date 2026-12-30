import { useMemo } from 'react'
import type { Vector3 } from 'three'
import type { ExerciseProps } from './types'
import { lift, timeline, type Stance } from './motion/stance'
import './motion/poses.css'

const point = (p: Vector3) => 57 + p.x * 91 + ' ' + (139 - p.y * 91)
function Boot({ frame, relative }: { frame: Stance; relative: boolean }) {
  const { hip, knee, ankle, error } = relative ? frame.support : frame.world
  const mark = 57 + frame.mark * 91
  const name = relative ? 'B · Tread' : 'A · World'
  const readout = error === null ? 'Free swing' : error + ' cm slip'
  return (
    <div>
      <strong>{name}</strong>
      <svg
        viewBox="0 0 154 173"
        role="img"
        aria-label={name + ' · ' + readout + ' · tread ' + Math.round(frame.mark * 100) + ' cm right'}
      >
        <path d="M57 9V166" stroke="#7186ad" strokeDasharray="3 4" />
        <g transform={'translate(' + mark + ' 139)'}>
          <rect x="-53" width="116" height="22" rx="3" fill="#365373" />
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={'M' + (i * 13 - 50) + ' 16l6-10'} stroke="#1b304a" strokeWidth="5" />
          ))}
          <path d="M-53 1H63" stroke="#bbc9dd" strokeWidth="2" />
          <path d="M0 1l8 9-8 9-8-9z" fill="#ffbf64" stroke="#20172a" strokeWidth="1.5" />
        </g>
        <g strokeLinecap="round" fill="none">
          {[
            [hip, knee],
            [knee, ankle],
          ].map(([from, to], i) => (
            <g key={i}>
              <path d={'M' + point(from) + 'L' + point(to)} stroke="#1f2c4a" strokeWidth={i ? 19 : 25} />
              <path
                d={'M' + point(from) + 'L' + point(to)}
                stroke={i ? '#6584b9' : '#8f88d9'}
                strokeWidth={i ? 15 : 21}
              />
              <path
                d={'M' + point(from) + 'L' + point(to)}
                stroke={i ? '#b9d1f6' : '#bcb8fd'}
                strokeWidth={i ? 7 : 10}
                strokeDasharray="22 60"
                strokeDashoffset="-12"
              />
            </g>
          ))}
        </g>
        {[hip, knee].map((p, i) => (
          <g key={i} transform={'translate(' + point(p) + ')'}>
            <circle r={i ? 10 : 12} fill="#172944" stroke="#87b0de" strokeWidth="2" />
            <circle r="5" fill="#79fde5" />
          </g>
        ))}
        <g transform={'translate(' + point(ankle) + ')'}>
          <path d="M-12 9.92l2-23 16 1 4 9 14 4 2 9z" fill="#7898c2" stroke="#13223d" strokeWidth="1.7" />
          <path d="M-10-12L6-11L7-7L-10-8Z" fill="#c2dbff" />
          <path d="M-12 9.92V5H26V9.92Z" fill="#d5ddf9" />
          <path d="M0 10L-7-2H7Z" fill="#62ffda" stroke="#11233f" strokeWidth="1.5" />
        </g>
      </svg>
      <strong>{readout}</strong>
    </div>
  )
}

const degrees = (angle: number) => (angle ? '−58°' : '0°')
function Tracks({ frames, tick }: { frames: Stance[]; tick: number }) {
  const selected = frames[tick].selected
  return (
    <svg
      className="stanceTracks"
      viewBox="0 0 324 110"
      aria-label={
        'Tick ' +
        tick +
        ', request ' +
        degrees(frames[tick].requested) +
        ', selected ' +
        degrees(selected) +
        ', ' +
        contact(tick)
      }
      role="img"
    >
      <g fill="#e1eeff" fontSize="12" fontWeight="600">
        <text x="8" y="33">
          Request
        </text>
        <text x="8" y="60">
          Selected
        </text>
        <text x="8" y="87">
          Contact
        </text>
        {[0, 6, 12, 18].map((i) => (
          <text x={75 + 11 * i} y="14" key={i} textAnchor="middle">
            {i}
          </text>
        ))}
      </g>
      {frames.map((f) => (
        <g key={f.tick} transform={'translate(' + (75 + 11 * f.tick) + ' 0)'}>
          {[f.requested, f.selected].map((a, i) => (
            <path
              key={i}
              d="M0 6V-6M-3.5-2L0-6L3.5-2"
              transform={'translate(0 ' + (29 + i * 27) + ') rotate(' + a + ')'}
              stroke={a ? '#ffbf64' : '#b7d4ee'}
              strokeWidth="1.8"
              fill="none"
            />
          ))}
          {f.search && <circle cy="67" r="1.6" fill="#ffbf64" />}
          {f.tick < lift ? (
            <rect x="-4" y="78" width="8" height="8" fill="#65eedc" />
          ) : (
            <path d="M-4 86L0 78L4 86" stroke="#c3cfec" fill="none" strokeWidth="2" />
          )}
          {f.tick === tick && (
            <rect x="-5.5" y="18" rx="3" width="11" height="74" stroke="#fff" fill="none" />
          )}
        </g>
      ))}
      <path
        d="M296 66V41M288 49L296 41L304 49"
        stroke="#fdd38e"
        fill="none"
        strokeWidth="3"
        transform={'rotate(' + selected + ' 296 54)'}
      />
      <text x="295" y="83" textAnchor="middle" fill="#fff" fontSize="12">
        {degrees(selected)}
      </text>
      <text x="75" y="105" fill="#cbd8ef" fontSize="11">
        ● Search　■ Plant　∧ Lift
      </text>
    </svg>
  )
}
function contact(tick: number) {
  return tick < lift ? 'Planted' : tick === lift ? 'Lift' : 'Swing'
}
export default function Tread({ values, update }: ExerciseProps) {
  const [tick, still, brief, frequent] = values
  const frames = useMemo(() => timeline(!!still, !!brief, !!frequent), [still, brief, frequent])
  const frame = frames[tick]
  const firstTurn = frames.find((f) => f.selected !== 0)
  const peak = (key: 'world' | 'support') => Math.max(...frames.map((f) => f[key].error ?? 0))
  return (
    <>
      <div className="treadPair">
        <Boot frame={frame} relative={false} />
        <Boot frame={frame} relative />
      </div>
      <div className="motionKeys" role="group" aria-label="Jump to tick">
        {[0, 1, 5, 6, 12, 18].map((i) => (
          <button type="button" key={i} aria-pressed={i === tick} onClick={() => update(0, i)}>
            {i}
          </button>
        ))}
      </div>
      <p>
        ▼ Sole · ◆ Tread mark. Tick {tick} ({Math.round((1000 * tick) / 60)} ms) · {contact(tick)}. Peak slip
        during stance was {peak('world')} cm in A and {peak('support')} cm in B.
      </p>
      <Tracks frames={frames} tick={tick} />
      <p>
        {firstTurn
          ? 'Turn selected at tick ' +
            firstTurn.tick +
            ', ' +
            Math.round((1000 * (firstTurn.tick - 1)) / 60) +
            ' ms after the request.'
          : 'The brief request ends before the next search. The selected path stays straight.'}{' '}
        The anchor releases at tick 12 in both versions.
      </p>
      <details>
        <summary>Show all ticks and sole errors</summary>
        <table className="fieldTable">
          <caption>Request and selected path · slip in cm until lift</caption>
          <thead>
            <tr>
              {['Tick', 'Want', 'Pick', 'Foot', 'A', 'B'].map((n) => (
                <th key={n} scope="col">
                  {n}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {frames.map((f) => (
              <tr key={f.tick} aria-current={f.tick === tick}>
                <th scope="row">{f.tick}</th>
                <td>{degrees(f.requested)}</td>
                <td>{degrees(f.selected)}</td>
                <td>{contact(f.tick)}</td>
                <td>{f.world.error ?? '—'}</td>
                <td>{f.support.error ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </>
  )
}
