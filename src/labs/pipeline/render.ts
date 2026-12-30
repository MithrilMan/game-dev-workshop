import { relay } from './relay'
import { teaService } from './porcelain'
import { gatehouse } from './gatehouse'
import { impact } from './impact'
import { followRunner } from './followRunner'
import { exposure } from './exposure'
import { mosaic } from './mosaic'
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

export function mount(root: Study['root'], id: number) {
  if (id === 223) return impact(root)
  if (id === 224) return followRunner(root)
  if (id === 239) return exposure(root)
  if (id === 288) return gatehouse(root)
  if (id === 258) return teaService(root)
  if (id === 265) return relay(root)
  if (id === 259) return mosaic(root)
}
