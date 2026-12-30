import { dot, grid, line, path, pic, rect, text, W } from './ink'

const bars = [20, 45, 70, 95, 145, 170, 195, 220]
const sample = (p: number) => 20 + 200 * p
const shaded = (p: number) => bars.some((x) => Math.abs(x - sample(p)) < 4)

// The horizontal inspection line goes through the open center of the diamond.
// At either corner the diagonal rails meet a vertical one.
export const gateMap = pic(
  'Stored sunlight',
  'Light on the tiles',
  'Look straight down at the paving. Slide the ring from the opening in the diamond onto a bar. Both pictures mark the same spot on the ground.',
  (tiles, p) => {
    const x = sample(p)
    const ink = tiles ? '#241732' : '#17172b'
    const bg = tiles
      ? rect(0, 0, 240, 106, '#936452') +
        grid(9, 5, (i, j) => rect(i * 30 - 14, j * 21 + 1, 28, 19, (i + j) % 3 ? '#ffc981' : '#efad6b', 1))
      : rect(0, 0, 240, 106, '#f8f6e8')
    const result = shaded(p)
      ? tiles
        ? 'Tile in shade'
        : 'Sun blocked'
      : tiles
        ? 'Sunlit tile'
        : 'Sun reaches floor'
    return (
      bg +
      (tiles ? '<g opacity=".81">' : '<g>') +
      bars.map((v) => line(v, 8, v, 97, ink, 8)).join('') +
      path('M20 11H220M20 94H220M120 11V23L95 52L120 81L145 52L120 23M120 81V94', ink, 5) +
      '</g>' +
      dot(x, 52, 1.6, '#28fafa') +
      dot(x, 52, 10, '#08213c', 5) +
      dot(x, 52, 10, '#28fafa', 2) +
      rect(0, 106, 240, 34, '#111727') +
      text(120, 128, result, W, 14)
    )
  },
  'Point on the floor',
  (p) => (shaded(p) ? 'In shade' : 'In sun'),
  50,
)
