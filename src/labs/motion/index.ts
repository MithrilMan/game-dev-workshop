import { skyLessons } from './skyLessons'
import { worldLessons } from './worldLessons'
import { fieldLessons } from './fieldLessons'
import { fx } from './fxLessons'
import type { Lesson } from '../contract'
import { rigs } from './rigLessons'
export const lessons: Record<number, Lesson> = {
  ...rigs,
  ...fx,
  ...fieldLessons,
  ...worldLessons,
  ...skyLessons,
}
