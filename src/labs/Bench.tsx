import { audioStudies } from '../practice/audio'
import { Gate } from './audio/Gate'
import { Bench as OrbitBench } from './OrbitBench'
import { FoliageBench } from './foliage/FoliageBench'
import { lessons } from './foliage'

export function Bench({ id }: { id: number }) {
  if (audioStudies[id]) return <Gate key={id} id={id} />
  return lessons[id] ? <FoliageBench lesson={lessons[id]} /> : <OrbitBench id={id} />
}
