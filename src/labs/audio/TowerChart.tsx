import { allocate, alarmTime, duration, pattern } from './towerPlan'
const ice = '#6ce7da',
  amber = '#ffc268',
  pale = '#edf4ff',
  red = '#ff96a2'
type Props = { setting: number; rule: number; ms: number }
function Cursor({ x }: { x: number }) {
  return <path className="gateCursor" d={'M' + x + ' 34v137'} stroke="white" strokeWidth="2" />
}
export function Voices({ setting, rule, ms }: Props) {
  const voices = allocate(setting, rule)
  const x = (t: number) => 96 + (t * 320) / duration
  return (
    <svg
      viewBox="0 0 432 202"
      className="gateScore towerScore"
      role="img"
      aria-label="Voice assignments over time. Solid bars show playback. Crosses mark rejected requests. Details in the event table."
    >
      <g fontSize="13" fill={pale} fontWeight="600">
        <text x="15" y="23">
          Voice limit · {setting}
        </text>
        <text x="416" y="23" textAnchor="end" fill={amber}>
          Bell request · 800 ms
        </text>
        <path d="M96 35V167 M416 35V167" stroke="#51617e" />
        <path d={'M' + x(alarmTime) + ' 34V171'} stroke={amber} strokeDasharray="3 3" />
        {voices.map((v, i) => {
          const y = 43 + i * 44
          return (
            <g key={v.name}>
              <text x="15" y={y + 19}>
                {v.name}
              </text>
              <path d={'M96 ' + (y + 14) + 'h320'} stroke="#384765" />
              {v.slot < 0 ? (
                <g fill={red}>
                  <path
                    d={'M' + x(v.start) + ' ' + (y + 6) + 'l16 16m0-16l-16 16'}
                    stroke={red}
                    strokeWidth="3"
                  />
                  <text x={x(v.start) + 24} y={y + 19}>
                    Rejected
                  </text>
                </g>
              ) : (
                <>
                  <rect
                    x={x(v.start)}
                    y={y}
                    width={x(v.until) - x(v.start)}
                    height="29"
                    fill={i === 2 ? amber : ice}
                    rx="5"
                  />
                  <text fill="#0c2531" x={x(v.start) + 9} y={y + 19}>
                    Slot {v.slot + 1}
                  </text>
                  {v.until < duration && (
                    <text x={x(v.until) + 10} y={y + 19} fill={red}>
                      Stopped
                    </text>
                  )}
                </>
              )}
            </g>
          )
        })}
        {[
          [0, '0'],
          [250, '250'],
          [800, '800'],
          [1600, '1,600 ms'],
        ].map(([t, label]) => (
          <text key={t} x={x(+t)} y={189} textAnchor={t === 1600 ? 'end' : 'middle'}>
            {label}
          </text>
        ))}
        {ms >= 0 && <Cursor x={x(ms)} />}
      </g>
    </svg>
  )
}
export function LayerGrid({ setting, rule, ms }: Props) {
  const { entry, strokes } = pattern(setting, rule)
  const x = (i: number) => 80 + i * 28
  return (
    <svg
      viewBox="0 0 432 202"
      className="gateScore towerScore"
      role="img"
      aria-label="Twelve beats. Upper row is strings, lower row is drum. Tall blocks mark accents. Dashes mark silent beats. Details in the event table."
    >
      <g fill={pale} fontSize={13} fontWeight="600">
        <text x="12" y="22">
          4/4 · 120 BPM
        </text>
        <text x="414" y="22" textAnchor="end" fill={amber}>
          Return · {entry / 2} s
        </text>
        <text x="10" y="91">
          Strings
        </text>
        <text x="10" y="149">
          Drum
        </text>
        {strokes.map((stroke, i) => (
          <g key={i} transform={'translate(' + x(i) + ' 0)'}>
            <path d="M0 37V170" stroke={i % 4 ? '#31415a' : '#8996ae'} />
            <text x="14" y="51" textAnchor="middle">
              {(i % 4) + 1}
            </text>
            <rect
              x="4"
              y={i % 4 ? 78 : 60}
              width="20"
              height={i % 4 ? 19 : 37}
              rx="4"
              fill={ice}
              opacity={i % 4 ? 0.66 : 1}
            />
            {stroke ? (
              <rect
                x="4"
                y={stroke === 1 ? 114 : stroke === 3 ? 131 : 141}
                width="20"
                height={stroke === 1 ? 42 : stroke === 3 ? 25 : 15}
                rx="4"
                fill={amber}
                opacity={stroke === 1 ? 1 : 0.75}
              />
            ) : (
              <text x="14" y="151" textAnchor="middle" fill="#c6d1e4">
                –
              </text>
            )}
          </g>
        ))}
        <path d={'M' + x(entry) + ' 104v61'} stroke={amber} strokeWidth="2" />
        <path d={'M' + (x(entry) - 5) + ' 103h10l-5 8Z'} fill={amber} />
        {[0, 4, 8, 12].map((i) => (
          <text x={x(i)} key={i} y="187" textAnchor="middle">
            {i / 2}s
          </text>
        ))}
        {ms >= 0 && <Cursor x={x(ms / 500)} />}
      </g>
    </svg>
  )
}
