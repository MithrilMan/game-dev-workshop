import { term, termJSON } from '../catalog'
import { locationFor, type Location } from './scenes'
export const modes = ['Build', 'Isolate', 'Remove one'] as const
export type Mode = (typeof modes)[number]

export type Setup = {
  mask: number
  selected: number
  mode: Mode
  split: number
  compare: boolean
  time: number
  shot: number
}
export function encode(s: Setup) {
  return '#mix=' + [s.mask, s.selected, modes.indexOf(s.mode), s.split, +s.compare, s.time, s.shot].join(',')
}

export function sequenceFor(place: Location) {
  const { layers, shots } = place
  const full = layers.reduce((v, l) => v | l.bit, 0)
  const buildTo = (count: number) => layers.slice(0, count).reduce((v, l) => v | l.bit, 0)
  const initial = {
    mask: full,
    selected: place.selected,
    mode: 'Build' as Mode,
    split: 33,
    compare: true,
    time: place.key === 'harbor' ? 16 : 36,
    shot: 0,
  }

  function pair(state: Setup) {
    const { mode, mask, selected } = state
    const { bit, support } = layers[selected]
    if (mode === 'Isolate') return { left: support, right: support | bit, labels: ['Without', 'With'] }
    if (mode === 'Remove one') return { left: full, right: full ^ bit, labels: ['Full scene', 'One removed'] }
    return { left: 0, right: mask, labels: ['Base', mask === full ? 'Full scene' : 'Your mix'] }
  }
  function decode(hash: string): Setup {
    const values = new URLSearchParams(hash.slice(1)).get('mix')?.split(',')
    const limits = [full, layers.length - 1, modes.length - 1, 100, 1, 100, shots.length - 1]
    if (
      !values ||
      values.length !== limits.length ||
      values.some((v, i) => !/^\d+$/.test(v) || +v > limits[i])
    )
      return initial
    const [mask, selected, mode, split, compare, time, shot] = values.map(Number)
    return { mask, selected, mode: modes[mode], split, compare: !!compare, time, shot }
  }
  function makeBrief(s: Setup, origin: string) {
    const { right } = pair(s)
    return [
      'Adapt the following ' +
        place.title +
        ' techniques to the game we are working on. Use the scene as a visual reference. Preserve our art direction and gameplay visibility.',
      'Reference: ' + origin + place.path + encode(s),
      'Inspect the engine, existing render passes, target devices and frame budget first. Explain which steps are already present, which would help and what each would cost. Confirm any missing constraints with me.',
      ...layers
        .filter((l) => right & l.bit)
        .map(({ id, task, method }) => {
          const t = term(id)
          return (
            t.title +
            ' — ' +
            task +
            '\nScene model: ' +
            method +
            '\n' +
            origin +
            t.path +
            '\n' +
            origin +
            termJSON(t)
          )
        }),
      'Check the original sources and engine documentation. Work within the authorized scope. Test changes individually at the same camera pose and time. Show me before and after frames, timings and trade-offs, with links to the relevant lessons.',
    ].join('\n\n')
  }

  return { initial, pair, buildTo, decode, makeBrief }
}
export function isolatedScene(id: number) {
  const place = locationFor(id)
  if (!place) return
  const selected = place.layers.findIndex((l) => l.id === id)
  return place.path + encode({ ...sequenceFor(place).initial, mode: 'Isolate', split: 50, selected })
}
