import type { ExerciseSpec } from './types'

export default {
  title: 'Did the blade cross the path?',
  hint: 'Watch the guard, then look for an exit as the weapon drops. Try both versions in a blind round or freeze at 750 ms to inspect the join.',
  method:
    'A two-rail ribbon samples the blade every 75 ms through 1,200 ms. Each connected pair creates two triangles that fade over 375 ms. The two motions share identical sampled poses. Only a teleport starts a new stroke under policy B. This model records neither hits nor eye movement.',
  params: [
    ['Motion', 0, 1, 0, '', ['Teleport', 'Continuous sweep']],
    ['Join policy', 0, 1, 0, '', ['A · Join every pair', 'B · Split on teleport']],
    ['Elapsed', 0, 1500, 0, ' ms'],
    ['Guides', 0, 1, 0, '', ['Off', 'Numbered crossbars']],
  ],
} satisfies ExerciseSpec
