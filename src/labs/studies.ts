import * as spatial from './spatial'
import { audioStudies } from '../practice/audio'

export function compactStudy(id: number) {
  return audioStudies[id] ?? spatial.compactStudy(id)
}

export function primaryStudy(id: number) {
  return audioStudies[id] ?? spatial.primaryStudy(id)
}
