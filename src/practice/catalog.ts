import { towerExercises } from './tower'
import { gateExercises } from './audio'
import { design } from './design'
import { world } from './world'
import { action } from './action'
import { pipeline } from './pipeline'
import type { Exercise } from './types'
export const restaurantReadings = [
  'You probably thought of the woman. Neither shot shows them together, yet his glance and the timing of her entrance make it feel as if he’s smiling at her.',
  'Now they both look in the same direction. They could be smiling at a friend just outside the picture. Flip her shot back and see how easily they seem to find each other again.',
]
export const exercises: Record<number, Exercise> = {
  294: [
    ['Ferry', [0, 0, 0]],
    ['Stranger', [1, 0, 0]],
    'Play the scene with the ferry. Then choose the stranger and play it again. What makes you think they can see each other?',
    'A guard hears a floorboard creak beneath the balcony. You want us to think he has spotted the intruder below. Which shot would you put just before the close-up of the intruder?',
    'The guard leans over the railing and looks down.',
    'The guard looks up toward the rafters.',
    'Looking down leads us from the balcony to the floor below. If he looks up, we may think the intruder has slipped past him unnoticed.',
  ],
  ...design,
  ...world,
  ...action,
  ...pipeline,
  ...gateExercises,
  ...towerExercises,
}
