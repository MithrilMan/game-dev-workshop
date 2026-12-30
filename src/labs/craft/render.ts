import { sundown } from './sundown'
import { bannersWithWeave } from './weave'
import { banners } from './banners'
import { mill } from './mill'
import { packedTile } from './packedTile'
import { redPaint } from './redPaint'
import type { WebGLRenderer } from 'three'
import { impostor } from './impostor'
import type { Study } from '../../worlds/primitives'
import { characters } from './characters'
import { models } from './models'
import { mapping } from './mapping'
import { land } from './land'

export function mount(root: Study['root'], id: number, renderer: WebGLRenderer) {
  if (id === 4) return mill(root)
  if (id === 19) return banners(root)
  if (id === 34) return redPaint(root)
  if (id === 44) return bannersWithWeave(root)
  if (id === 46) return packedTile(root)
  if (id === 60) return sundown(root)
  if (id === 80) return impostor(root, renderer)
}

export function draw(study: Study): string {
  if (study.id <= 20) return characters(study)
  if (study.id <= 34) return models(study)
  if (study.id <= 60 || [63, 71, 72].includes(study.id)) return mapping(study)
  return land(study)
}
