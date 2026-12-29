import type { Cue } from './curriculum'
import { samples } from './samples'
import { compactStudy } from '../labs/studies'
import { findExperiment, fragment, initial } from '../temple/experiments'

export function presetHash(id: number, [, values, view]: Cue) {
  const key = findExperiment(id)
  let hash: URLSearchParams
  if (samples[id]) hash = new URLSearchParams({ badge: values.join(',') })
  else if (key) {
    const setup = initial(key, id)
    setup.knobs = values
    if (view) setup.view = view
    hash = new URLSearchParams({ temple: fragment(setup) })
  } else hash = new URLSearchParams({ [compactStudy(id)!.linkKey]: values.join(','), orbit: '0,0,100' })
  return '#' + hash
}
