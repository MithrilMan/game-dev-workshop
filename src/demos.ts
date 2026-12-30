import { fields } from './exercises/specs'
export type Parameter = [
  label: string,
  min: number,
  max: number,
  initial: number,
  unit?: string,
  choices?: string[],
]
type Demo = { hint: string; method: string; params: Parameter[]; compare?: [string, string] }
function image(label: string, hint: string, param: Parameter, method: string): Demo {
  return {
    compare: ['Original', label],
    hint,
    params: [param],
    method: 'A teaching filter applied to the rendered scene. ' + method,
  }
}

const vision: Demo = {
  hint: 'Move the scout across the map. A wall blocks vision, while previously explored ground stays dimly visible.',
  method:
    'A 2D grid tests rays against walls and optionally adds a second observer. The scout arrives from the west. Red dots indicate visible enemies. A gold ring marks the patrol when visible.',
  params: [
    ['Sight range', 4, 19, 12, ' cells'],
    ['Observers', 1, 2, 1],
  ],
}
const sparks: Demo = {
  hint: 'Raise the emission rate and then extend particle lifetime. Compare the density near the source and near the floor.',
  method:
    'JavaScript runs a 2D CPU simulation with gravity and simplified collisions. It demonstrates particle behavior and cannot measure GPU throughput.',
  params: [
    ['Emission', 20, 460, 240, '/s'],
    ['Lifetime', 400, 3200, 1900, ' ms'],
  ],
}
export const demos: Record<number, Demo> = {
  164: fields[164]!,
  167: fields[167]!,
  112: {
    compare: ['AO off', 'AO on'],
    hint: 'Inspect the base of the pedestal and the corners of the pillars. Drag the divider to compare contact shading.',
    method:
      'Original Blender Cycles renders. The AO node modulates ambient light only. The browser blends a baseline with renders at 36 cm and 150 cm radii. Intermediate settings are interpolated.',
    params: [
      ['Strength', 0, 100, 90, '%'],
      ['Radius', 36, 150, 120, ' cm'],
    ],
  },
  219: {
    compare: ['All in focus', 'With DoF'],
    hint: 'Shift the focus between the near rocks, the blade and the trees beyond the pillars.',
    method:
      'Three Cycles renders focused at 7.5 m, about 10.1 m and 15 m, with a 35 mm lens and an exaggerated aperture. Blur blends the chosen render with a sharp view.',
    params: [
      ['Focus', 0, 2, 1, '', ['Near', 'Sword', 'Far']],
      ['Blur', 0, 100, 100, '%'],
    ],
  },
  83: {
    hint: 'Move the probe across the white circle. The segment tracks the shortest distance and the sign changes at the boundary.',
    method:
      'Exact Euclidean signed distance to a 2D circle, in diagram units. The colored strip selects a band around zero.',
    params: [
      ['Radius', 32, 112, 83, ' u'],
      ['Band', 0, 32, 8, ' u'],
    ],
  },
  197: vision,
  198: {
    ...vision,
    hint: 'Keep the wall between the scout and a red target. Increasing sight range alone cannot reveal it.',
  },
  199: {
    ...vision,
    hint: 'Remove the second observer and watch the shared area contract. Explored cells retain their history.',
    params: [vision.params[0], ['Observers', 1, 2, 2]],
  },
  172: sparks,
  173: {
    ...sparks,
    hint: 'Pause and vary lifetime. Count the sparks still in flight and watch which ones disappear first.',
  },
  174: {
    ...sparks,
    hint: 'Change the bounce factor. Watch the height after each impact while gravity stays constant.',
    params: [sparks.params[0], ['Bounce', 0, 90, 60, '%']],
  },
  3: image(
    'Values',
    'Reduce the number of bands and see which shapes merge with the background.',
    ['Bands', 2, 9, 3],
    'Luminance is rounded to a small set of levels.',
  ),
  60: {
    ...image(
      'Dither',
      'Compare the bands on the left with the patterned transitions on the right.',
      ['Levels', 2, 12, 4],
      'Both sides quantize RGB. A varying threshold is added on the right before rounding.',
    ),
    compare: ['Dither off', 'Dither on'],
  },
  170: image(
    'Dissolve',
    'Move the threshold to eat into the ruins along the glowing edge.',
    ['Threshold', 0, 100, 48, '%'],
    'A multiscale noise mask removes pixels without changing geometry.',
  ),
  180: image(
    'Warped UVs',
    'Follow the straight lines of the temple as you increase the offset.',
    ['Amplitude', 0, 40, 16, ' px'],
    'Two sine waves offset the sampling coordinates.',
  ),
  228: image(
    'Aberration',
    'Check bright edges near the corners. The center barely changes.',
    ['Offset', 0, 24, 10, ' px'],
    'Red and blue samples move radially.',
  ),
  229: image(
    'Vignette',
    'Watch how much the corners darken relative to the center.',
    ['Strength', 0, 100, 75, '%'],
    'Color fades with radial distance.',
  ),
  230: image(
    'Grain',
    'Look for grain in the smooth sky and on the stones.',
    ['Grain', 0, 100, 52, '%'],
    'A fixed seed produces a static monochrome pattern.',
  ),
  233: image(
    'Graded',
    'Compare the color of the lit and shaded stone.',
    ['Strength', 0, 100, 82, '%'],
    'Shadows shift toward blue, highlights toward orange.',
  ),
  235: image(
    'Exposure',
    'Find where detail disappears in the pale marble or foliage.',
    ['Exposure', -3, 3, 1, ' EV'],
    'The display image is linearized, multiplied and clipped at white.',
  ),
  241: image(
    'Balance',
    'Use marble as a neutral reference to spot a warm or cool cast.',
    ['Tint', -100, 100, 54],
    'Red and blue gains change without Kelvin calibration.',
  ),
  244: image(
    'Contrast',
    'Watch the separation of pale stone from dark leaves.',
    ['Contrast', -80, 80, 40, '%'],
    'Each channel moves closer to or farther from middle gray.',
  ),
  269: image(
    'Sharpen',
    'Look for halos beside the blade as gain increases.',
    ['Gain', 0, 200, 120, '%'],
    'An unsharp mask uses four neighboring pixels.',
  ),
}
