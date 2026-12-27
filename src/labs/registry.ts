import { lessons as craft } from './craft'
import { lessons as light } from './light'
import { lessons as motion } from './motion'
import { lessons as pipeline } from './pipeline'
import { lessons as foliage } from './foliage'
import type { Lesson } from './contract'
const domains = { craft, light, motion, pipeline, foliage }
export const lessons: Record<number, Lesson> = { ...craft, ...light, ...motion, ...pipeline, ...foliage }
export function domain(id: number) {
  return Object.entries(domains).find(([, table]) => Object.hasOwn(table, id))?.[0]
}
