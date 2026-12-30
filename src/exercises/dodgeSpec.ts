import type { ExerciseSpec } from './types'

export default {
  title: 'Can I finish one more attack?',
  hint: 'Choose whether to cancel your attack. Predict the hit, then advance one event at a time. At the request, compare both prompts. Which one describes what you can actually do?',
  method:
    'One request stays active. Travel starts at the later of request and recovery end (530 ms if canceled, 540 ms if finished). Each full 10 ms adds 1 cm. At 1,000 ms apply the last step, then hit centers at or inside 148 cm. This model omits acceleration, character size and device latency.',
  params: [
    ['Action', 0, 1, 0, '', ['A · Cancel attack', 'B · Finish attack']],
    ['Request move', 400, 600, 500, ' ms'],
    ['Start distance', 102, 103, 102, ' cm'],
    ['Prompt', 0, 1, 0, '', ['Move now', 'Show lock time']],
    ['Elapsed', 0, 1000, 500, ' ms'],
  ],
} satisfies ExerciseSpec
