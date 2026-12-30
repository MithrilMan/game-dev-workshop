import cuff from './cuffSpec'
import tread from './treadSpec'
import trail from './trailSpec'
import dodge from './dodgeSpec'
import type { ExerciseSpec } from './types'

export const fields: Partial<Record<number, ExerciseSpec>> = {
  148: cuff,
  156: tread,
  164: dodge,
  167: trail,
  174: {
    title: 'Follow a spark through the floor',
    hint: 'Shorten the step from 20 to 10 to 8 ms. Does checking more often guarantee a hit? Then compare two displays of the same 10 ms run at arrival three.',
    method:
      'A point moves at 5 mm/ms along a line. Detection never changes its path. Complete snapshots carry simulation time, position, overlap and the first swept entry so far. A local reorder illustrates one stream without sockets, packet loss, interpolation or collision response.',
    params: [
      ['Sampling step', 0, 2, 1, '', ['20 ms', '10 ms', '8 ms']],
      ['Delivery', 0, 1, 1, '', ['In order', 'Swap arrivals 2 and 3']],
      ['Arrival', 1, 5, 3],
    ],
  },
  239: {
    title: 'Which lights drive the meter?',
    hint: 'Watch the circled stripe in the right lane. Move the lamp from the edge to the center, then set First second to zero. With the lamp off, step cover from 88% to 90%, then 98%.',
    method:
      'The 24 points measure light before exposure. A lamp adds 2 units to one reading. Center weighting counts each of the four central readings three times. The stripe shows the fraction of display white at a separate point on the road.',
    params: [
      ['Tunnel cover', 0, 100, 88, '%'],
      ['First second', 0, 100, 100, '%'],
      ['Lamp', 0, 2, 1, '', ['Off', 'Edge', 'Center']],
      ['Weighting', 0, 1, 0, '', ['Uniform', 'Center weighted']],
      ['Guides', 0, 1, 1, '', ['Hidden', 'Show grid']],
    ],
  },
}
export const fieldKey = (id: number) => (id === 167 || id === 164 ? 'lab' : 'study')
