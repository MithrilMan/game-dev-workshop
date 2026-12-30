import { pic, line, dot, rect, text, C, O, W, D } from './ink'

const budget = 1000 / 60
const frameAt = (p: number) => 1 + Math.round(10 * p)
const fire = (frame: number) => frame >= 3 && frame <= 7
const cost = (frame: number, scale: number) => 8 + (fire(frame) ? 12 : 6) * scale ** 2

// Replay from the start on every scrub. Each decision sees only the preceding frame.
function frameScale(frame: number) {
  let tenths = 10
  for (let i = 1; i < frame; i++) {
    const last = cost(i, tenths / 10)
    if (last > budget) tenths = Math.max(8, tenths - 2)
    else if (last < 13) tenths = Math.min(10, tenths + 1)
  }
  return tenths / 10
}

// Sample the same little skyline at the centers of the chosen grid.
function sample(x: number, y: number, frame: number) {
  if (fire(frame)) {
    const u = x - 42,
      v = y - 10
    const radius = 6 + 2 * Math.sin((frame - 3) * 0.75)
    const d = Math.hypot(u, v) / radius + 0.2 * Math.cos(9 * Math.atan2(v, u) + frame)
    if (d < 0.5) return '#fff6b8'
    if (d < 0.78) return '#ffc343'
    if (d < 1) return '#ff672b'
    if (d < 1.16) return '#ac3131'
  }
  if (Math.hypot(x - 19, y - 5) < 3.2) return '#ffe0a2'
  if (y >= 16) return '#151c34'
  for (const center of [8, 24, 49]) {
    const dx = Math.abs(x - center)
    if (dx > 4) continue
    const top = center === 24 ? 9 : 6
    if (y >= top + 1 && y < top + 2 && dx < 4) return '#f6784c'
    if (y >= top + 1 && dx < 3.5) {
      if (y >= top + 4 && y < top + 7 && dx < 0.83) return '#ffde8a'
      return x < center ? '#544364' : '#2c2a48'
    }
    if (y >= top - 4 + 1.35 * dx) return '#201d35'
  }
  if (y > 13 + 2 * Math.cos(x)) return '#513658'
  return y < 8 ? '#29597f' : y < 11 ? '#61749b' : '#cb8d94'
}

function skyline(frame: number, scale: number) {
  const size = 3.6 / scale
  let image = '<g shape-rendering="crispEdges">'
  for (let row = 0; row < 20 * scale; row++) {
    const at = (col: number) => sample((col + 0.5) / scale, (row + 0.5) / scale, frame)
    let start = 0
    for (let col = 1; col <= 60 * scale; col++) {
      if (col === 60 * scale || at(col) !== at(start)) {
        image += rect(12 + start * size, 4 + row * size, (col - start) * size, size, at(start), 0)
        start = col
      }
    }
  }
  return image + '</g>' + dot(120, 40, 6, W, 1) + line(110, 40, 130, 40, W, 1) + line(120, 30, 120, 50, W, 1)
}

export const frameBudget = pic(
  'Always full size',
  'Dynamic resolution',
  'A flash appears in frames 3 to 7. Compare each time bar with the white 16.7 ms mark. When does the dynamic grid first shrink? These times come from a simple model.',
  (right, p) => {
    const frame = frameAt(p)
    const scale = right ? frameScale(frame) : 1
    const ms = cost(frame, scale)
    const shade = ms > budget ? O : C
    const mark = 12 + 10 * budget
    return (
      skyline(frame, scale) +
      text(58, 94, 60 * scale + ' × ' + 20 * scale, W, 13) +
      text(174, 94, Math.round(100 * scale) + '% scale', W, 13) +
      rect(12, 101, 216, 9, D, 1) +
      rect(12, 101, 10 * ms, 9, shade, 1) +
      line(mark, 98, mark, 114, W, 2) +
      text(65, 129, ms.toFixed(1) + ' ms', shade, 14) +
      text(mark, 129, ms > budget ? 'Over budget' : 'Fits', W, 12)
    )
  },
  'Frame',
  (p) => frameAt(p) + ' / 11',
  30,
)
