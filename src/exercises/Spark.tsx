import type { ExerciseProps } from './types'
const inside = (mm: number) => mm >= 45 && mm <= 55
const ticks = (step: number) => Array.from({ length: 40 / step + 1 }, (_, i) => i * step)
const entry = 45 / 5
const x = (time: number) => 30 + time * 11
export default function Spark({ controls, values: [sampling, swap, n] }: ExerciseProps) {
  const step = [20, 10, 8][sampling]
  const times = ticks(step)
  const hit = times.find((t) => inside(5 * t))
  const report = times.find((t) => t >= entry)!
  const delivery = swap ? [0, 20, 10, 30, 40] : ticks(10)
  const arrivals = delivery.map((t, i) => ({ t, newest: Math.max(...delivery.slice(0, i + 1)) }))
  const { t, newest } = arrivals[n - 1]
  const displayed = (t: number) => t * 5 + ' mm · ' + (inside(5 * t) ? 'inside' : 'outside')
  return (
    <>
      <svg
        viewBox="0 0 500 170"
        className="fieldPlot"
        role="img"
        aria-label={
          'The plate spans 45 to 55 mm. Sample positions in mm: ' + times.map((t) => t * 5).join(', ')
        }
      >
        <rect x={x(9)} y="32" width={22} height="115" fill="#ae86ff" opacity=".55" />
        <g fill="#e7edff" fontSize="21" textAnchor="middle">
          <text x="140" y="23">
            Plate · 45–55 mm
          </text>
          <text x="338" y="55">
            Sample every {step} ms
          </text>
          <path d="M30 78H470M30 121H470" stroke="#859abe" strokeWidth="2" />
          {times.map((t) => (
            <g key={t}>
              <circle
                cx={x(t)}
                cy="78"
                r="7"
                stroke="#fff"
                strokeWidth="2"
                fill={inside(5 * t) ? '#ffb165' : '#0e2036'}
              />
              <text x={x(t)} y="103">
                {5 * t}
              </text>
            </g>
          ))}
          <path d={'M30 121H' + x(9)} stroke="#59e5d6" strokeWidth="5" />
          <path d={'M' + x(9) + ' 111l10 10-10 10-10-10z'} fill="#59e5d6" />
          <text x="142" y="162">
            Sweep · 9 ms
          </text>
          <text x="435" y="145">
            200 mm
          </text>
        </g>
      </svg>
      <p role="status">
        Sample test · {hit ? 'inside at ' + hit + ' ms' : 'no hit'}. Sweep · entered at 9 ms, reported at{' '}
        {report} ms.
      </p>
      <div className="fieldControls">{controls[0]}</div>
      <details>
        <summary>Compare all step lengths</summary>
        <table className="fieldTable">
          <thead>
            <tr>
              <th>Step</th>
              <th>Inside</th>
              <th>Entry</th>
              <th>Reported</th>
            </tr>
          </thead>
          <tbody>
            {[20, 10, 8].map((d) => (
              <tr key={d} aria-current={d === step}>
                <td>{d} ms</td>
                <td>
                  {ticks(d).find((t) => inside(t * 5)) ?? 'Miss'}
                  {d === 10 ? ' ms' : ''}
                </td>
                <td>9 ms</td>
                <td>{Math.ceil(entry / d) * d} ms</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <h3>Replay · fixed 10 ms simulation</h3>
      <p>
        Arrival {n} of 5 carries time {t} ms. Which policy lets a late packet rewind the spark?
      </p>
      <svg
        viewBox="0 0 500 164"
        className="fieldPlot"
        role="img"
        aria-label={'Every arrival shows ' + displayed(t) + '. Newer only shows ' + displayed(newest)}
      >
        <rect x={x(9)} width="22" height="164" fill="#ae86ff" opacity=".55" />
        {[t, newest].map((time, i) => (
          <g key={i} transform={'translate(0 ' + i * 79 + ')'}>
            <text x="22" y="27" fontSize="21" fill="#fff">
              {i ? 'Newer only' : 'Apply all'} · {displayed(time)}
            </text>
            <path d="M30 56H470" stroke="#859abe" strokeWidth="2" />
            {i ? (
              <rect x={x(time) - 9} y="47" width="18" height="18" fill="#58e2cd" />
            ) : (
              <circle cx={x(time)} cy="56" r="10" fill="#ffc676" />
            )}
          </g>
        ))}
      </svg>
      <p role="status">
        First swept entry on both displays · {t >= entry ? '9 ms' : 'not yet reached'}. The shaded band marks
        the plate.
      </p>
      <div className="fieldControls">{controls.slice(1)}</div>
      <table className="fieldTable">
        <caption>Simulation time applied by each display (ms)</caption>
        <thead>
          <tr>
            <th>Arrival</th>
            <th>Received</th>
            <th>Apply all</th>
            <th>Newer only</th>
          </tr>
        </thead>
        <tbody>
          {arrivals.map(({ t, newest }, i) => (
            <tr key={i} aria-current={i === n - 1}>
              <th>{i + 1}</th>
              <td>{t}</td>
              {[t, newest].map((v, k) => (
                <td key={k}>
                  {v} · {inside(5 * v) ? 'in' : 'out'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
