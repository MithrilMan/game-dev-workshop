import { arrow, cos, dot, line, loop, pic, rect, sin, text, W, O } from './ink'

// Front section through a nine-direction fan. The six open samples are
// symmetric about +30° on one side and -30° on the other.
const degree = Math.PI / 180
function tint(angle: number, p: number) {
  const mix = Math.max(-1, Math.min(1, 2 * sin(angle * degree))) * (1 - 2 * p)
  const color = [175 + 80 * mix, 186 - 18 * mix, 172 - 84 * mix].map(Math.round)
  return 'rgb(' + color + ')'
}

export const skyDirection = pic(
  'Wall on the left',
  'Wall on the right',
  'Both stones see six of the nine sky directions. Follow the arrow to the sky color used for the stone below it. Swap the warm and cool sides of the sky. Which arrows move?',
  (right, p) => {
    const sign = right ? -1 : 1
    const warm = (0.5 - p) * sign
    const angle = 30 * sign
    const sky = loop(60, (i) => {
      const a = i * 3 - 88.5
      return line(
        120 + 76 * sin(a * degree),
        93 - 76 * cos(a * degree),
        120 + 88 * sin(a * degree),
        93 - 88 * cos(a * degree),
        tint(a, p),
        5,
      )
    })
    const rays = loop(9, (i) => {
      const a = (i - 4) * 20 * degree
      const clear = a * sign > -30 * degree
      const r = clear ? 70 : 32 / Math.abs(sin(a))
      const x = 120 + r * sin(a),
        y = 93 - r * cos(a)
      return (
        line(120, 93, x, y, clear ? '#759cb1' : '#ef8487', 1.65) +
        dot(x, y, clear ? 2.3 : 2.9, clear ? W : '#ef8487')
      )
    })
    return (
      rect(0, 0, 240, 140, '#101725') +
      sky +
      rect(right ? 152 : 74, 44, 14, 50, '#647092') +
      rays +
      arrow(120, 93, 120 + 75 * sin(angle * degree), 93 - 75 * cos(angle * degree), O, 3) +
      dot(120, 93, 3, W) +
      rect(44, 98, 152, 16, tint(angle, p)) +
      text(120, 131, warm === 0 ? 'Neutral stone' : warm > 0 ? 'Warm stone' : 'Cool stone', W, 13)
    )
  },
  'Sky colors',
  (p) => (p === 0.5 ? 'Even sky' : p < 0.5 ? 'Warmer right' : 'Warmer left'),
  0,
)
