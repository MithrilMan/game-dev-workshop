import { inspect } from './space'
import { geometry } from './streaming'
import type { Study } from '../../worlds/primitives'
import { screen } from './screen'
export function draw(study: Study) {
  const { id } = study
  if (id >= 246 && id <= 254) return inspect(study)
  if (id >= 272 && id !== 279 && id !== 280) return geometry(study)
  return screen(study)
}
