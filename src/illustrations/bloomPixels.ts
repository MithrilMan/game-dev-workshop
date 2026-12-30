import { pic, loop, text, rect, W, C } from './ink'

function pixelRow(y: number, values: number[]) {
  return loop(5, (i) => {
    const f = values[i]
    const b = Math.sqrt(f / (f + 0.6))
    const color = 'rgb(' + [12 + 53 * b, 20 + 231 * b, 38 + 216 * b].map(Math.round).join(',') + ')'
    return (
      rect(11 + i * 44, y, 42, 32, '#455878', 3) +
      rect(12 + i * 44, y + 1, 40, 30, color, 2) +
      text(32 + i * 44, y + 21, Number(f.toFixed(3)), b > 0.47 ? '#000' : '#fff', 12)
    )
  })
}
const cutoff = (p: number) => 4 * p
export const bloomPixels = pic(
  'Pick out the excess',
  'Blur it and add it back',
  'One bright pixel sits between four black ones. Follow the pixel just to its right. How much does it gain as you lower Threshold? The numbers show one color channel before display.',
  (filtered, p) => {
    const excess = 4 - cutoff(p)
    const source = [0, 0, 4, 0, 0]
    const glow = [0.1, 0.2, 0.4, 0.2, 0.1].map((weight) => weight * excess)
    return (
      text(120, 18, filtered ? 'Blurred excess' : 'Original image', W, 13) +
      pixelRow(26, filtered ? glow : source) +
      text(120, 86, filtered ? 'Final image' : 'Above ' + cutoff(p).toFixed(2), C, 13) +
      pixelRow(94, filtered ? glow.map((v, i) => source[i] + v) : [0, 0, excess, 0, 0])
    )
  },
  'Threshold',
  (p) => cutoff(p).toFixed(2),
  50,
)
