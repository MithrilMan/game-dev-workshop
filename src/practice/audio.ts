import { towerStudies } from './tower'
import type { Lesson } from '../labs/contract'
import type { Exercise } from './types'

export const gateExercises: Record<number, Exercise> = {
  290: [
    ['A · 680 ms', [680, 12]],
    ['B · 480 ms', [480, 12]],
    'Press Play in Full mix. How many clicks do you hear before the slam? Compare A and B at the same volume, then try Latch and Motor separately.',
    'Both clicks are hard to hear. The motor dips at 680 ms. What would you try first?',
    'Begin the dip at 480 ms',
    'Double its depth at 680 ms',
    'The clicks end by 580 ms. A deeper dip at 680 ms still misses them. Starting at 480 ms gives the gain 20 ms to fall before the first strike.',
  ],
  291: [
    ['A · Next beat', [2125, 0]],
    ['B · Next bar', [2125, 1]],
    'Follow the lamp and dry click. Does the rising phrase answer the lock or the next strong beat?',
    'The lock fires at 2,125 ms. Which musical reply meets a 600 ms limit?',
    'Next beat only',
    'Both rules',
    'The next beat arrives after 375 ms. Waiting for the next bar takes 1,875 ms, even though the lamp and click still respond immediately.',
  ],
}
export const audioStudies: Partial<Record<number, Lesson & { linkKey: 'audio' }>> = {
  ...towerStudies,
  290: {
    linkKey: 'audio',
    controls: [
      ['Dip start', 400, 760, 680, 'ms'],
      ['Depth', 0, 24, 12, 'dB'],
    ],
    observation: gateExercises[290][2],
    method:
      'When the gate moves at 400 ms, the game schedules a change to the motor volume. The level falls for 20 ms, stays low for 100 ms and rises for 120 ms. The fades are linear in amplitude, which makes them look curved on a decibel scale. At zero depth the motor stays unchanged.',
  },
  291: {
    linkKey: 'audio',
    controls: [
      ['Request', 0, 4000, 2125, 'ms'],
      ['Entry rule', 0, 1, 0, '0 beat / 1 bar'],
    ],
    observation: gateExercises[291][2],
    method:
      'At 120 BPM in 4/4 the reply starts on the first eligible beat or bar, including an exact boundary. Requests are pre-scheduled. The 600 ms target is illustrative.',
  },
}
