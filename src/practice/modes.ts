import { samples } from '../learn/samples'
import { compactStudy } from '../labs/studies'
import { findExperiment, initial, fragment } from '../temple/experiments'
import type { Cue } from '../learn/curriculum'
import type { Axis } from '../worlds/lessons'

type Special = { axes: readonly Axis[]; note: string; key: 'badge' | 'paint' | 'cut' }
export const special: Partial<Record<number, Special>> = {
  294: {
    key: 'cut',
    axes: [
      ['Second shot', 0, 3, 0, '0 ferry, 1 stranger, 2 sea serpent, 3 key'],
      ['Where she looks', 0, 2, 0, '0 ahead, 1 up, 2 down'],
      ['Frame', 0, 1, 0, '0 sailor, 1 subject'],
    ],
    note: 'Two illustrated shots play in sequence. Change the second shot to see how you interpret the same glance, or change the direction of the glance and keep the subject still. The scene leaves the interpretation to you.',
  },
  35: { ...samples[35]!, key: 'badge' },
  5: {
    key: 'paint',
    axes: [
      ['Arch light', 0, 100, 72, '%'],
      ['Side lanterns', 0, 100, 38, '%'],
    ],
    note: 'An authored courtyard study. Light and detail guide attention, but the exercise cannot predict where an individual will look.',
  },
  7: {
    key: 'paint',
    axes: [
      ['Hatching', 0, 100, 80, '%'],
      ['Light angle', -75, 75, -40, '°'],
    ],
    note: 'Screen-space hatch marks replace smooth shading on a sphere. On a moving object they would slide across the surface.',
  },
  9: {
    key: 'paint',
    axes: [
      ['Light angle', -75, 75, -32, '°'],
      ['Eye glints', 0, 100, 85, '%'],
    ],
    note: 'A drawn face uses an analytic shadow boundary and an independent eye layer. This simple mask is designed for a front view.',
  },
  10: {
    key: 'paint',
    axes: [
      ['Red band', 0, 80, 24, '%'],
      ['Light angle', -75, 75, 35, '°'],
    ],
    note: 'A signed normal–light dot product selects a color from the strip. Each end of the strip represents one extreme. This lookup uses hard edges.',
  },
}
// Keep historical temple links parseable. A focused study takes priority on a term page.
export const articleTemple = (id: number) => (special[id] ? undefined : findExperiment(id))
export function articleHash(id: number, [, values, view]: Cue) {
  const key = articleTemple(id)
  if (key) {
    const setup = initial(key, id)
    setup.knobs = values
    if (view) setup.view = view
    return '#' + new URLSearchParams({ temple: fragment(setup) })
  }
  const name = special[id]?.key ?? compactStudy(id)!.linkKey
  return (
    '#' +
    new URLSearchParams({
      [name]: values.join(','),
      ...(name === 'model' ? { orbit: '0,0,100' } : {}),
    })
  )
}
