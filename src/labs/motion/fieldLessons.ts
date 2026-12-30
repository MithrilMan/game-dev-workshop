import type { Lesson } from '../contract'
import { exercise as lab } from './axes'
export const fieldLessons: Record<number, Lesson> = {
  175: lab(
    ['Swirl', -100, 100, 62, '%'],
    ['Grid columns', 4, 19, 10, ''],
    'Follow the gold tracks from left to right. At zero swirl all paths are straight. Reverse the swirl to bend them the other way. A coarser grid also changes their route.',
    'A sampled velocity grid guides a set of tracers using bilinear interpolation. This exercise sets velocity directly. It does not integrate a force or solve for pressure.',
  ),
  176: {
    controls: [
      ['Noise scale', 1, 5, 2, ''],
      ['Trace time', 0, 52, 30, ' steps'],
    ],
    observation: 'Press Play and follow the yellow rings. On the left the marked dot travels downhill. On the right it follows a contour. The counters tell you how many squares still contain at least one white dot.',
    method: 'Both views start with 256 dots on the same map of twelve waves. JavaScript computes the slope and traces each path with small midpoint steps. The map repeats across the edges. Trails show up to 18 recent steps. The count measures coverage by dots, so it can’t prove that an area stays constant.',
    cycle: { axis: 1, milliseconds: 4100, once: true },
  },
  177: lab(
    ['Octaves', 1, 6, 4, ''],
    ['Persistence', 12, 72, 48, '%'],
    'The left ridge uses one octave. Add smaller details to the same terrain on the right, then change how much each successive layer contributes.',
    'A two-dimensional gradient lattice with a quintic fade displaces a finite mesh. Frequencies double with each octave. Small waves eventually become undersampled.',
  ),
  178: lab(
    ['Seed drift', -100, 100, 20, '%'],
    ['Crack width', 1, 20, 7, '%'],
    'Follow the gold seed as it moves. The nearest region changes shape and a bright seam appears where two distances agree.',
    'A fragment shader searches a fixed set of twelve sites, tracks the nearest two distances and shades their difference. Seam width in this metric varies with direction.',
  ),
  179: lab(
    ['Sample count', 24, 240, 120, ''],
    ['Candidates', 1, 42, 42, ''],
    'Look at the blue patches below each set of dots. They show the density after the same blur. Drop Candidates to one and watch the two sides match.',
    'For each new dot on the right, we try several random positions and keep the one farthest from its nearest neighbor. The tile wraps. A Gaussian blur with a standard deviation of 8% of the tile height gives the local density. The percentage measures its standard deviation relative to the mean, before coloring.',
  ),
  181: lab(
    ['Spokes', 3, 28, 12, ''],
    ['Twist', -180, 180, 69, '°'],
    'The straight stripes at left wrap around a portal at right. Follow a stripe as it bends toward the center. Count the repetitions around the rim.',
    'A shader maps angle and radius to a repeating band pattern. Integer angular repetition closes the seam. The central singularity is hidden by a dark core.',
  ),
  182: lab(
    ['Sprite height', -60, 72, -15, ' cm'],
    ['Fade depth', 1, 80, 48, ' cm'],
    'Slide the dust through both ledges. The left crop cuts sharply at contact. A negative center gap puts the middle behind the ledge. Increase the fade range to soften the contact on the right.',
    'The dust sits on a flat billboard. A sloping surface gives a synthetic depth gap that increases toward the top of each panel. The right view scales opacity by the positive gap. Transparent depth layers are absent.',
  ),
  183: lab(
    ['Cycle phase', 0, 100, 85, '%'],
    ['Flow strength', 0, 150, 95, '%'],
    'Compare the gold streaks at 100% just before reset and at 0% just after. The single lookup on the left jumps. The second sample on the right hides that reset.',
    'An analytic vector map offsets UVs in two staggered cycles, using complementary triangular weights. The underlying pattern stays fixed. There is no moving water mesh.',
  ),
  184: lab(
    ['Shimmer', 0, 100, 72, '%'],
    ['Rising phase', 0, 160, 40, '%'],
    'Inspect the straight rails above the burner. Increase the offset and scrub the rising heat. Watch the far edges of the frame stay straight.',
    'A shader perturbs the lookup coordinates of a generated backdrop under a tapered plume mask. Only the backdrop is sampled, so the burner stays sharp. There is no general depth test against other foreground objects.',
  ),
  186: lab(
    ['Grate frequency', 2, 14, 6, ''],
    ['Mask turn', -75, 75, 25, '°'],
    'Follow the bright stripes from the wall onto the buttresses. Rotate the pattern while the masonry stays put. The frequency counts repeats across the unrotated mask.',
    'A single Three.js spotlight projects a procedurally painted cookie onto the geometry. Its texture modulates incidence without any real grate or blocker shadows.',
  ),
  187: lab(
    ['Ember age', 0, 100, 45, '%'],
    ['Light power', 0, 100, 72, '%'],
    'The three largest sparks each carry a lamp. Turn power down to zero and watch the brick faces lose their warm pools while the sparks remain.',
    'Point lights follow three analytic particle paths. Their power decays with age. The smaller sparks stay unlit and the lights have no shadow maps.',
  ),
  188: lab(
    ['Simulation step', 1, 56, 40, ''],
    ['Pressure iterations', 0, 20, 9, ''],
    'Watch the amber and blue dye move through the same stream. Raise the pressure solve count and compare the remaining divergence in the readout.',
    'The grid transports velocity, corrects it with an iterative pressure solve, then carries both dyes with that corrected flow. Bilinear sampling diffuses dye and the boundaries stay at zero.',
  ),
  189: lab(
    ['Slice index', 0, 31, 16, ' / 31'],
    ['Density threshold', 5, 95, 44, '%'],
    'Move the selected plane through the stack on the left. Inspect the matching cross section on the right. Gold traces the threshold. Dim areas fall below it. Different depth layers cut the two lobes in different places.',
    'The GPU reads a generated 32 × 32 × 32 red-channel texture with trilinear filtering. Each step samples the center of one layer. The wire cube marks the domain, not the solid shape.',
  ),
}
