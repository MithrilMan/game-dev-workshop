import { alpha, dot, group, loop, line, oval, pic, text, W } from './ink'

function patch(degrees: number) {
  const marks = loop(35, (i) => {
    const x = (i - 17) * 2.8
    const y = Math.sqrt(50 * 50 - x * x)
    return line(x, -y, x, y, '#221c2f', 1.1) + line(x + 0.8, -y, x + 0.8, y, '#ffdea6', 0.4)
  })
  const glint = loop(30, (i) => {
    const r = 1 - i / 31
    return alpha(0.04 + i * 0.002, oval(0, 0, 49 * r, 16 * r, i > 13 ? '#fffce7' : '#ffc775'))
  })
  return (
    dot(120, 60, 54, '#deb67b') +
    dot(120, 60, 52, '#172436') +
    dot(120, 60, 50, '#706c78') +
    group(120, 60, alpha(0.75, marks) + glint, 1, degrees) +
    text(120, 133, 'Grain turned ' + degrees + '°', W, 13)
  )
}

export const grain = pic(
  'Original grain',
  'Turn the grain',
  'Imagine brushing a small patch of metal in straight lines. Turn just the patch on the right, keeping the lamp still. Follow the long ends of the glow across the scratches.',
  (right, p) => patch(right ? Math.round(p * 90) : 0),
  'Rotation',
  (p) => Math.round(p * 90) + '°',
  100,
)
