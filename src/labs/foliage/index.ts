import type { Lesson } from '../contract'

export const lessons: Record<number, Lesson> = {
  289: {
    controls: [
      ['Leaf shift', 0, 100, 50, '% of one pixel'],
      ['MSAA level', 1, 3, 2, ''],
    ],
    observation:
      'Try Play, then pause and move Leaf shift a step at a time with the arrow keys. Watch what happens as alpha crosses 0.5.',
    method:
      'Both views slide the same texture by up to one pixel over a rectangle. All sample positions are inside it. The left side discards fragments below 0.5 and treats the rest as opaque. The right uses alpha-to-coverage. We render white over black with color blending and depth writes off. WebGL averages the samples. We use that brightness to mix leaf and sky for display. Alpha is estimated from the two neighboring texture values. The dot model rounds alpha times the sample count. If the requested count is unavailable, the model also supplies the image.',
  },
}
