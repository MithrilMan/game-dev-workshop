import { portcullis } from './portcullis'
import { veil } from './veil'
import { potteryYard } from './pottery'
import { eddies } from './eddies'
import { brazier } from './brazier'
import { sleeves } from './sleeves'
import { cloudFarms } from './cloudFarms'
import { pennant } from './pennant'
import { expressions } from './expressions'
import { crystalLift } from './lift'
import { pollen } from './pollen'
import { throwing } from './throwing'
import { gait } from './gait'
import { atmosphere } from './atmosphere'
import { weather } from './weather'
import { volumeLight } from './volumes'
import { visibility } from './visibility'
import { dynamics } from './dynamics'
import { fluid } from './fluid'
import { sampling } from './sampling'
import { mapping } from './mapping'
import { particles } from './particles'
import { action } from './action'
import type { Study } from '../../worlds/primitives'
import { mechanics } from './mechanics'
import { pose } from './pose'
import { fibres } from './fibres'
export function mount(root: Study['root'], id: number) {
  if (id === 210) return cloudFarms(root)
  if (id === 201) return portcullis(root)
  if (id === 193) return potteryYard(root)
  if (id === 176) return eddies(root)
  if (id === 170) return veil(root)
  if (id === 173) return brazier(root)
  if (id === 160) return pennant(root)
  if (id === 150) return sleeves(root)
  if (id === 149) return expressions(root)
  if (id === 211) return pollen(root)
  if (id === 166) return crystalLift(root)
  if (id === 163) return throwing(root)
  return id === 158 ? gait(root) : undefined
}
export function draw(study: Study): string {
  const { id } = study
  if (id <= 151 || id === 154) return mechanics(study)
  if (id <= 159) return pose(study)
  if (id <= 162) return fibres(study)
  if (id <= 167) return action(study)
  if (id <= 174) return particles(study)
  if (id <= 179 || id === 189) return sampling(study)
  if (id === 188) return fluid(study)
  if (id <= 187) return mapping(study)
  if (id <= 195) return dynamics(study)
  if (id <= 203) return visibility(study)
  if ([207, 208, 213, 218].includes(id)) return volumeLight(study)
  if ([209, 210, 215].includes(id)) return weather(study)
  if ([212, 216, 217].includes(id)) return atmosphere(study)
  throw Error('Missing motion lab ' + id)
}
