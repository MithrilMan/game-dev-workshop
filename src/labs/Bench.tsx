import { Bench as OrbitBench } from './OrbitBench'
import { FoliageBench } from './foliage/FoliageBench'
import { lessons } from './foliage'

export function Bench({ id }: { id: number }) {
  return lessons[id] ? <FoliageBench lesson={lessons[id]} /> : <OrbitBench id={id} />
}
