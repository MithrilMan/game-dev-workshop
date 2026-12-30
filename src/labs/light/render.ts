import { eclipse } from './eclipse'
import { terrace } from './terrace'
import { harbour } from './harbour'
import { contact } from './contact'
import { pool } from './pool'
import { bridgeMaps } from './bridgeMaps'
import { capsules } from './capsules'
import { bakedGate } from './gate'
import type { Study } from '../../worlds/primitives'
import { surfaces } from './surfaces'
import { optics } from './optics'
import { lights } from './radiance'
import { visibility } from './visibility'
export function draw(s: Study): string {
  if (s.id < 98) return surfaces(s)
  if (s.id < 111) return optics(s)
  if (s.id < 134) return lights(s)
  return visibility(s)
}

export function mount(root: Study['root'], id: number) {
  if (id === 100) return harbour(root)
  if (id === 105) return pool(root)
  if (id === 137) return terrace(root)
  if (id === 141) return bridgeMaps(root)
  if (id === 143) return contact(root)
  if (id === 144) return eclipse(root)
  if (id === 145) return capsules(root)
  if (id === 120) return bakedGate(root)
}
