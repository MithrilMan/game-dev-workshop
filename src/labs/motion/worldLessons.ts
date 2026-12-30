import type { Lesson } from '../contract'
import { exercise as lab, pct } from './axes'
export const worldLessons: Record<number, Lesson> = {
  192: lab(
    ['Strike offset', -54, 54, 33, ' cm'],
    ['After impact', 0, 740, 475, ' ms'],
    'Aim the horizontal impulse through the center, then hit above or below it. The crate’s center follows the same arc while the marked corner changes direction.',
    'A fixed impulse sets linear speed. Its moment about the center sets angular speed using rectangular inertia. Gravity then drives free flight with no drag or ground contact in this interval.',
  ),
  193: {
    controls: [
      ['Flight time', 0, 1600, 390, ' ms'],
      ['Cone half-angle', 15, 90, 45, '°'],
    ],
    observation: 'Press Play and follow the blue band around the vase. Use the ring on the floor to judge how far the painted pieces travel. Widen the launch cone and play again.',
    method: 'The vase comes apart along prepared seams. Smaller chips appear at the break. Each piece follows a gravity arc with a chosen spin and landing pose. Pieces can overlap because they never collide with each other. Only the small chips expire. Counts include pieces outside the frame.',
    cycle: { axis: 0, milliseconds: 3800, once: true },
  },
  195: lab(
    ['Wind phase', 0, 230, 102, '°'],
    pct('Tip motion', 74),
    'Follow the red rest markers at the tips of the reeds. Scrub the gust and check the roots against the stone ledge. The blade tips move beyond their original locations.',
    'The vertex shader applies a world-space displacement scaled by a per-vertex height weight. CPU positions and collision data stay unchanged. This mirrors a material operation without using an Unreal runtime.',
  ),
  199: lab(
    ['Scout X', -230, 230, 72, ' cm'],
    ['Scout range', 0, 240, 158, ' cm'],
    'Move the amber scout behind the barricade. Compare amber-only cells with the white overlap. Set range to zero to withdraw the scout’s contribution.',
    'Two cell masks test distance and visibility against a wall before forming a union. Cyan belongs to the first scout. This board stores no exploration history.',
  ),
  200: lab(
    ['Runner X', -245, 245, 18, ' cm'],
    pct('Wall fade', 77),
    'Slide the gold sight across a pier. Only that pier fades. At zero fade it hides the runner. Orbit to see the dotted sight line from the side.',
    'The gameplay ray stays fixed along the depth axis even when you rotate the preview. It tests the runner’s center, so a shoulder can still be hidden. Overlapping translucent faces accumulate opacity.',
  ),
  201: lab(
    pct('Opacity', 50),
    ['Cell size', 1, 14, 11, ' px'],
    'Look for blue squares over the moon and over the red shield. Lower Opacity to 25%. Do those squares get paler, or do some disappear?',
    'The left gate blends blue with the scene at every pixel. The right shader rounds the target coverage to a whole number of squares in a repeating four by four pattern. It discards the rest and writes solid color and depth where the gate remains. Cell size uses pixels of the rendered image, which the browser may resize. The pattern stays on the screen when the camera moves. This example never combines frames.',
  ),
  203: lab(
    ['Door position', -175, 175, -26, ' cm'],
    ['Door width', 60, 245, 174, ' cm'],
    'Move the arch from side to side. The distant sun and spires stay fixed while the opening reveals a different part of the view.',
    'One mesh writes stencil ID 1 with color and depth writes disabled. A second draw tests for equality before shading the landscape. This is a real one-value stencil mask without recursive portal cameras.',
  ),
}
