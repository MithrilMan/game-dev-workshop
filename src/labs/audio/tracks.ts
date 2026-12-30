import { base } from '../../catalog'
import { rate } from './timing'
const samples = new Map<string, Promise<AudioBuffer>>()
export function sample(ctx: OfflineAudioContext, name: string) {
  let data = samples.get(name)
  if (!data) {
    data = fetch(base + '/audio/' + name + '.wav')
      .then(async (response) => {
        if (!response.ok) throw Error('Missing audio')
        return ctx.decodeAudioData(await response.arrayBuffer())
      })
      .catch((e) => {
        samples.delete(name)
        throw e
      })
    samples.set(name, data)
  }
  return data
}

export type Solo = 'Mix' | 'Bed' | 'Cue' | 'Hit' | 'Empty'
export const master = 0.8

export function mixer(ctx: OfflineAudioContext, tracks: AudioBuffer) {
  const data = [0, 1, 2].map((n) => tracks.getChannelData(n))
  function listen(mode: Solo) {
    const buffer = ctx.createBuffer(1, tracks.length, rate)
    const out = buffer.getChannelData(0)
    const weights = { Mix: [1, 1, 1], Cue: [0, 1, 0], Bed: [1, 0, 0], Hit: [0, 0, 1], Empty: [1, 0, 1] }[mode]
    for (let i = 0; i < out.length; i++)
      out[i] = master * (weights[0] * data[0][i] + weights[1] * data[1][i] + weights[2] * data[2][i])
    return buffer
  }
  return listen
}
