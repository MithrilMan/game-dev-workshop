import { arrow, cos, dot, loop, path, pic, rect, sin, solid, text, C, O, W } from './ink'

const count = (p: number) => 1 + Math.round(5 * p)
const point = (angle: number) => [93 + 78 * sin(angle), 105 - 78 * cos(angle)]
export const bevelProfile = pic(
  'One flat cut',
  'Adjustable profile',
  'Imagine slicing across the edge. The cyan dots mark where the cut starts and ends. The gold arrows point straight out of the new faces. Add segments and watch which way they point.',
  (adjust, p) => {
    const n = adjust ? count(p) : 1
    const step = Math.PI / (2 * n)
    const profile = loop(n + 1, (i) => 'L' + point(i * step).join(' '))
    const arrows = loop(n, (i) => {
      const a = (i + 0.5) * step
      const x = 93 + 78 * cos(0.5 * step) * sin(a),
        y = 105 - 78 * cos(0.5 * step) * cos(a)
      return arrow(x, y, x + 22 * sin(a), y - 22 * cos(a), O, 2.2)
    })
    return (
      rect(0, 0, 240, 140, '#101725') +
      solid('M20 124V27H93' + profile + 'V124Z', '#384d82') +
      '<path d="M93 27H171V105" stroke="#7186ab" stroke-width="1.25" fill="none" stroke-dasharray="3 4"/>' +
      path('M20 27H93' + profile + 'V124', '#8ebaf6', 3) +
      arrows +
      loop(n + 1, (i) => {
        const [x, y] = point(i * step)
        return dot(x, y, i === 0 || i === n ? 4 : 2.6, i === 0 || i === n ? C : W)
      }) +
      text(72, 103, n === 1 ? '1 face' : n + ' faces', W, 14)
    )
  },
  'Segments',
  (p) => String(count(p)),
  60,
)
