import { base } from '../catalog'
import { encode, type Setup, type View } from './sequence'

export const pavement: [number, number, number] = [1.1, 0, -0.72]
export const turnQuestion = 'Could a reflection be the only cue to turn?'
export const turnLimit =
  'A crossing samples visible depth and may find a different object. Frame exit and the 38-step limit both leave a dark tint. Neither proves occlusion. One trace cannot measure readability or frame cost.'

function turn(id: string, label: string, pitch: number, row: number, code: number, description: string) {
  const free: View = [0, 1.75, 3.4, -0.26, pitch]
  const setup: Setup = {
    mask: 255,
    selected: 2,
    mode: 'Isolate',
    compare: true,
    split: 26,
    time: 36,
    shot: 0,
    free,
  }
  const path = base + '/scenes/neon-turn-' + id
  // Pixel coordinates and alpha byte captured alongside the still at 1120 × 630.
  const recorded = { x: 560, y: row, width: 1120, height: 630, code }
  return { label, setup, still: path + '.webp', without: path + '-base.webp', description, recorded }
}

export const turns = [
  turn(
    'a',
    'A · Sign in frame',
    -0.12,
    510,
    21,
    'An orange sign near the top center shows a waving cat. A broken, upside-down copy sits below it on the road.',
  ),
  turn(
    'b',
    'B · Look down',
    -0.36,
    335,
    79,
    'The sign is above the image. Its patch of road has moved up towards the center and lost the cat. Slide all the way left to check that the bumper still reflects.',
  ),
]
export type Turn = (typeof turns)[number]
export function turnFor(s: Setup) {
  if (s.mode === 'Isolate' && s.selected === 2 && s.time === 36 && s.free)
    return turns.find((t) => t.setup.free?.every((v, i) => v === s.free![i]))
}

export function traceResult(code: number) {
  const reason = ['Accepted crossing', 'Frame exit', 'Step limit'][code >> 6]
  return reason && code ? reason + ' · ' + (code & 63) + ' / 38 steps' : 'No road trace at this pixel'
}

export function turnGuide(origin: string, path: string) {
  return {
    question: turnQuestion,
    pavement,
    support: 'Dynamic Wetness remains enabled on both sides. Only camera pitch changes between views.',
    views: turns.map(({ label, setup, still, without, description, recorded }) => ({
      label,
      url: origin + path + encode(setup),
      camera: setup.free,
      still: origin + still,
      without: origin + without,
      description,
      recordedTrace: traceResult(recorded.code),
    })),
    limits: turnLimit,
  }
}
