import { boundary, db, frame, gainAt } from './timing'
import { allocate, alarmTime, pattern } from './towerPlan'
import type { Solo } from './tracks'
type Panel = {
  title: string
  tracks: [Solo, string][]
  prompt: string
  hint: string
  choices?: [string, string]
  trials: [number, number, string, Solo?][]
  note: string
}
export const panels: Record<number, Panel> = {
  290: {
    title: 'The closing gate',
    tracks: [
      ['Bed', 'Motor'],
      ['Cue', 'Latch'],
      ['Hit', 'Slam'],
    ],
    prompt: 'How many clicks can you hear?',
    hint: 'A dip can occur without a latch. Count zero, one or two strikes.',
    trials: [
      [680, 12, 'Two clicks · late dip'],
      [480, 12, 'Two clicks · early dip'],
      [480, 12, 'No clicks · early dip', 'Empty'],
    ],
    note: 'RMS uses separate tracks before master gain from 500 ms up to, but excluding, 580 ms. dBFS is relative to digital full scale.',
  },
  291: {
    title: 'The closing gate',
    tracks: [
      ['Bed', 'Score'],
      ['Cue', 'Lock'],
      ['Hit', 'Reply'],
    ],
    choices: ['Next beat', 'Next bar'],
    prompt: 'Which event does the reply seem to answer?',
    hint: 'Listen for the lock and the next downbeat.',
    trials: [
      [2125, 0, 'Next beat · 375 ms wait'],
      [2125, 1, 'Next bar · 1,875 ms wait'],
    ],
    note: 'The score accents every fourth pulse from beat one. The measured onset is the first nonzero reply frame.',
  },
  292: {
    title: 'The signal tower',
    tracks: [
      ['Bed', 'Winch'],
      ['Cue', 'Ratchet'],
      ['Hit', 'Bell'],
    ],
    choices: ['Reject new', 'Steal lowest'],
    prompt: 'What disappeared?',
    hint: 'Listen for the bright ring and the regular ticking after it.',
    trials: [
      [2, 0, 'Bell rejected · ticking continues'],
      [2, 1, 'Bell admitted · ticking stops'],
      [3, 0, 'Three slots · all three play'],
    ],
    note: 'Solo monitors the track after voice allocation. A silent bell track means the request was refused in this example. A retiring voice fades over its last 4 ms.',
  },
  293: {
    title: 'The signal tower',
    tracks: [
      ['Bed', 'Strings'],
      ['Cue', 'Drum'],
    ],
    choices: ['Follow score', 'Restart drum'],
    prompt: 'Do the strong hits line up?',
    hint: 'Count through two missing beats. Locate the first deep drum after the gap.',
    trials: [
      [2, 0, 'Follow score · next deep hit at 4 s'],
      [2, 1, 'Restart drum · next deep hit at 3 s'],
    ],
    note: 'The meter finds the first beat after the break with a drum sample above 0.4 in absolute amplitude. Only the deep hit crosses that threshold in this recording.',
  },
}
export function eventTable(
  id: number,
  value: number,
  rule: number,
): { prediction: string; rows: string[][] } {
  switch (id) {
    case 290: {
      const motorAt = (ms: number) => db(gainAt(ms, value, rule)).toFixed(1) + ' dB'
      return {
        prediction: rule
          ? 'Predicted hold · ' + (value + 20) + '–' + (value + 120) + ' ms'
          : 'Predicted motor gain · unchanged at 0 dB',
        rows: [
          ['Motion cue', '400 ms'],
          ...(rule
            ? [
                ['Motor falls', value + '–' + (value + 20) + ' ms'],
                ['Hold at −' + rule + ' dB', value + 20 + '–' + (value + 120) + ' ms'],
                ['Recovery', value + 120 + '–' + (value + 240) + ' ms'],
              ]
            : [['Motor gain', 'Unchanged · 0 dB throughout']]),
          ['Motor at first click · 500 ms', motorAt(500)],
          ['Motor at second click · 550 ms', motorAt(550)],
          ['RMS window', '500–580 ms'],
          ['Gate slam', '1,000 ms'],
        ],
      }
    }
    case 291: {
      const reply = boundary(value, rule),
        wait = reply - value
      return {
        prediction: 'Predicted wait · ' + wait + ' ms',
        rows: [
          ['Lock · dry click + lamp', value + ' ms'],
          ['Musical reply', reply + ' ms'],
          ['Wait · 600 ms limit', wait + ' ms · ' + (wait <= 600 ? 'within' : 'over')],
          ['Downbeats', '0, 2,000, 4,000 ms'],
          ['First frame · predicted', frame(reply).toLocaleString('en-US')],
        ],
      }
    }
    case 292: {
      const voices = allocate(value, rule),
        bell = voices[2]
      const decision =
        bell.slot < 0
          ? 'Bell rejected'
          : bell.replaced
            ? 'Bell replaces ' + bell.replaced.toLowerCase()
            : 'Bell takes free slot'
      return {
        prediction: 'At 800 ms · ' + decision,
        rows: voices.map((v) => [
          v.name + ' · ' + v.start + ' ms',
          v.slot < 0
            ? 'Rejected'
            : 'Slot ' +
              (v.slot + 1) +
              (v.replaced ? ' replaces ' + v.replaced : '') +
              ' until ' +
              v.until +
              ' ms',
        ]),
      }
    }
    case 293: {
      const { entry, accent, strokes } = pattern(value, rule)
      return {
        prediction: 'Return at ' + entry / 2 + ' s · drum stroke ' + strokes[entry] + ' of 4',
        rows: [
          ['Strings · downbeats', '0, 2, 4 s'],
          ['Drum silent', '2–' + entry / 2 + ' s'],
          ['Score at return', 'Beat ' + (1 + (entry % 4))],
          ['Drum at return', 'Stroke ' + strokes[entry]],
          ['Predicted deep hit', accent / 2 + ' s'],
        ],
      }
    }
    default:
      throw Error('Unknown audio study')
  }
}
export function indicator(id: number, value: number, ms: number) {
  if (id === 293)
    return ms < 0 ? '○ Ready' : ms >= 2000 && ms < 2000 + 500 * value ? 'Strings only' : 'Strings + drum'
  if (id === 292) return ms < 0 ? '○ Ready' : ms < alarmTime ? '● Running' : '◆ Bell requested'
  if (id === 291) return ms >= value ? '● Locked' : '○ Open'
  return ms < 400 ? '○ Ready' : ms < 1000 ? '◐ Closing' : '● Shut'
}
