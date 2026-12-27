import type { Axis } from '../worlds/lessons'
export type Lesson = {
  controls: readonly [Axis, Axis]
  observation: string
  method: string
}
