import type { Lesson } from '../contract'

export const lessons: Record<number, Lesson> = {
  289: {
    controls: [
      ['Leaf shift', 0, 100, 50, '% of one pixel'],
      ['MSAA level', 1, 3, 2, ''],
    ],
    observation:
      'Watch the center of each magnifier. Pause and move the leaf with the arrow keys. Can the tip cover part of the pixel while the cutoff still shows sky?',
    method:
      'A single fern texture moves over a fully covered pixel. Three.js renders white over black on a multisample target with blending off. The left side discards alpha below 0.5 and writes solid white. The right uses alpha-to-coverage. The resolved brightness determines the leaf and sky mix in each magnifier. For unsupported counts the model rounds alpha times the sample count. The dots illustrate that model. Link levels 1, 2 and 3 select 2×, 4× and 8× respectively.',
  },
}
