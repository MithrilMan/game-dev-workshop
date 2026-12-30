import { towerExercises } from './tower'
import { gateExercises } from './audio'
import { design } from './design'
import { world } from './world'
import { action } from './action'
import { pipeline } from './pipeline'
import type { Exercise } from './types'
export const exercises: Record<number, Exercise> = {
  ...design,
  ...world,
  ...action,
  ...pipeline,
  ...gateExercises,
  ...towerExercises,
}
