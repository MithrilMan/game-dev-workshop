import type { Lesson } from '../contract'
import type { Axis } from '../../worlds/lessons'
export const pct = (name: string, start: number): Axis => [name, 0, 100, start, '%']
export function exercise(a: Axis, b: Axis, observation: string, method: string): Lesson {
  return { controls: [a, b], observation, method }
}
