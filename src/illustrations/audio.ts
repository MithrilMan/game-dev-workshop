import { pic, loop, C, O, W, S } from './ink'
const label = (x: number, y: number, t: string, fill = W) =>
  '<text x="' +
  x +
  '" y="' +
  y +
  '" font-size="12" font-weight="600" text-anchor="middle" fill="' +
  fill +
  '">' +
  t +
  '</text>'
export const audioPlates = {
  290: pic(
    'A · Late cut',
    'B · Early cut',
    'The two strikes stay put. Only the early cut lowers the motor throughout the gold window. Time runs left to right from 400 to 1,000 ms.',
    (early) => {
      const x = early ? 43 : 113
      return (
        '<rect width="240" height="140" fill="#121827"/><rect x="50" width="28" height="109" fill="#ffbf5526"/>' +
        label(64, 18, 'Clicks', O) +
        label(171, 18, 'Motor gain', C) +
        '<path d="M50 25v79 M67.5 25v79" stroke="' +
        O +
        '" stroke-width="3"/><path d="M15 46H225 M15 94H225" stroke="' +
        S +
        '" stroke-dasharray="3 4"/>' +
        '<path d="M15 46H' +
        x +
        'l7 48h35l42 -48H225" stroke="' +
        C +
        '" stroke-width="3" fill="none"/>' +
        label(195, 40, '0 dB') +
        label(195, 88, '−12 dB') +
        label(64, 125, '500–580 ms', O) +
        label(168, 125, early ? 'Inside dip' : 'Before dip')
      )
    },
  ),
  291: pic(
    'A · Next beat',
    'B · Next bar',
    'Between 2 and 4 seconds the same request has two possible waits. Tall lines are downbeats. The short lines divide this bar into four beats.',
    (bar) => {
      const x = bar ? 210 : 75
      return (
        '<rect width="240" height="140" fill="#121827"/>' +
        loop(
          5,
          (i) =>
            '<path d="M' +
            (30 + i * 45) +
            ' 100v-' +
            (i % 4 ? 26 : 48) +
            '" stroke="' +
            S +
            '" stroke-width="' +
            (i % 4 ? 1 : 3) +
            '"/>',
        ) +
        label(81, 18, 'Lock · 2,125 ms', O) +
        '<path d="M41.25 24V102" stroke="' +
        O +
        '" stroke-width="2"/>' +
        '<path d="M41.25 62H' +
        x +
        'V100" fill="none" stroke="' +
        C +
        '" stroke-width="3"/><circle cx="' +
        x +
        '" cy="62" r="5" fill="' +
        C +
        '"/>' +
        label(125, 46, bar ? 'Wait 1,875 ms' : 'Wait 375 ms', C) +
        label(30, 121, '2 s') +
        label(75, 121, '2.5') +
        label(120, 121, '3') +
        label(165, 121, '3.5') +
        label(210, 121, '4 s')
      )
    },
  ),
}
