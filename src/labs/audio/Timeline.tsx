import { useMemo } from 'react'
import { boundary, db, gainAt } from './timing'
type Props = { music: boolean; time: number; amount: number; ms: number }
const teal = '#68e5d6',
  gold = '#ffc16a',
  white = '#eaf3ff'
export function Timeline({ music, time, amount, ms }: Props) {
  const reply = boundary(time, amount)
  const x = (t: number) => 24 + (t * 352) / (music ? 6000 : 1600)
  const y = (t: number) => 64 - db(gainAt(t, time, amount)) * 3
  const curve = useMemo(
    () =>
      music
        ? ''
        : Array.from({ length: 801 }, (_, i) => (i ? 'L' : 'M') + x(i * 2) + ' ' + y(i * 2)).join(''),
    [music, time, amount],
  )
  const playhead = x(ms)
  return (
    <svg
      className="gateScore"
      role="img"
      aria-label={
        music
          ? 'Beat grid with lock request and quantized reply. Timing follows in the table.'
          : 'Machinery gain in decibels with latch strikes and slam. Timing follows in the table.'
      }
      viewBox="0 0 400 184"
    >
      <g fill={white} fontSize={13} fontWeight={600}>
        {music ? (
          <>
            <text x="20" y="23">
              4/4 · 120 BPM
            </text>
            <text x="380" textAnchor="end" y="23" fill={teal}>
              Wait {reply - time} ms
            </text>
            {Array.from({ length: 13 }, (_, i) => (
              <g key={i} transform={'translate(' + x(i * 500) + ' 0)'}>
                <path d="M0 39V143" stroke={i % 4 ? '#354055' : '#869ab5'} strokeWidth={i % 4 ? 1 : 2} />
                {i < 12 && (
                  <>
                    <rect
                      x="3"
                      y={i % 4 ? 110 : 88}
                      width="12"
                      height={i % 4 ? 13 : 35}
                      rx="2"
                      fill={i % 4 ? '#617494' : '#e7eefe'}
                    />
                    <text x="9" y="139" textAnchor="middle" fontSize="11">
                      {(i % 4) + 1}
                    </text>
                  </>
                )}
                {i % 4 === 0 && (
                  <text x="0" y="166" textAnchor="middle">
                    {i / 2}s
                  </text>
                )}
              </g>
            ))}
            <path d={'M' + x(time) + ' 61H' + x(reply)} stroke={teal} strokeWidth="4" />
            <path d={'M' + x(time) + ' 43V122'} stroke={gold} strokeWidth="2" />
            <path d={'M' + x(time) + ' 36l7 7-7 7-7-7Z'} fill={gold} />
            <path d={'M' + x(reply) + ' 61V122'} stroke={teal} strokeDasharray="3 2" strokeWidth="2" />
            <circle cx={x(reply)} cy="61" r="6" fill={teal} />
          </>
        ) : (
          <>
            <text x="18" y="23" fill={teal}>
              Motor gain
            </text>
            <text x="382" y="23" fill={gold} textAnchor="end">
              Clicks · 500–580 ms
            </text>
            {[0, 12, 24].map((d) => (
              <g key={d}>
                <path d={'M24 ' + (64 + 3 * d) + 'H376'} stroke="#475770" strokeDasharray="4 3" />
                <text x="26" y={59 + 3 * d}>
                  {-d} dB
                </text>
              </g>
            ))}
            <rect x={x(500)} y="40" width={x(580) - x(500)} height="103" fill={gold} opacity=".22" />
            {[500, 550].map((t) => (
              <path key={t} d={'M' + x(t) + ' 45v93'} stroke={gold} strokeWidth="3" />
            ))}
            <path d={'M' + x(1000) + ' 52v86'} stroke="#ff899c" strokeWidth="4" />
            <text x={x(1000)} textAnchor="middle" y="45" fill="#ff99a7">
              Slam
            </text>
            <path d={curve} stroke={teal} strokeWidth="3" fill="none" />
            {[0, 400, 1000, 1600].map((t) => (
              <text key={t} x={t === 1600 ? 392 : x(t)} y="166" textAnchor={t === 1600 ? 'end' : 'middle'}>
                {t} ms
              </text>
            ))}
          </>
        )}
        {ms >= 0 && (
          <path className="gateCursor" d={'M' + playhead + ' 32V148'} stroke="white" strokeWidth="2" />
        )}
      </g>
    </svg>
  )
}
