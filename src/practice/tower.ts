import type { Exercise } from './types'
import type { Lesson } from '../labs/contract'
export const towerExercises: Record<number, Exercise> = {
  292: [
    ['A · Reject new', [2, 0]],
    ['B · Steal lowest', [2, 1]],
    'At 800 ms the bell requests a voice. Compare the mix, then solo the bell and the ratchet after the decision.',
    'The alarm is still silent in solo. The event log says its request was rejected. What will let it sound with two slots?',
    'Replace a lower-priority voice',
    'Turn down the winch',
    'There is no bell signal to uncover. Lowering the winch leaves both slots occupied. Retiring the ratchet lets the bell start.',
  ],
  293: [
    ['A · Follow score', [2, 0]],
    ['B · Restart drum', [2, 1]],
    'Count through the quiet gap. The drum returns at 3 s in both presets. Which pluck coincides with its next deep hit?',
    'After two silent beats the deep hit lands on beat three. How can the drummer keep the original accents without delaying the return?',
    'Reveal beat three of the running pattern',
    'Restart the pattern at its first hit',
    'The strings are already on beat three. Revealing the matching stroke keeps the deep hit for the next downbeat. Restarting puts a new beat one against beat three.',
  ],
}
export const towerStudies: Partial<Record<number, Lesson & { linkKey: 'audio' }>> = {
  292: {
    linkKey: 'audio',
    controls: [
      ['Voice limit', 1, 3, 2, 'voices'],
      ['At capacity', 0, 1, 0, '0 reject new / 1 steal lowest'],
    ],
    observation: towerExercises[292][2],
    method:
      'One group, one active voice per admitted sound. Priority can displace only a lower-ranked voice. The ratchet is one repeating recording. No virtualization, distance weighting or re-entry.',
  },
  293: {
    linkKey: 'audio',
    controls: [
      ['Silent gap', 1, 4, 2, 'beats'],
      ['On return', 0, 1, 0, '0 follow score / 1 restart drum'],
    ],
    observation: towerExercises[293][2],
    method:
      'A one-bar drum loop at 120 BPM either runs at zero gain through the break or starts over. The string track stays on the same clock. Gain switches fall between short hits.',
  },
}
