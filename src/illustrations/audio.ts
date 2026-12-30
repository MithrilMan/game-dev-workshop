import { pic, loop, rect, C, O, W, S } from './ink'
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
const cutDb = (p: number) => Number((p * 24).toFixed(1))
export const audioPlates = {
  290: pic(
    'Lower the whole mix',
    'Lower the motor alone',
    'Compare the latch and motor from 500 to 580 ms. Each bar starts at −54 dBFS and ends at the measured level of one track. A longer bar means a stronger signal.',
    (motorOnly, p) => {
      // RMS of the unattenuated stems over samples [24000, 27840), before playback volume.
      const cut = cutDb(p)
      const latch = -26.1 - (motorOnly ? 0 : cut)
      const motor = -19.3 - cut
      const gap = latch - motor
      const meter = (y: number, name: string, level: number, tint: string) =>
        label(33, y, name, tint) +
        label(182, y, level.toFixed(1) + ' dBFS') +
        rect(14, y + 7, 212, 12, '#364057') +
        rect(14, y + 7, ((level + 54) * 212) / 54, 12, tint)
      return (
        rect(0, 0, 240, 140, '#121827') +
        meter(22, 'Motor', motor, C) +
        meter(68, 'Latch', latch, O) +
        label(
          120,
          119,
          'Latch ' + Math.abs(gap).toFixed(1) + ' dB ' + (gap > 0 ? 'above' : 'below') + ' motor',
        )
      )
    },
    'Cut during clicks',
    (p) => cutDb(p) + ' dB',
    50,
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
