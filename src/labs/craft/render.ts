import type { Study } from '../../worlds/primitives'
import { characters } from './characters'
import { models } from './models'
import { mapping } from './mapping'
import { land } from './land'

export function draw(study: Study): string {
  if (study.id <= 20) return characters(study)
  if (study.id <= 34) return models(study)
  if (study.id <= 60 || [63, 71, 72].includes(study.id)) return mapping(study)
  return land(study)
}
