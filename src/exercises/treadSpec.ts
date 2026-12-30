import type { ExerciseSpec } from './types'

export default {
  title: 'The turn was selected. Can the boot move yet?',
  hint: 'Scrub from tick 0 through 6 to 12. Which sole slips past its tread mark? Compare the turn arrow with the moment the boot lifts. Now try a brief turn and change how often the motion search runs.',
  method:
    'At 60 ticks per second each search reads the latest request and scores five clips with a fixed left lead preference of −100%. The chosen direction is shown as a plan only. The same planar two-bone leg follows either anchor until lift, then both use one free swing. Blending, balance and device latency are omitted.',
  params: [
    ['Tick', 0, 18, 6],
    ['Tread', 0, 1, 0, '', ['Moving', 'Stationary']],
    ['Turn request', 0, 1, 0, '', ['Hold from tick 1', 'Only ticks 1–4']],
    ['Pose search', 0, 1, 0, '', ['Every 6 ticks', 'Every tick']],
  ],
} satisfies ExerciseSpec
