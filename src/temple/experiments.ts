import { surfacePasses } from './surfaces'
import { optics } from './optics'
import { spatial } from './spatial'
export const views = ['Scene', 'Compare', 'Isolate', 'Depth', 'Normals', 'Wireframe'] as const
export type View = (typeof views)[number]
export type Knob = readonly [
  label: string,
  min: number,
  max: number,
  step: number,
  start: number,
  unit: string,
]
export type Experiment = {
  title: string
  terms: number[]
  group: string
  signal: string
  question: string
  tryIt: string
  method: string
  axes: readonly Knob[]
  camera?: readonly [yaw: number, pitch: number, distance: number, targetHeight: number]
}
export const experiments = {
  focus: {
    title: 'Depth of field',
    group: 'Camera',
    terms: [219, 220],
    signal: 'Blur radius',
    question: 'Can you make the arch sharp and the sword disappear into blur?',
    tryIt:
      'Click a surface to focus on it. In Isolate, teal is in front of the focus plane, orange is behind it and the sharp band stays dark.',
    method:
      'A camera ray locates the surface. The shader estimates a circle of confusion from inverse view depth and gathers 32 samples over a disk. Bright points spread into bokeh. Thin edges can bleed because a single depth layer hides the background.',
    axes: [
      ['Focus distance', 1, 32, 0.1, 7.3, ' m'],
      ['Aperture width', 0, 100, 1, 67, '%'],
      ['Field of view', 24, 72, 1, 37, '°'],
    ],
  },
  occlusion: {
    title: 'Ambient occlusion',
    group: 'Light',
    terms: [112, 133],
    signal: 'Occlusion mask',
    question: 'What makes the stone steps feel heavy?',
    tryIt:
      'Move the divider across the pedestal. Increase the radius and compare the narrow seams with the larger gaps beside the columns. In Isolate, black means more occlusion.',
    method:
      'Screen-space ambient occlusion (SSAO). Reconstruct positions and normals from camera depth, sample a spiral around each pixel and filter the visibility estimate across similar depths. For clarity it darkens the combined image. Hidden surfaces and off-screen blockers are unavailable.',
    axes: [
      ['Sample radius', 0.05, 2, 0.05, 0.65, ' m'],
      ['Strength', 0, 4, 0.05, 2.4, '×'],
      ['Samples', 4, 32, 1, 20, ''],
    ],
    camera: [24, 21, 5.6, 0.86],
  },
  shadow: {
    title: 'Shadow mapping',
    group: 'Light',
    terms: [140, 142, 114],
    signal: 'Shadow attenuation',
    question: 'Why do the edges of a shadow climb like stairs?',
    tryIt:
      'Lower map resolution, then rotate the sun. Follow the stair steps across the paving. Increase the filter radius and watch the thin shadow of the sword.',
    method:
      'Three.js draws depth from the sun, then performs percentage-closer filtering on the light-space depth tests. Isolate divides shadowed luminance by the same scene rendered without sun shadows. This measures the visible effect of the shadow, not the original light depth. The fixed radius does not simulate contact hardening.',
    axes: [
      ['Sun azimuth', -125, 125, 1, -57, '°'],
      ['Map level', 6, 11, 1, 9, ''],
      ['Filter radius', 0, 8, 0.1, 1.1, ' texels'],
    ],
    camera: [-21, 26, 8.2, 1.2],
  },
  mist: {
    title: 'Height fog',
    group: 'Atmosphere',
    terms: [205, 206, 214],
    signal: 'Light transmitted',
    question: 'How can the floor vanish while the arch stays clear?',
    tryIt:
      'Raise the fog layer, then look down from above. In Isolate, white marks paths that transmit most light. Compare stones at similar distances but different heights.',
    method:
      'The shader integrates an exponential density profile along each camera ray and mixes a sky color according to the resulting transmittance. This is analytic height fog with constant incoming light. It cannot cast volumetric shadows.',
    axes: [
      ['Density', 0, 0.45, 0.005, 0.12, ' /m'],
      ['Layer height', -2, 5, 0.1, 1.2, ' m'],
      ['Falloff', 0, 2, 0.05, 0.85, ' /m'],
    ],
    camera: [-9, 9, 10.7, 2.4],
  },
  sparks: {
    title: 'GPU particles',
    group: 'Motion',
    terms: [172],
    signal: 'Emission only',
    question: 'How much motion can one draw call carry?',
    tryIt:
      'Pause the stream, change the lifetime and look at the live particle count. Raise the wind to separate young sparks near the ground from older ones higher up.',
    method:
      'The CPU submits one point draw and a clock. A vertex shader computes each spark’s position from its birth time and seed. The fragment shader shapes a soft additive glow. Isolate hides the architecture. These analytic paths have no collision solver.',
    axes: [
      ['Birth rate', 0, 400, 1, 140, ' /s'],
      ['Lifetime', 0.5, 5, 0.1, 2.9, ' s'],
      ['Wind', -2, 2, 0.05, 0.2, ' m/s'],
    ],
    camera: [-9, 6, 6.6, 1.91],
  },
  depth: {
    title: 'Depth buffer',
    group: 'Camera',
    terms: [253, 252],
    signal: 'Stored depth',
    question: 'Where did all the detail go in the depth image?',
    tryIt:
      'At exponent one, compare the raw depth on the right with linear distance on the left. Push the near plane forward and watch how much of the available range the floor occupies.',
    method:
      'The same depth attachment used for surface visibility is sampled in a full-screen pass. Perspective stores depth nonlinearly. The linear view converts it back to axial meters and divides by 18 meters. Change the exponent to stretch contrast in both displays. Isolate always shows the stored value. Scene uses the lit pass to write depth. Switch to Wireframe to see a depth-only prepass hide the triangles behind the nearest surfaces.',
    axes: [
      ['Near plane', 0.1, 6, 0.1, 1.5, ' m'],
      ['Display exponent', 0.5, 6, 0.1, 1, ''],
      ['Far plane', 18, 100, 1, 64, ' m'],
    ],
  },
  ...spatial,
  ...surfacePasses,
  ...optics,
} satisfies Record<string, Experiment>
export type Key = keyof typeof experiments
export const keys = Object.keys(experiments) as Key[]
export const experiment = (k: Key): Experiment => experiments[k]
export const findExperiment = (id: number) => keys.find((k) => experiment(k).terms.includes(id))
export type Setup = { key: Key; view: View; split: number; knobs: number[]; camera: number[] }
export function initial(key: Key): Setup {
  const lab = experiment(key)
  return {
    key,
    view:
      key === 'occlusion' ||
      key === 'depth' ||
      key === 'exposure' ||
      key === 'resolution' ||
      key === 'metal' ||
      key === 'cel'
        ? 'Compare'
        : 'Scene',
    split: 45,
    knobs: lab.axes.map((x) => x[4]),
    camera: [...(lab.camera ?? [14, 10, 7.3, 1.85])],
  }
}
export const limits = [
  [-65, 65],
  [-4, 53],
  [2.5, 12],
  [0.45, 4.2],
]
export const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))
export function parse(hash: string) {
  const [first, rest] = hash.slice(1).split('?')
  const key = keys.find((k) => k === first) ?? 'focus'
  const values = initial(key)
  const parsed = new URLSearchParams(rest)
  values.view = views.find((v) => v === parsed.get('view')) ?? values.view
  function read(name: string, ranges: number[][], original: number[]) {
    const raw = parsed.get(name)?.split(',')
    if (!raw || raw.length !== ranges.length) return original
    return ranges.map(([min, max, step], i) => {
      const n = Number(raw[i])
      return raw[i].trim() && Number.isFinite(n) && n >= min && n <= max
        ? Number((min + Math.round((n - min) / step) * step).toFixed(3))
        : original[i]
    })
  }
  values.split = read('split', [[0, 100, 1]], [values.split])[0]
  values.camera = read(
    'camera',
    limits.map(([a, b]) => [a, b, 0.01]),
    values.camera,
  )
  values.knobs = read(
    'set',
    experiment(key).axes.map(([, a, b, c]) => [a, b, c]),
    values.knobs,
  )
  return values
}
export function fragment(v: Setup) {
  return (
    '#' +
    v.key +
    '?' +
    new URLSearchParams({
      view: v.view,
      split: String(v.split),
      set: v.knobs.join(','),
      camera: v.camera.map((x) => +x.toFixed(2)).join(','),
    })
  )
}
