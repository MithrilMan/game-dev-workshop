import { useState } from 'react'
import type { ExerciseProps } from './types'
import spec from './dodgeSpec'
import './action/controls.css'

const rim = 148
const impact = 1000

// The inset magnifies the final centimeters while the warning stays at a fixed world scale.
function Arena({ ms, distance }: { ms: number; distance: number }) {
  const x = 152 + (distance * 128) / rim
  const inset = (cm: number) => 460 + (cm - rim) * 55
  const visible = distance >= 146 && distance <= 150
  const tint = ms < impact ? '#ffd389' : distance > rim ? '#89f7d8' : '#ff929e'
  return (
    <svg
      className="actionScene"
      role="img"
      aria-label={`Warning at ${ms} ms. Center at ${distance} cm from the strike, ${distance === rim ? 'on the rim' : Math.abs(distance - rim) + ' cm ' + (distance > rim ? 'outside' : 'inside')}.`}
      viewBox="0 0 620 312"
    >
      <defs>
        <radialGradient id="warningFill">
          <stop stopColor="#ef5938" stopOpacity=".09" />
          <stop offset=".86" stopColor="#ff6843" stopOpacity=".49" />
          <stop offset="1" stopColor="#ffc17e" />
        </radialGradient>
        <pattern id="rimHatch" width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M-1 1L1 -1M0 14L14 0M13 15L15 13" stroke="#f38272" opacity=".34" strokeWidth="3" />
        </pattern>
      </defs>
      <g transform="translate(152 156)">
        <circle r="144" fill="#192842" />
        {Array.from({ length: 60 }, (_, i) => (
          <path
            key={i}
            d={i % 5 ? 'M0 135v5' : 'M0 132v11'}
            transform={`rotate(${i * 6})`}
            stroke="#8ba6c8"
            strokeWidth={i % 5 ? 1 : 3}
          />
        ))}
        <circle r="128" fill="#452936" stroke="#ffa289" strokeWidth="3" />
        <circle r={(128 * ms) / impact} fill="url(#warningFill)" stroke="#ffb28e" strokeWidth="2" />
        <path d="M-100 0H100M0 -100V100" stroke="#fff" opacity=".35" strokeDasharray="4 7" />
        <path
          d="M0 -34L8 -8L34 0L8 8L0 34L-8 8L-34 0L-8 -8Z"
          fill="#ffb195"
          stroke="#752e25"
          strokeWidth="3"
        />
        <circle r="8" fill="#fff4cc" />
      </g>
      <path d="M292 156L334 206M289 141L334 150" stroke="#7d95ae" strokeDasharray="3 4" strokeWidth="2" />
      <path
        transform={`translate(${x} 156)`}
        d="M0 -14L14 0L0 14L-14 0Z"
        fill="#93faed"
        stroke="#03172b"
        strokeWidth="4"
      />
      <circle cx={x} cy="156" r="3" fill="#03172b" />
      <g fill="#eaf1ff" textAnchor="middle" fontSize="28" fontWeight="600">
        <text x="152" y="98">
          {impact - ms} ms
        </text>
        <text x="152" y="226">
          to impact
        </text>
        <text x="467" y="41" fill="#95ece1">
          ◆ Player center
        </text>
        <text x="467" y="89" fontSize="40" fill={tint}>
          {distance} cm
        </text>
        <rect x="334" y="118" width="266" height="114" rx="8" fill="#173c46" />
        <rect x="334" y="118" width="126" height="114" fill="#4a2837" />
        <rect x="334" y="118" width="126" height="114" fill="url(#rimHatch)" />
        <path d="M460 115V235" stroke="#ffb594" strokeWidth="3" />
        <text x="398" y="148">
          Hit
        </text>
        <text x="530" y="148">
          Clear
        </text>
        <path d="M337 181H598" stroke="#a8b8cd" strokeWidth="2" />
        {[146, 147, 148, 149, 150].map((n) => (
          <g key={n} transform={`translate(${inset(n)} 181)`}>
            <path d="M0 -6V7" stroke="#d3dfee" strokeWidth="2" />
            {n >= 147 && n <= 149 && (
              <text y="38" fontSize="24">
                {n}
              </text>
            )}
          </g>
        ))}
        {visible ? (
          <g transform={`translate(${inset(distance)} 181)`}>
            <path d="M0 -16L15 0L0 16L-15 0Z" fill="#93faed" stroke="#071a2a" strokeWidth="3" />
            <circle r="3.5" fill="#071a2a" />
          </g>
        ) : (
          <text x={distance < 146 ? 366 : 568} y="187" fontSize="29" fill="#93faed">
            {distance < 146 ? '◀' : '▶'}
          </text>
        )}
        <text x="467" y="275">
          Rim at 148 cm
        </text>
      </g>
    </svg>
  )
}

export default function Dodge({ values, update }: ExerciseProps) {
  const [finish, request, start, honest, ms] = values
  const [guess, predict] = useState<{ setup: string; answer: string }>()
  const setup = [finish, request, start].join(',')
  const answer = setup === guess?.setup ? guess.answer : ''
  const unlock = finish ? 540 : 530
  const begins = Math.max(request, unlock)
  const last = impact - ((impact - begins) % 10)
  const position = (t: number) => start + Math.max(0, Math.floor((t - begins) / 10))
  const distance = position(ms)
  const clear = distance > rim
  const result = clear ? 'Clear' : 'Hit'
  const events: [number, string][] = [
    [request, request < unlock ? 'Request held · locked' : 'Request active'],
    [unlock, unlock < request ? 'Unlocked · waiting for input' : 'Unlocked'],
    [begins + 10, 'First step'],
    [impact, last === impact ? 'Last step → hit test' : 'Hit test'],
  ]
  if (last !== impact) events.push([last, 'Last full step'])
  events.sort(([a], [b]) => a - b)
  const times = [0, ...events.map(([t]) => t)]
  const prev = times.filter((t) => t < ms).at(-1)
  const next = times.find((t) => t > ms)
  const prompt =
    ms >= unlock && ms >= request
      ? ms < begins + 10
        ? 'Request active'
        : 'Moving'
      : ms >= unlock
        ? 'Move now'
        : honest
          ? `Request move · Locked until ${unlock} ms`
          : 'Move now'
  const missing = rim + 1 - distance
  const choices = (i: 0 | 3) => (
    <div className="actionRow" role="group" aria-label={spec.params[i][0]}>
      {spec.params[i][5]!.map((choice, v) => (
        <button key={choice} aria-pressed={values[i] === v} onClick={() => update(i, v)}>
          {choice}
        </button>
      ))}
    </div>
  )
  return (
    <>
      {choices(0)}
      <Arena ms={ms} distance={distance} />
      <div className="actionNote">
        <b>
          {ms} ms · {finish ? 'Finish' : 'Cancel'} attack
        </b>
        <div>HUD · “{prompt}”</div>
        {ms < request
          ? 'No input yet.'
          : ms < unlock
            ? `Request pending. Recovery has ${unlock - ms} ms left.`
            : ms < begins + 10
              ? `Request active. First step at ${begins + 10} ms.`
              : `${distance - start} full step${distance - start === 1 ? '' : 's'} taken.`}
      </div>
      {choices(3)}
      <div className="actionRow" role="group" aria-label="Predict the result">
        <b>Your prediction</b>
        {['Hit', 'Clear'].map((choice) => (
          <button
            key={choice}
            aria-pressed={answer === choice}
            aria-disabled={ms === impact}
            onClick={() => {
              if (ms < impact) predict({ setup, answer: choice })
            }}
          >
            {choice}
          </button>
        ))}
      </div>
      <div className="actionRow">
        <button aria-disabled={prev === undefined} onClick={() => prev !== undefined && update(4, prev)}>
          Back
        </button>
        <button onClick={() => update(4, request)}>At request</button>
        <button aria-disabled={next === undefined} onClick={() => next !== undefined && update(4, next)}>
          Next event
        </button>
        <button onClick={() => update(4, impact)}>Impact</button>
      </div>
      <div role="status" aria-atomic="true">
        {ms === impact && (
          <div className="actionNote">
            <b>
              {clear ? '✓' : '×'} {result} at {distance} cm.
            </b>{' '}
            {answer && `Your call was “${answer}”. `}
            {clear
              ? `You cleared the rim by ${distance - rim} cm.`
              : `You needed ${missing} more full step${missing === 1 ? '' : 's'} to clear the rim.`}
          </div>
        )}
      </div>
      <table className="fieldTable actionLog">
        <caption>Event log · time from warning</caption>
        <thead>
          <tr>
            <th>Time</th>
            <th>Event</th>
            <th>Center</th>
          </tr>
        </thead>
        <tbody>
          {events.map(([time, event], i) => (
            <tr key={i} data-now={ms === time}>
              <th scope="row">{time} ms</th>
              <td>{event}</td>
              <td>{ms >= time ? `${position(time)} cm` : 'Pending'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Try a 540 ms request from 102 cm. Then try 500 ms from 103 cm. Does the action still decide the
        outcome?
      </p>
    </>
  )
}
