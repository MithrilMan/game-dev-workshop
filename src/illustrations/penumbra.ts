import { dot, line, loop, pic, rect, text, B, O, W } from './ink'

// The bar lies halfway from floor to panel. Its 35 cm width hides 70 cm
// of the panel plane when seen from the probe, centered opposite the probe.
const offset = (p: number) => Math.round(p * 100)
function visible(x: number, width: number) {
  const half = width / 2
  const blocked = Math.max(0, Math.min(half, 35 - x) - Math.max(-half, -35 - x))
  return 1 - blocked / width
}
export const penumbra = pic(
  '20 cm panel',
  '120 cm panel',
  'The gray bar hangs halfway between the light and the floor. Move the white dot out of its shadow. The percentage tells you how much of the panel the dot can see. The strip below the dot shows that fraction along the floor.',
  (right, p) => {
    const x = offset(p),
      w = right ? 120 : 20
    const seen = visible(x, w)
    return (
      rect(120 - w / 2, 10, w, 6, O, 1) +
      loop(17, (i) => {
        const lamp = (i / 16 - 0.5) * w
        const hit = Math.abs(lamp + x) < 35
        return line(120 + lamp, 16, 120 + (hit ? (lamp + x) / 2 : x), hit ? 55 : 94, hit ? '#736570' : O, 1)
      }) +
      rect(102.5, 51, 35, 8, '#8894b5', 1) +
      line(11, 94, 229, 94, W, 1.4) +
      loop(219, (i) => {
        const v = visible(i - 109, w)
        return rect(10 + i, 97, 2, 10, 'hsl(35 95% ' + (10 + 65 * v) + '%)', 0)
      }) +
      dot(120 + x, 94, 6, B) +
      dot(120 + x, 94, 4, W) +
      text(120, 129, Math.round(100 * seen) + '% visible', W, 14)
    )
  },
  'Distance from center',
  (p) => offset(p) + ' cm',
  0,
)
