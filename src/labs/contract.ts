import type { Axis, Cycle } from '../worlds/lessons'
export type Lesson = {
  controls: readonly [Axis, Axis]
  cycle?: Cycle
  observation: string
  method: string
}
