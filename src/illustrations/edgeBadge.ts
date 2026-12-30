import { B, C, S, W, dot, group, pic, rect, solid, text } from './ink'

const size = 96
const brightness = (level: number) => {
  const channel = Math.round(level * 2.55)
  return 'rgb(' + [channel, channel, channel].join(',') + ')'
}
function shield(x: number, y: number) {
  const radius = Math.hypot(x, y)
  if (radius > 43) return 10
  if (radius > 33.5) {
    const theta = (Math.round((Math.atan2(y, x) * 4) / Math.PI) * Math.PI) / 4
    return Math.hypot(x - 38 * Math.cos(theta), y - 38 * Math.sin(theta)) <= 2.7 ? 70 : 90
  }
  // Fold the ten sides of a five-pointed star onto one straight segment.
  const angle = Math.acos(Math.cos(5 * Math.atan2(x, -y))) / 5
  const along = radius * Math.cos(angle),
    across = radius * Math.sin(angle)
  const half = Math.PI / 5
  const slope = (28 - 12 * Math.cos(half)) / (12 * Math.sin(half))
  return along + slope * across <= 28 ? 70 : 30
}
function detect() {
  const image = Array.from({ length: size * size }, (_, i) =>
    shield((i % size) - 47.5, Math.floor(i / size) - 47.5),
  )
  const strength = image.map((value, i) =>
    Math.max(...[-1, 1, -size, size].map((step) => Math.abs(value - (image[i + step] ?? 10)))),
  )
  return { image, strength }
}

// Group horizontal runs into one path per level.
function paths(values: number[]) {
  const grouped = new Map<number, string>()
  for (let i = 0; i < values.length;) {
    const level = values[i],
      x = i % size
    let next = i + 1
    while (next % size && values[next] === level) next++
    if (level > 0)
      grouped.set(
        level,
        (grouped.get(level) ?? '') +
          'M' +
          x +
          ' ' +
          Math.floor(i / size) +
          'h' +
          (next - i) +
          'v1H' +
          x +
          'Z',
      )
    i = next
  }
  return Array.from(grouped)
}
function makeBadge() {
  const { image, strength } = detect()
  return { shades: paths(image), edges: paths(strength) }
}

let badge: ReturnType<typeof makeBadge> | undefined
const levels = ['Studs', 'Star', 'Inner rim', 'Outside']
export const edgeBadge = pic(
  'Brightness from 0 to 100',
  'Changes above the cutoff',
  'Compare a pixel with the four next to it. The largest difference wins. Start at zero and raise the cutoff. Which parts of the shield disappear first?',
  (mask, p) => {
    const { shades, edges } = (badge ??= makeBadge())
    const cutoff = Math.round(p * 100)
    const drawing = (mask ? edges : shades)
      .map(([v, d]) => (mask ? (v > cutoff ? solid(d, C) : '') : solid(d, brightness(v))))
      .join('')
    const key = mask
      ? levels
          .map((label, i) => {
            const change = (i + 1) * 20,
              y = 29 + i * 26
            const visible = change > cutoff
            return (
              dot(139, y - 4, 3.8, visible ? C : S, visible ? 0 : 1) +
              text(174, y, label, visible ? W : '#aaaec6', 11) +
              text(218, y, change, visible ? C : '#aaaec6', 12)
            )
          })
          .join('')
      : [
          ['Rim', 90],
          ['Studs', 70],
          ['Star', 70],
          ['Face', 30],
          ['Sky', 10],
        ]
          .map(([label, v], i) => {
            const y = 25 + i * 22
            return (
              rect(137, y - 10, 12, 12, W, 1) +
              rect(138, y - 9, 10, 10, brightness(+v), 0) +
              text(176, y, label, W, 12) +
              text(218, y, v, W, 12)
            )
          })
          .join('')
    return (
      rect(5, 10, 120, 120, B, 0) +
      group(5, 10, '<g shape-rendering="crispEdges">' + drawing + '</g>', 1.25) +
      (mask && cutoff >= 80 ? text(65, 74, 'No edges', W, 13) : '') +
      key
    )
  },
  'Cutoff',
  (p) => Math.round(p * 100) + ' pts',
  0,
)
