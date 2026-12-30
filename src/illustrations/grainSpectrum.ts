import { samples, spectrum } from './samplePattern'
import { pic, loop, text, line, rect, O, W, S, C } from './ink'

const band = (p: number) => Math.round(p * 11)
const series: number[][] = []
export const grainSpectrum = pic(
  'Random dots',
  'Best of 42',
  'Both charts use 120 dots. Move from broad patches on the left of each chart to fine grain on the right. Taller bars mean more variation at that scale. The dashed line marks the average expected from random dots.',
  (best, p) => {
    const count = best ? 42 : 1
    const values = (series[count] ??= spectrum(samples(120, count)))
    const i = band(p)
    return (
      text(120, 17, 'Band ' + (i + 1) + '   ·   Power ' + values[i].toFixed(2), O, 13) +
      line(24, 105, 234, 105, S, 1) +
      text(12, 109, 0, W, 11) +
      text(12, 59, 1, W, 11) +
      loop(12, (j) => rect(26 + j * 17.4, 105 - 50 * values[j], 13.8, 50 * values[j], i === j ? O : C, 1)) +
      '<path d="M24 55H234" stroke="#1b3148" stroke-width="2.6" stroke-dasharray="4 3"/>' +
      '<path d="M24 55H234" stroke="white" stroke-width="1" stroke-dasharray="4 3"/>' +
      text(64, 127, 'Broad patches', W, 11) +
      text(203, 127, 'Fine grain', W, 11)
    )
  },
  'Frequency band',
  (p) => String(1 + band(p)),
  0,
)
