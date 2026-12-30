import { directRGB } from '../labs/motion/beam'
import { pic, rect, dot, group, arrow, text, loop, alpha, solid, W, O } from './ink'

const path = (p: number) => Math.round(8 + p * 77)
export const routes = pic(
  'Straight to the camera',
  'Turned toward the camera',
  'Trace the light from the left. The camera can see a ray that stays on course or one that reaches it after a turn. In the first picture, the bars give the share that arrived directly. In the second, follow one possible detour.',
  (right, p) => {
    const km = path(p)
    const rgb = directRGB(km, 15)
    const red = '#ff8984',
      blue = '#7dbfff'
    const x = 200 - 164 * Math.sqrt(km / 85)
    const y = 64
    const hit = 200 - (200 - x) * 0.47
    return (
      rect(0, 0, 240, 140, '#101d36', 0) +
      alpha(0.22, rect(x, 8, 212 - x, 78, '#355e99', 5)) +
      dot(x - 10, y, 10, '#fff5cf') +
      group(
        197,
        64,
        rect(4, -9, 26, 18, W, 3) + solid('M6 -3L-3 -10V10L6 3Z', W),
        1,
        right ? (Math.atan2(41, 197 - hit) * 180) / Math.PI : 0,
      ) +
      (right
        ? arrow(x, y, hit, 23, blue, 3) +
          dot(hit, 23, 4, W) +
          arrow(hit, 23, 192, 64 - 205 / (197 - hit), blue, 3) +
          text(120, 115, 'Scattered once', blue, 14)
        : loop(3, (i) => {
            const color = [red, '#8fe099', blue][i]
            const v = rgb[i]
            return (
              alpha(0.3 + 0.7 * v, arrow(x, y - 6 + 6 * i, 190, y - 6 + 6 * i, color, 2)) +
              text(41 + 79 * i, 103, 'RGB'[i] + ' ' + (100 * v).toFixed(1) + '%', color, 12) +
              rect(9 + 79 * i, 113, 63, 7, '#3c4867') +
              rect(9 + 79 * i, 113, 63 * v, 7, color)
            )
          }) + arrow(hit, 70, hit - 8, 86, blue, 1.8)) +
      (!right ? text(120, 32, 'Direct light', O, 14) : '')
    )
  },
  'Air path',
  (p) => path(p) + ' km',
  100,
)
