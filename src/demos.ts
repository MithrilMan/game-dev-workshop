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
    hint: 'Watch the leaves on the near stone post, the jewel in the sword and the diamond on the left pillar behind it. Which one has the clearest edges in each shot?',
    method:
      'Three fixed Blender Cycles renders focus at 7.5 m, about 10.1 m and 15 m. They use a 35 mm lens and a very wide opening. Blur mixes the chosen image with a sharp render. It does not change the lens.',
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
    hint: 'Watch for sparks bouncing off the thin line. Pause and shorten Lifetime. Do the sparks still have time to make it back down?',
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
      'Lower the number of levels and look at the shadows on the columns. Compare the patches of flat color on the left with the grain on the right.',
      ['Levels per channel', 2, 12, 4],
      'This time the red, green and blue channels each have their own set of levels. The right picture adds a small amount of noise before rounding. The same noise value shifts all three channels at a pixel.',
    ),
    compare: ['Dither off', 'Dither on'],
  },
  170: image(
    'Dissolve',
    'Raise Threshold. Watch what happens to the red ribbon on the sword and the column behind it.',
    ['Threshold', 0, 100, 48, '%'],
    'This filter paints over a finished picture. The purple patches replace the original colors, so they cannot reveal what was behind the columns.',
  ),
  180: image(
    'Warped UVs',
    'Follow the straight lines of the temple as you increase the offset.',
    ['Amplitude', 0, 40, 16, ' px'],
    'Two sine waves offset the sampling coordinates.',
  ),
  228: image(
    'Aberration',
    'Move the divider across the diamond on the far right pillar. Follow its dark outline and a patch of plain stone beside it as you increase Offset.',
    ['Offset', 0, 24, 10, ' px'],
    'Offset sets the displacement in source pixels at the midpoint of a side. This filter reverses the order of the red and blue fringes from the grid. The shift grows toward the corners.',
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
    'Drag over the right pillar. The bright face of each block and the dark joint below it pick up opposite tints.',
    ['Strength', 0, 100, 82, '%'],
    'The filter adds red and takes away blue above a brightness of 117 on a scale from 0 to 255. Below that value it does the reverse. It works on a finished picture.',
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
    'Look for the thin veins and joints in the pale stone. At which setting are the brightest patches hardest to tell apart?',
    ['Contrast', -80, 80, 40, '%'],
    'Zero keeps the original picture. Each channel moves toward or away from 128 on a scale from 0 to 255. Values outside that range are clipped.',
  ),
  269: image(
    'Sharpen',
    'Look for halos beside the blade as gain increases.',
    ['Gain', 0, 200, 120, '%'],
    'An unsharp mask uses four neighboring pixels.',
  ),
}
