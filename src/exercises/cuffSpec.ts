import type { ExerciseSpec } from './types'

export default {
  title: 'Does the cuff still look round?',
  hint: 'Follow the gold band. Its filled cross-section is shown face on. At 90°, which version stays round? Which keeps its size? Try a 12 px cuff, then magnify the same pixels.',
  method:
    'A and B use the same 37 rings, 24 vertices per ring and two linear blend weights. Only the rotation axis changes. Measurements use opposing vertices on the 50/50 ring. Raster size affects the preview alone. One slice cannot establish total volume or recognizability in play.',
  params: [
    ['Angle', 0, 90, 90, '°'],
    ['Blend half-span', 1, 12, 6, ' rings'],
    ['Rest diameter', 0, 1, 0, '', ['48 px', '12 px']],
    ['Thumbnail', 0, 1, 0, '', ['Native', 'Magnify pixels']],
    ['Guides', 0, 1, 0, '', ['Hidden', 'Reveal measurements']],
  ],
} satisfies ExerciseSpec
