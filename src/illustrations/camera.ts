import { order } from './order'
import { roomOffset } from './jolt'
import { followGap } from './follow'
import { bokehRims } from './bokehRims'
import { bloomPixels } from './bloomPixels'
import { routes } from './routes'
import { dust } from './dust'
import { valley } from './valley'
import gray from './aces-gray.json'
import {
  pic,
  loop,
  grid,
  noise,
  sin,
  cos,
  pi,
  color,
  alpha,
  group,
  path,
  line,
  rect,
  dot,
  oval,
  text,
  arrow,
  plot,
  poly,
  soft,
  glow,
  box,
  gem,
  tree,
  actor,
  hill,
  clouds,
  lamp,
  solid,
  wall,
  tiles,
  floor,
  V,
  C,
  G,
  O,
  P,
  W,
  B,
  D,
  S,
  hue,
  type Plates,
} from './ink'
const ruins = (offset = 0) =>
  group(offset, 0, hill(68, D) + tree(65, 118, 1.8, G) + tree(185, 110, 1.2, G) + box(120, 98, 1.1))
const fog = (y: number, c = C) => soft(11, oval(120, y, 137, 33, c))
const cone = solid('M108 22L42 117H198L132 22Z', '#ffcb614c')
const marks = (offset = 0) => loop(7, (i) => tree(26 + i * 32 - offset, 110, 0.8, i % 2 ? S : V))
const windowScene = (gain: number, light: number) =>
  rect(12, 13, 216, 114, color(0.14 * gain)) +
  rect(83, 22, 74, 74, color(light)) +
  solid(
    'M113 91V79H95L105 61H99L109 45H105L116 27L127 45H123L133 61H127L137 79H119V91Z',
    color(light * 0.41),
  ) +
  box(47, 97, 0.88, color(0.27 * gain))
const precutPieces = [
  ['M55 22H115L108 65 55 84Z', -1, -1],
  ['M115 22H183V49L108 65Z', 1, -1],
  ['M55 84L108 65 130 118H55Z', -1, 1],
  ['M108 65L183 49V118H130Z', 1, 1],
] as const
export const camera: Plates = {
  190: pic(
    'Intact stone',
    'Four pre-cut pieces',
    'Close the gaps to see four pieces fit one outline. The seams are prepared before the hit. Moving the pieces apart reveals the existing cuts.',
    (b, p) =>
      b
        ? precutPieces
            .map(([d, x, y], i) => group(x * 15 * p, y * 12 * p, path(d, B, 1.3, [S, V, C, S][i])))
            .join('')
        : rect(55, 22, 128, 96, S, 0),
    'Piece separation',
  ),
  191: pic(
    'One wall',
    'After the release',
    'Count the bricks that can move on their own. First the two panels separate. Then only the left panel breaks up. The dots show which groups are still intact.',
    (b, p) => {
      const stage = b ? Math.round(2 * p) : 0
      const shift = stage ? 13 : 0
      const split = stage === 2
      return (
        grid(6, 3, (i, j) => {
          const loose = i < 3 && split
          const x = 26 + i * 32 + (i < 3 ? -shift : shift)
          const y = 61 + j * 18
          return loose
            ? rect(x + 2 + (i - 1) * 7, y + 1 + (j - 1) * 5, 26, 13, V)
            : rect(x, y, 30, 16, i < 3 ? V : C)
        }) +
        loop(2, (i) => {
          if (!i && split) return ''
          const x = i ? 169 + shift : 73 - shift
          return (
            (stage === 0 ? line(120, 12, x, 35, W, 1.6) : '') +
            line(x, 35, x, 56, W, 1.6) +
            dot(x, 35, 6, i ? C : V)
          )
        }) +
        (stage === 0 ? dot(120, 12, 6, O) : text(120, 16, split ? 'Left panel released' : 'Wall released', O)) +
        text(120, 134, ['1 body', '2 bodies', '9 bricks + 1 panel'][stage], W, 12)
      )
    },
    'Break stage',
    (p) => Math.round(2 * p) + ' of 2',
    50,
  ),
  192: pic(
    'Before impact',
    'Rigid rotation',
    'Follow the dark corner dot. An impulse above the center makes the block turn clockwise as it travels. The arc is illustrative and the side lengths stay fixed.',
    (b, p) =>
      floor +
      group(
        95 + (b ? 72 * p : 0),
        84 - (b ? 34 * sin(p * pi) : 0),
        rect(-32, -32, 64, 64, V) + dot(16, -15, 6, B),
        1,
        b ? 90 * p : 0,
      ) +
      (b && p ? dot(95, 84, 3, S) : arrow(18, 65, 62, 65, O, 4)),
    'Time after impact',
  ),
  193: pic(
    'Large pieces alone',
    'With a trail of chips',
    'From above, look for the four curved pieces around the ring. They stay put. Sweep the little chips to the opposite side. Which way would you look for the next clue?',
    (extra, p) => {
      const angle = pi * p
      const tile = grid(6, 5, (i, j) =>
        rect(40 * i, 28 * j, 39, 27, (i + 2 * j) % 3 ? '#293147' : '#30384e', 2),
      )
      const trail = extra
        ? loop(42, (i) => {
            const along = 22 + noise(i + 9) * 78,
              across = (noise(17 * i) - 0.5) * (12 + 0.26 * along)
            const x = 120 + along * cos(angle) + across * sin(angle)
            const y = 70 + 0.54 * (across * cos(angle) - along * sin(angle))
            return poly(x, y, 2 + (102 - along) * 0.034, 3, i % 4 ? '#f39c5d' : '#ffc660', 73 * i)
          })
        : ''
      return (
        tile +
        dot(120, 70, 19, '#ebc381', 1.5) +
        trail +
        [
          [97, 49, -35],
          [148, 55, 50],
          [97, 87, 215],
          [140, 91, 157],
        ]
          .map(([x, y, a]) =>
            group(
              x,
              y,
              solid('M-16 -7Q-1 -13 14 -6L11 9L-4 4L-13 9Z', '#d46439') +
                path('M-16 -7Q-1 -13 14 -6', '#ffc988', 3) +
                path('M-14 -1Q0 -7 12 -1', '#15304a', 7) +
                rect(-4, -6, 6, 6, '#ffb84f', 0),
              1,
              a,
            ),
          )
          .join('')
      )
    },
    'Chip direction',
    (p) => Math.round(p * 180) + '°',
    14,
  ),
  194: pic(
    'Closed door',
    'Damage state',
    'Cross the white 50% damage mark to replace the entire door in one step. Watch the cyan hinge stay put. Collision would need a separate update.',
    (b, p) =>
      floor +
      rect(65, 18, 11, 101, S) +
      (b && p >= 0.5
        ? solid('M76 22H165V41L127 57 142 83 92 64 115 115H76Z', V)
        : rect(76, 22, 89, 93, V) + dot(154, 75, 5, O)) +
      dot(72, 113, 5, C) +
      (b
        ? rect(65, 125, 100, 6, D) +
          rect(65, 125, 100 * p, 6, p < 0.5 ? C : O) +
          line(115, 121, 115, 135, W, 2) +
          text(186, 132, '50%', W, 10)
        : ''),
    'Damage',
    (p) => Math.round(p * 100) + '% · ' + (p < 0.5 ? 'intact' : 'swapped'),
  ),
  195: pic(
    'Original bounds',
    'Vertex shader offset',
    'The cyan vertices move before projection. Purple lines measure their offsets from the original mesh. Its flat collision surface can stay behind.',
    (b, p) =>
      rect(19, 81, 202, 15, D) +
      line(20, 88, 220, 88, S, 1) +
      loop(16, (i) => {
        const x = 23 + 13 * i,
          y = 88 - (b ? 60 * p * (0.5 + 0.5 * sin(i * 0.58)) : 0)
        return line(x, 88, x, y, V, 1) + dot(x, y, 3, C)
      }),
    'Vertex offset',
  ),
  196: pic(
    'Soot on a flat road',
    'Soot over a crater',
    'From above, the same scorch mark covers both roads. Look at the cut through the middle below it. The white ticks across the hole mark the old road level. Widen the mark and compare the orange profiles.',
    (crater, p) => {
      const radius = 0.16 + 0.8 * p
      const profile = loop(221, i => {
        const r = Math.abs(i - 110) / (radius * 78)
        const lift = 0.16 * Math.exp(-(((r - 1) / 0.18) ** 2)) - 0.49 * Math.max(0, 1 - r * r)
        return (i ? 'L' : 'M') + (10 + i) + ' ' + (crater ? 84 - lift * 65 : 84)
      })
      return (
        rect(10, 7, 220, 48, S) +
        loop(10, i => rect(14 + i * 22, 30, 13, 2, W, 0)) +
        oval(120, 31, radius * 78, 20 * radius, D) +
        loop(25, i => {
          const t = i * 2 * pi / 25
          const length = radius * (1 + 0.28 * noise(i))
          return line(120, 31, 120 + 78 * length * cos(t), 31 + 19 * length * sin(t), B, 2)
        }) +
        solid(profile + 'L230 122H10Z', S) +
        loop(22, i => line(10 + i * 10, 84, 15 + i * 10, 84, W, 1)) +
        path(profile, O, 2.5) +
        text(120, 136, crater ? 'Centre drops 0.49 units' : 'No change in height', W)
      )
    },
    'Radius',
    p => (0.16 + 0.8 * p).toFixed(2) + ' units',
    60,
  ),
  197: pic(
    'Current sight only',
    'With explored ground',
    'Move the gold scout left, away from the bridge. Bright tiles are in sight. Gray tiles on the second map remember the route. Black tiles show no information. Watch the red patrol and the bridge separately.',
    (memory, p) => {
      const scout = 5 - Math.round(4 * p)
      const sight = (x: number, y: number) => (x - scout) ** 2 + (y - 2) ** 2 <= 5
      const patrol = sight(7, 2)
      return (
        rect(0, 0, 240, 140, '#111724') +
        grid(9, 5, (i, j) => {
          const x = 12 + i * 24,
            y = 6 + j * 22
          const live = sight(i, j)
          const seen = (i - Math.max(1, Math.min(5, i))) ** 2 + (j - 2) ** 2 <= 5
          if (!live && !(memory && seen)) return rect(x, y, 23, 21, '#03050a')
          const bridge = i === 6 && j === 2
          return (
            rect(x, y, 23, 21, live ? (i === 6 ? '#26749a' : '#398671') : i === 6 ? '#293240' : '#474958') +
            (bridge
              ? rect(x, y + 3, 23, 15, live ? '#ffe9b8' : '#afb0ba', 0) +
                loop(4, (n) => line(x + 4 + n * 5, y + 3, x + 4 + n * 5, y + 18, D, 1.3))
              : '') +
            (i === scout && j === 2 ? dot(x + 11, y + 10, 9, D) + dot(x + 11, y + 10, 6, O) : '') +
            (i === 7 && j === 2 && live
              ? rect(x + 3, y + 2, 17, 17, D) + rect(x + 5, y + 4, 13, 13, '#ff6576', 1)
              : '')
          )
        }) +
        text(120, 131, patrol ? 'Patrol in sight' : 'Patrol out of sight', W, 12)
      )
    },
    'Steps back',
    (p) => Math.round(4 * p) + ' of 4',
    50,
  ),
  198: pic(
    'Open sight line',
    'Wall height test',
    'Raise the wall until it crosses the eye-level ray. The pink dot marks the first hit. A single ray ignores any part of the target still visible above or below it.',
    (b, p) => {
      const height = b ? 100 * p : 0,
        blocked = height >= 67
      return (
        actor(38, 111, 1.23, C) +
        actor(201, 111, 1.23, O) +
        (height ? rect(112, 116 - height, 17, height, S) : '') +
        (blocked ? line(43, 49, 112, 49, C) + dot(112, 49, 5, P) : arrow(43, 49, 189, 49, C)) +
        text(120, 132, blocked ? 'Blocked' : 'Visible', blocked ? P : C)
      )
    },
    'Wall height',
  ),
  199: pic(
    'Solo vision',
    'Shared team vision',
    'Move the second scout away. Shared ground counts once, so the team gains only the part of the second circle outside the first. The area assumes no obstacles.',
    (b, p) => {
      const separation = b ? 108 * p : 0,
        radius = 48,
        x = 65 + separation
      const t = separation / (2 * radius)
      const overlap = t >= 1 ? 0 : (2 * (Math.acos(t) - t * Math.sqrt(1 - t * t))) / pi
      return (
        dot(65, 59, radius, '#30606a') +
        (b ? dot(x, 59, radius, '#30606a') : '') +
        dot(65, 59, radius, C, 1.5) +
        dot(65, 59, 5, C) +
        (b ? dot(x, 59, radius, V, 1.5) + dot(x, 59, 7, V, 2) : '') +
        text(120, 129, (2 - overlap).toFixed(2) + '× solo area', W)
      )
    },
    'Ally distance',
  ),
  200: pic(
    'Wall in the way',
    'Faded obstruction',
    'Fade the bricks over the player. Their opacity falls until the amber silhouette is clear, while both trees keep their original contrast.',
    (b, p) =>
      ruins() +
      actor(120, 114, 1.55, O) +
      alpha(b ? 1 - p : 1, rect(71, 15, 99, 107, D) + wall(71, 15, 99, 107, S)),
    'Fade',
  ),
  201: pic(
    'Order of the blue squares',
    'One patch of the moon',
    'Each square has a turn. At 25% the first four turn blue. Follow square 8 as you move from 46% to 47%. The other fifteen keep their colors.',
    (moon, p) => {
      const count = Math.round(16 * p)
      return (
        grid(4, 4, (x, y) => {
          const rank = 1 + order[x + 4 * (3 - y)]
          const active = rank <= count
          const u = 64 + 28 * x,
            v = 6 + 28 * y
          return (
            rect(u, v, 27, 27, active ? '#2367ce' : moon ? '#ffeca1' : D, 1) +
            (moon ? '' : text(u + 13.5, v + 18, rank, W, 14)) +
            (rank === 8
              ? path('M' + (u + 2) + ' ' + (v + 2) + 'h23v23h-23Z', moon && !active ? B : W, 1.8)
              : '')
          )
        }) +
        text(120, 134, moon ? 16 - count + ' yellow · ' + count + ' blue' : count + ' of 16 covered', W, 13)
      )
    },
    'Opacity',
    (p) => Math.round(p * 100) + '%',
    50,
  ),
  202: pic(
    'Scene depth',
    'Chest alone',
    'Slide the ring from the rock up past the lid. Compare the readings at the same spot. The flat cutouts in this example sit 3 and 6 meters in front of the camera.',
    (selected, p) => {
      const y = 110 - Math.round(100 * p)
      const rock = !selected && y >= 60,
        chest = y >= 28 && y <= 94
      const value = rock ? 'Rock · 3 m' : chest ? 'Chest · 6 m' : 'Empty'
      return (
        rect(0, 0, 240, 116, selected ? '#17233b' : '#22455c', 0) +
        (selected ? '' : solid('M0 6L34 50L55 28L107 90H0ZM240 13L212 48L190 28L148 90H240Z', '#2e6968')) +
        path('M60 94V48Q60 28 82 28H158Q180 28 180 48V94Z', '#6e361d', 1, '#b26034') +
        rect(60, 53, 120, 41, '#70321e', 0) +
        loop(4, (i) => rect(60, 55 + i * 9, 120, 7, '#994624', 0)) +
        loop(2, (i) => rect(77 + i * 76, 29, 10, 64, O, 1)) +
        rect(60, 49, 120, 7, O, 1) +
        rect(60, 88, 120, 6, O, 1) +
        rect(109, 51, 22, 28, '#f1bc64', 4) +
        dot(120, 67, 4, B) +
        rect(118, 67, 4, 9, B) +
        (selected
          ? ''
          : solid('M0 90L38 64L92 60H144L193 57L240 84V116H0Z', '#3c435d') +
            solid('M0 90L38 64L92 60H144L193 57L161 70L47 76Z', '#8a92a4') +
            solid('M38 64L76 116H0V90Z', '#59607c') +
            solid('M193 57L240 84V116H174Z', '#282f46')) +
        alpha(0.64, line(0, y, 108, y, W, 1.3) + line(132, y, 240, y, W, 1.3)) +
        dot(120, y, 8, B, 4) +
        dot(120, y, 8, C, 2) +
        dot(120, y, 2, W) +
        text(120, 133, value, W, 15)
      )
    },
    'Sample height',
    (p) => (p < 0.16 ? 'Below chest' : p <= 0.5 ? 'Behind rock' : p <= 0.82 ? 'On lid' : 'Above chest'),
    43,
  ),
  203: pic(
    'Stencil ID 1',
    'Pixels that pass',
    'Slide the arch over the landscape. The first pass writes 1 inside it and leaves 0 elsewhere. The next pass draws the trees and sun only where the test finds 1.',
    (b, p) => {
      const x = 56 + 128 * p
      const opening = 'M' + (x - 39) + ' 125V60a39 39 0 0 1 78 0V125Z'
      return (
        (b
          ? rect(0, 0, 240, 140, '#396881') +
            tree(70, 120, 1.65) +
            lamp(132, 53) +
            tree(176, 120, 2) +
            '<path fill="' +
            D +
            '" fill-rule="evenodd" d="M0 0H240V140H0Z' +
            opening +
            '"/>'
          : rect(0, 0, 240, 140, D) +
            solid(opening, V) +
            text(x, 84, '1', B, 24) +
            text(x > 120 ? 40 : 200, 84, '0', W, 20)) + path(opening, V, 3)
      )
    },
    'Portal position',
  ),
  204: pic(
    'Everything outlined',
    'Selected item only',
    'Move the selection across three gems. Only the chosen object receives a gold contour on the right, regardless of its material color.',
    (b, p) =>
      loop(3, (i) =>
        group(
          48 + i * 72,
          70,
          (b && i !== Math.round(2 * p) ? '' : path('M0 -27L17 -4L0 28L-17 -4Z', O, 3)) +
            gem(0, 0, 1.18, i === 1 ? C : S),
        ),
      ),
    'Selection position',
    (p) => ['Left', 'Middle', 'Right'][Math.round(2 * p)],
  ),
  205: valley,
  206: pic(
    'No fog',
    'Low fog bank',
    'Lift the fog bank from the valley floor. Trunks disappear into the mist before crowns at the same distance. Here a soft band approximates the height profile.',
    (b, p) => ruins() + (b ? alpha(0.59, soft(12, rect(-30, 150 - 110 * p, 300, 146, C))) : ''),
    'Fog height',
  ),
  207: pic(
    'Wall behind the bank',
    'Move the wall',
    'Look down from above. Both views start on the left. The blue circle is fog and the white strip is a wall. Only the gold part of each path adds mist to the view of the wall.',
    (moving, p) => {
      const wallX = moving ? 40 + 160 * p : 200
      const length = (offset: number) => {
        const half = Math.sqrt(50 ** 2 - offset ** 2)
        const entry = 120 - half
        const end = Math.min(wallX, 120 + half)
        return { entry, end, metres: (Math.max(0, end - entry) / 40).toFixed(2) }
      }
      return (
        alpha(0.25, dot(120, 59, 50, C)) +
        dot(120, 59, 50, C, 1) +
        loop(2, i => {
          const y = 59 - 40 * i
          const { entry, end } = length(40 * i)
          return (
            text(11, y + 4, i ? 'B' : 'A', W, 12) +
            line(20, y, wallX, y, S, 2) +
            (end > entry ? line(entry, y, end, y, O, 5) : '')
          )
        }) +
        rect(wallX, 6, 8, 105, W, 1) +
        text(63, 131, 'A  ' + length(0).metres + ' m', O, 12) +
        text(177, 131, 'B  ' + length(40).metres + ' m', O, 12)
      )
    },
    'Wall distance',
    p => (0.5 + 4 * p).toFixed(2) + ' m',
    50,
  ),
  208: pic(
    'Clear air',
    'Scattering toward the eye',
    'Watch the cyan path. Airborne particles redirect light toward the eye, making the cone visible from the side. The floor stays fixed here to isolate scattering.',
    (b, p) => {
      const amount = b ? p : 0
      return (
        rect(14, 113, 212, 11, D) +
        oval(89, 113, 63, 7, O) +
        rect(72, 14, 34, 7, W) +
        alpha(
          amount,
          solid('M72 21H106L152 113H26Z', '#ffd57488') +
            loop(22, (i) => dot(89 + (noise(i) - 0.5) * (29 + i * 3.4), 25 + i * 4, 1.6, W)),
        ) +
        arrow(89, 24, 89, 109, O) +
        alpha(amount, arrow(89, 61, 185, 76, C, 3) + dot(89, 61, 5, W) + text(152, 49, 'Scattered', C)) +
        path('M188 77Q205 60 222 77Q205 94 188 77Z', W, 1.5, D) +
        dot(205, 77, 5, C) +
        text(205, 102, 'Eye', W, 10)
      )
    },
    'Scattering',
  ),
  209: pic(
    'Sample towards the sun',
    'Where the streaks reach',
    'The dots mark lookups along two lines. A crosses a bright slit. B crosses the divider. Raise the gain and watch the same two pixels in the result. This sketch uses just one row of bright openings.',
    (result, gain) => {
      const along = (at: number, y: number) => 120 + ((at - 120) * (y - 14)) / 40
      const shafts = loop(5, i => {
        const at = 64 + i * 28
        return solid('M120 14L' + along(at - 4, 118) + ' 118H' + along(at + 4, 118) + 'Z', O)
      })
      return (
        (result ? alpha(gain * 0.88, shafts) : '') +
        rect(0, 49, 240, 10, S, 0) +
        loop(5, i => rect(60 + i * 28, 49, 8, 10, O, 0)) +
        lamp(120, 14) +
        loop(2, i => {
          const at = i ? 134 : 92
          const x = along(at, 118)
          const samples = loop(11, j => {
            const y = 30 + j * 8
            return dot(along(at, y), y, j === 3 ? 6 : 1.8, W, j === 3 ? 1.4 : 0)
          })
          return (
            (result ? '' : samples) +
            dot(x, 118, 4, W, 1.6) +
            text(x, 136, i ? 'B' : 'A', W, 12)
          )
        })
      )
    },
    'Shaft gain',
  ),
  210: pic(
    'Low field',
    'High field',
    'The white ticks mark the ground directly below each cloud. The gold line follows the sunlight. Change Sun tilt and compare how far the center of the shadow travels from the white mark.',
    (high, p) => {
      const tilt = Math.round(84 * p) - 42
      const drop = high ? 38.5 : 77,
        y = 22 + drop
      const offset = -Math.tan((tilt * pi) / 180) * drop,
        end = 120 + offset
      return (
        rect(6, y, 228, 133 - y, '#284448') +
        line(6, y, 234, y, G, 3) +
        loop(14, (i) => line(12 + 16 * i, y + 4, 15 + 16 * i, y + 11, '#518262', 2)) +
        rect(end - 18, y - 2, 36, 13, B, 3) +
        loop(high ? 4 : 9, (i) => line(120, 33 + i * 7, 120, 36 + i * 7, W, 1.3)) +
        line(120, 22, end, y, O, 2.1) +
        clouds(120, 22, 0.68) +
        dot(120, 22, 3, B) +
        dot(end, y, 4, O) +
        line(120, y + 4, 120, y + 14, W, 2) +
        text(
          120,
          127,
          tilt
            ? (Math.abs(offset) / 50).toFixed(2) + ' m ' + (offset < 0 ? 'left' : 'right')
            : 'Directly below',
          W,
          14,
        ) +
        line(13, 22, 13, y, C, 1.3) +
        line(9, 22, 17, 22, C, 1.8) +
        line(9, y, 17, y, C, 1.8) +
        text(41, 26 + drop / 2, high ? '0.77 m' : '1.54 m', C, 12)
      )
    },
    'Sun tilt',
    (p) => Math.round(84 * p) - 42 + '°',
    88,
  ),
  211: dust,
  212: pic(
    'High sun',
    'Sun descending',
    'Lower the sun. A longer path through air scatters more blue out of the direct beam. This illustrative sky warms near the horizon first.',
    (b, p) => {
      const t = b ? p : 0
      return (
        loop(40, (i) => {
          const h = i / 39,
            warm = t * t * h
          const channels = [28 + 134 * h + 105 * warm, 80 + 129 * h - 60 * warm, 167 + 88 * h - 150 * warm]
          return rect(0, 3 * i, 240, 4, 'rgb(' + channels.map(Math.round).join(',') + ')', 0)
        }) +
        lamp(163, 22 + 72 * t, 14, W) +
        alpha(t, dot(163, 22 + 72 * t, 14, '#ffd993')) +
        hill(109, D)
      )
    },
    'Sunset progress',
  ),
  213: pic(
    'Fog without shadows',
    'Fog with shadows',
    'Follow the cone past the gray bar. The bar blocks direct light, so the fog in its shadow scatters less light toward you even at the same density.',
    (b, p) =>
      alpha(0.5, fog(74, S)) +
      cone +
      rect(90, 59, 39, 9, S) +
      (b ? alpha(p, solid('M90 67L51 117H139L129 67Z', D)) : ''),
    'Shadow weight',
  ),
  214: pic(
    'Fog density at each window',
    'Light that gets through',
    'Each floor up halves the fog density in this example. Slide the upper lamp away from its observer. When do both paths let the same fraction of light through?',
    (paths, p) => {
      if (!paths)
        return (
          rect(14, 21, 44, 108, S, 2) +
          solid('M7 23L36 3L65 23Z', V) +
          loop(4, (i) => {
            const y = 116 - 27 * i
            const density = 2 ** -i
            return (
              rect(30, y - 7, 12, 14, O, 2) +
              text(82, y + 4, i * 10 + ' m', W, 12) +
              rect(108, y - 5, 65, 10, D, 1) +
              rect(108, y - 5, 65 * density, 10, C, 1) +
              text(206, y + 4, density * 100 + '%', W, 12)
            )
          })
        )
      return loop(2, (i) => {
        const y = 36 + i * 64
        const meters = i ? 100 : Math.round(100 + 200 * p)
        const transmission = 2 ** (-meters / (i ? 100 : 200))
        const x = 26 + 0.62 * meters
        return (
          text(35, y - 17, i ? '0 m' : '10 m', W, 12) +
          text(148, y - 17, meters + ' m path', W, 12) +
          line(27, y, x, y, C, 2) +
          oval(18, y, 9, 6, W) +
          dot(19, y, 3, B) +
          rect(x - 2, y, 4, 10, S, 0) +
          dot(x, y, 6, O) +
          rect(13, y + 15, 107, 9, D, 2) +
          rect(13, y + 15, 107 * transmission, 9, O, 2) +
          text(177, y + 24, Math.round(1000 * transmission) / 10 + '% through', W, 11)
        )
      })
    },
    'Upper path',
    (p) => Math.round(100 + 200 * p) + ' m',
    0,
  ),
  215: pic(
    'Cloud silhouette',
    'Light through the cloud',
    'Follow a column down from the sun. More droplets above a point leave less light for it. In this vertical slice the thick center darkens more than the thin edges.',
    (b, p) => {
      const columns = loop(40, (i) => {
        const x = 21 + i * 5
        const top =
          81 -
          Math.max(
            ...[
              [70, 62, 41],
              [124, 67, 47],
              [174, 46, 26],
            ].map(([u, w, h]) => h * Math.sqrt(Math.max(0, 1 - ((x - u) / w) ** 2))),
          )
        return loop(21, (j) => {
          const y = 30 + j * 3
          return y < top || y > 93 - (x - 120) ** 2 / 710
            ? ''
            : rect(x - 2.5, y, 5.9, 3.9, color(b ? 0.31 + 0.69 * Math.exp((-(y - top) * p) / 32) : 1), 0)
        })
      })
      return (
        rect(0, 0, 240, 140, '#4878ae') +
        hill(119, D) +
        lamp(122, 13, 8, O) +
        columns +
        (b ? loop(3, (i) => arrow(70 + i * 53, 23, 70 + i * 53, [39, 33, 52][i], O, 1.8)) : '')
      )
    },
    'Self-shadow',
  ),
  216: routes,
  217: pic(
    'Isotropic',
    'Forward scattering',
    'The gold arrow points along the incoming beam. Longer cyan spokes indicate more scattering in that direction. Raise directionality to favor light continuing forward.',
    (b, p) =>
      arrow(9, 70, 51, 70, O, 3) +
      loop(28, (i) => {
        const a = (i * pi) / 14,
          r = b ? 49 + p * (84 * Math.pow((1 + cos(a)) / 2, 1 + p * 7) - 38) : 49
        return line(105, 70, 105 + r * cos(a), 70 + r * sin(a), C, 1.5)
      }) +
      dot(105, 70, 5, W),
    'Directionality',
  ),
  218: pic(
    'Cloud cover',
    'Crepuscular rays',
    'Widen the three openings. More sunlit air becomes visible between the shadows. Perspective makes these nearly parallel shafts appear to fan out.',
    (b, p) =>
      lamp(120, 21) +
      (b && p > 0
        ? loop(3, (i) =>
            solid(
              'M' +
                (66.5 + 53 * i - 5.85 * p) +
                ' 42l' +
                (i * 35 - 35 - (16 - 5.85) * p) +
                ' 98h' +
                32 * p +
                'L' +
                (66.5 + 53 * i + 5.85 * p) +
                ' 42Z',
              '#ffdf9a77',
            ),
          )
        : '') +
      hill(119, S) +
      loop(4, (i) => clouds(40 + i * 53, 43, b ? 0.68 - p * 0.15 : 0.68, S)),
    'Gap width',
  ),
  219: pic(
    'A point on the ivory knight',
    'A point farther away',
    'Follow the gold rays to the sensor. The little window beside it shows the spot they make. Narrow the opening without moving the lens. Watch the spot from the more distant point.',
    (far, p) => {
      // For the same thin lens, 1/u + 1/v is constant. Distances are drawing units.
      const u = far ? 78 : 46
      const v = 1 / (1 / 46 + 1 / 75 - 1 / u)
      const half = 2 + 29 * p
      const blur = half * (75 / v - 1)
      return (
        rect(80, 23, 20, 91, '#243856', 9) +
        line(90, 22, 90, 114, '#8399c8', 5) +
        line(90, 68 - half, 90, 68 + half, C, 6) +
        line(165, 23, 165, 113, W, 2) +
        alpha(
          0.16,
          solid(
            'M' + (90 - u) + ' 68 L90 ' + (68 - half) + ' L' + (90 + v) + ' 68 L90 ' + (68 + half) + ' Z',
            O,
          ),
        ) +
        loop(3, (i) => {
          const offset = (i - 1) * half
          return (
            line(90 - u, 68, 90, 68 + offset, O, 1.3) +
            line(90, 68 + offset, 165, 68 - (i - 1) * blur, O, 1.3)
          )
        }) +
        dot(90 - u, 68, 4, W) +
        dot(90 + v, 68, 2.7, W) +
        (far ? line(165, 68 - blur, 165, 68 + blur, O, 3) : '') +
        rect(178, 41, 54, 54, '#0c1022', 7) +
        dot(205, 68, Math.max(1.7, blur), O) +
        text(90, 15, 'Lens', C, 12) +
        text(165, 15, 'Sensor', W, 12) +
        text(205, 109, 'Spot', O, 11) +
        text(120, 132, far ? 'Rays meet before the sensor' : 'Rays meet on the sensor', W, 12)
      )
    },
    'Aperture width',
    (p) => Math.round(((2 + 29 * p) * 100) / 31) + '%',
    95,
  ),
  220: bokehRims,
  221: pic(
    'Instant exposure',
    'During a camera pan',
    'Pan right and the scene slides left across the sensor. Compare the bright windows with the fixed viewfinder. The second image blends 16 samples while the shutter is open.',
    (blur, p) => {
      const length = blur ? 40 * p : 0
      const skyline = (dx: number) =>
        group(
          -dx,
          0,
          rect(0, 0, 284, 119, '#222c50', 0) +
            dot(42, 35, 12, '#586490') +
            loop(7, (i) => {
              const y = 44 + ((i * 17) % 42),
                x = 6 + 42 * i
              return (
                rect(x, y, 36, 117 - y, '#6575ad', 1) +
                rect(x + 3, y - 3, 30, 4, V, 0) +
                grid(3, 3, (a, b) =>
                  rect(x + 5 + a * 10, y + 6 + b * 9, 5, 5, (i + a + b) % 3 ? O : '#303554', 0),
                )
              )
            }),
        )
      return (
        (length ? loop(16, (i) => alpha(1 / (i + 1), skyline((i * length) / 15))) : skyline(0)) +
        path('M102 80V70H112M128 70H138V80M138 93V103H128M112 103H102V93', W, 1.5) +
        line(115, 86, 125, 86, W, 1) +
        line(120, 81, 120, 91, W, 1) +
        text(119, 17, 'Camera pan', W, 10) +
        arrow(157, 14, 205, 14, C, 2) +
        (length > 3 ? arrow(140, 126, 140 - length, 126, O, 2) : dot(140, 126, 2, O)) +
        text(49, 130, 'Image travel', W, 9) +
        text(186, 130, Math.round(length) + ' px', O, 10)
      )
    },
    'Shutter time',
    (p) => Math.round(p * 40) + ' ms',
  ),
  222: pic(
    'Instant exposure',
    'Moving object only',
    'Increase the speed at a fixed exposure. The gold ball contributes to more positions, leaving less light at each. The same trees appear in all 18 samples and stay sharp.',
    (b, p) => {
      const travel = b ? 102 * p : 0
      const frame = (x: number) => rect(0, 0, 240, 75, '#191d33', 0) + dot(x, 59, 14, O)
      return (
        (travel ? loop(18, (i) => alpha(1 / (i + 1), frame(165 - (i * travel) / 17))) : frame(165)) +
        marks() +
        (travel > 8 ? arrow(165 - travel, 27, 165, 27, O) : '') +
        text(120, 130, Math.round(travel) + ' px during exposure', W)
      )
    },
    'Object speed',
    (p) => Math.round(102 * p) + ' px / exposure',
  ),
  223: pic(
    'One pillar in close-up',
    'Movement over one second',
    'Watch the gold diamond against the fixed cyan marks. The dot on the graph measures the same vertical shift as a percentage of the original frame height. Stop at 200 ms, then take one more step. Which way is the room moving?',
    (chart, p) => {
      const offset = roomOffset(p)
      if (!chart)
        return (
          group(
            0,
            -510 * offset,
            rect(91, -55, 58, 260, '#574359') +
              loop(3, (i) => rect(106 + 13 * i, -55, 3, 260, '#c38b44')) +
              rect(81, 66, 78, 8, '#ce9650') +
              solid('M120 45l25 25 -25 25 -25 -25Z', '#291e3c') +
              solid('M120 55l15 15 -15 15 -15 -15Z', '#ffcc54'),
          ) +
          line(32, 70, 94, 70, C, 4) +
          line(146, 70, 208, 70, C, 4)
        )
      const x = 18 + 204 * p
      const value =
        offset === 0
          ? 'Aligned'
          : (offset > 0 ? 'Up ' : 'Down ') +
            (Math.abs(offset) < 0.0005 ? 'under 0.1' : (Math.abs(offset) * 100).toFixed(1)) +
            '%'
      return (
        line(18, 70, 222, 70, S, 1.3) +
        loop(6, (i) => line(18 + 40.8 * i, 66, 18 + 40.8 * i, 74, S, 1)) +
        text(32, 126, '0 ms', W, 11) +
        text(200, 126, '1000 ms', W, 11) +
        plot(201, (i) => [18 + (204 * i) / 200, 70 - 510 * roomOffset(i / 200)], O, 2.4) +
        line(x, 22, x, 111, C, 1.5) +
        dot(x, 70 - 510 * offset, 4, W) +
        text(120, 15, value, W, 12)
      )
    },
    'After impact',
    (p) => Math.round(p * 1000) + ' ms',
    10,
  ),
  224: pic(
    'Positions along the bridge',
    'Through the camera',
    'The runner has stopped. Follow the cyan mark in each view for the next second. Along the bridge the camera catches up with the runner. On screen the center stays put and the bridge slides to the left. When can you see the red flag?',
    (view, p) => {
      // Same stationary decay as Smooth follow, starting after two seconds of travel.
      const distance = followGap(50, 2 + p)
      const camera = 186 - distance * 165
      if (!view)
        return (
          line(25, 65, 215, 65, S, 2) +
          loop(11, (i) => line(186 - 16.5 * i, 60, 186 - 16.5 * i, 70, S, 1)) +
          line(camera, 65, 186, 65, C, 3) +
          text(camera, 22, 'Camera', C, 12) +
          arrow(camera, 30, camera, 56, C, 2) +
          dot(186, 65, 5, O) +
          text(186, 100, 'Runner', O, 12) +
          line(186, 73, 186, 85, O, 1.5) +
          text(120, 126, 'Gap   ' + Math.round(distance * 100) + ' cm', W, 14)
        )
      const x = 120 + (distance * 240) / 6.6
      const far = x + (2.5 * 240) / 6.6
      return (
        rect(0, 98, x + 14.55, 42, D, 0) +
        rect(far, 98, 36, 42, D, 0) +
        rect(x - 10, 98, 20, 5, O, 0) +
        line(far + 9, 43, far + 9, 98, W, 2) +
        rect(far + 9, 43, 12, 11, '#ff6165', 0) +
        actor(x, 98, 0.85, O) +
        line(120, 28, x, 28, C, 2) +
        solid('M120 32l-5 -9h10Z', C) +
        text(120, 15, 'Center', C, 11)
      )
    },
    'After stopping',
    (p) => Math.round(p * 1000) + ' ms',
    0,
  ),
  225: pic(
    'Banners seen from above',
    'Through the camera',
    'The two dots mark the suns on the banners. Open the angle until the edges of the blue triangle reach them. Where do the suns appear in the camera picture?',
    (view, p) => {
      const angle = 60 + 18 * p
      const spread = Math.tan((angle * pi) / 360)
      // The discs sit 8 cm in front of the poles.
      const bearing = 3.5 / 5.07
      const seen = spread >= bearing
      if (!view) {
        const half = 94 * spread
        return (
          rect(80, 10, 80, 101, '#353857', 1) +
          solid('M120 106 L' + (120 - half) + ' 12H' + (120 + half) + 'Z', '#25659e') +
          loop(2, (i) => {
            const s = i ? 1 : -1
            const x = 120 + 66 * bearing * s
            return (
              line(120, 106, 120 + s * half, 12, '#72deff', 2) +
              rect(x - 8, 32, 16, 16, '#bf203b', 2) +
              dot(x, 40, 4, O) +
              text(x + 24 * s, 44, 'Sun', W, 12)
            )
          }) +
          dot(120, 106, 6, W) +
          text(120, 132, 'Camera · ' + angle.toFixed(1) + '°', W, 14)
        )
      }
      const focal = 120 / spread
      return (
        rect(0, 0, 240, 111, '#91bdde', 1) +
        solid('M0 70L47 36L100 67L165 32L240 50V111H0Z', '#837196') +
        solid('M0 111L120 55L240 111Z', '#cd9880') +
        group(
          120,
          55,
          rect(-39, -17, 78, 27, D, 0) +
            rect(-12, -27, 24, 37, B, 0) +
            solid('M-16 -27L0 -47L16 -27Z', D) +
            rect(-8, -11, 16, 21, O, 1) +
            poly(0, 0, 4, 4, W),
          focal / 205,
        ) +
        loop(2, (i) => {
          const x = 120 + (i ? 1 : -1) * focal * bearing
          return group(x, 52, solid('M-8 -36H8V11L0 19L-8 11Z', '#bf203b') + dot(0, -16, 3.8, O), focal / 105)
        }) +
        text(120, 132, seen ? 'Sun centers in view' : 'Sun centers outside', W, 13)
      )
    },
    'Sprint effect',
    (p) => Math.round(p * 100) + '%',
    100,
  ),
  226: pic(
    'Bright source',
    'Lens ghosts',
    'Move the source across the sky. Internal reflections can produce faint ghost images along the guide through the center of the frame. Watch the far ghost move in the opposite direction.',
    (b, p) => {
      const x = 38 + 164 * p
      return (
        lamp(x, 28, 14) +
        (b
          ? line(x, 28, 240 - x, 112, S, 1) +
            dot(120, 70, 3, W) +
            loop(5, (i) =>
              alpha(
                0.32,
                poly(120 + ((120 - x) * (i - 1)) / 3, 70 + 14 * (i - 1), 6 + i * 4, 7, i % 2 ? C : V),
              ),
            )
          : '')
      )
    },
    'Source position',
  ),
  227: pic(
    'Straight grid',
    'Barrel projection',
    'Increase barrel distortion. The center lines stay straight while the outer grid lines bow. Compare the spacing of corner cells with the middle cells.',
    (b, p) => {
      const pt = (x: number, y: number) => {
        const k = b ? 1 / (1 + 0.25 * p * (x * x + y * y)) : 1
        return [120 + x * 101 * k, 70 + y * 59 * k]
      }
      return loop(
        11,
        (i) =>
          plot(25, (j) => pt(i / 5 - 1, j / 12 - 1), C, 1.5) +
          plot(25, (j) => pt(j / 12 - 1, i / 5 - 1), V, 1.5),
      )
    },
    'Lens distortion',
  ),
  228: pic(
    'White bar on black',
    'Black bar on white',
    'These enlarged bars are both eight pixels wide. Red slides left and blue slides right. Add the three rows in each column to get the bottom strip. Watch the left edge of each bar.',
    (dark, p) => {
      const shift = Math.round(p * 4)
      const channels = ['#ff433e', '#4bf473', '#508aff']
      const labels = ['R', 'G', 'B', 'RGB']
      return (
        loop(4, (i) => {
          const top = i === 3 ? 91 : 8 + 24 * i
          return (
            text(20, top + (i === 3 ? 23 : 14), labels[i], i === 3 ? W : channels[i], 12) +
            grid(24, 1, (x) => {
              const bits = [-shift, 0, shift].map((d) => Number((x >= 8 + d && x < 16 + d) !== dark))
              const fill =
                i < 3
                  ? bits[i]
                    ? channels[i]
                    : '#060814'
                  : 'rgb(' + bits.map((n) => 255 * n).join(',') + ')'
              return rect(40 + 8 * x, top, 7.8, i === 3 ? 36 : 20, fill, 0)
            })
          )
        }) + loop(2, (i) => line(104 + i * 64, 81, 104 + i * 64, 88, W, 1.8))
      )
    },
    'Shift per channel',
    (p) => Math.round(p * 4) + ' px',
    50,
  ),
  229: pic(
    'Equal lights',
    'Through the vignette',
    'The lamps start equally bright. Compare the two circled ones. The centre always passes all the light. Widen the fade and watch how much reaches you from the lamp near the edge. Numbers give the fraction passed at each lamp centre.',
    (masked, p) => {
      const gain = (x: number, y: number) => {
        if (!masked) return 1
        const distance = Math.hypot((x - 6) / 6, (y - 3) / 3) / Math.SQRT2
        const t = Math.max(0, Math.min(1, (distance - 0.2) / (0.05 + p * 0.95)))
        return 1 - t * t * (3 - 2 * t)
      }
      return (
        rect(10, 4, 220, 104, '#050508', 6) +
        grid(13, 7, (x, y) => dot(24 + x * 16, 14 + y * 14, 5, color(gain(x, y)))) +
        dot(120, 56, 7.5, C, 1.6) + dot(200, 56, 7.5, O, 1.6) +
        text(60, 128, 'Centre 100%', C, 13) +
        text(177, 128, 'Outer ' + Math.round(gain(11, 3) * 100) + '%', O, 13)
      )
    },
    'Feather',
    (p) => (0.05 + p * 0.95).toFixed(2),
    75,
  ),
  230: pic(
    'Before the pan',
    'After the pan',
    'Follow the dark speck in the gold ring. As the camera turns, the lighthouse slides past it. We have enlarged one frozen pattern so you can follow the same speck across the picture.',
    (after, p) => {
      const x = 157 - (after ? 100 * p : 0)
      return (
        rect(0, 0, 240, 140, '#94aec4') +
        rect(0, 105, 240, 35, '#38607a', 0) +
        solid('M0 130 L43 121 L99 98 L172 95 L240 109 V140 H0Z', '#213645') +
        solid('M' + (x - 12) + ' 42 h24 l8 65 h-40Z', '#ebebdf') +
        rect(x - 17, 35, 34, 10, '#24394a', 1) +
        rect(x - 11, 19, 22, 17, '#ffe5a0', 0) +
        solid('M' + (x - 17) + ' 19 l17 -13 l17 13Z', '#263747') +
        rect(x - 3, 56, 6, 9, '#354554', 0) +
        grid(30, 17, (u, v, i) =>
          alpha(0.36 * noise(i), rect(u * 8, v * 8 + 2, 8, 8, noise(i + 430) < 0.5 ? '#fff' : '#000', 0)),
        ) +
        rect(112, 74, 8, 8, '#122036', 0) +
        dot(116, 78, 11, '#172230', 4) +
        dot(116, 78, 11, '#ffcb51', 2)
      )
    },
    'Pan right',
    (p) => Math.round(100 * p) + '% of turn',
    41,
  ),
  231: pic(
    'Clean glass',
    'Illuminated dust',
    'Follow one dust ring. As glare moves past it, scattered light reveals the dirt and then fades. The ring stays in the same place on the lens.',
    (b, p) => {
      const x = 39 + p * 160
      return (
        glow(x, 63, 45) +
        (b
          ? loop(70, (i) => {
              const u = noise(i) * 215 + 15
              const y = 12 + noise(i + 7) * 111
              return alpha(0.72 - Math.hypot(x - u, 63 - y) / 99, dot(u, y, 2 + noise(i + 3) * 5, O, 1))
            })
          : '')
      )
    },
    'Glare position',
  ),
  232: pic(
    'Clamp to white',
    'Map to display range',
    'Each column starts at the same scene value on both sides. Compare the output percentages. Clamping loses all distinction above white. The simple curve on the right trades brightness for highlight separation.',
    (b, p) =>
      text(120, 17, 'Scene brightness', O, 10) +
      loop(5, (i) => {
        const x = 2 ** (i - 2),
          out = b ? x / (x + 0.2 + p) : Math.min(1, x),
          cx = 34 + i * 43
        return (
          text(cx, 34, x + '×', O) +
          rect(cx - 20, 42, 40, 52, color(out), 2) +
          text(cx, 110, Math.round(out * 100) + '%', W, 10)
        )
      }) +
      text(120, 129, 'Display output', C, 10),
    'Compression',
  ),
  233: pic(
    'Warm the whole picture',
    'Warm lights and cool shadows',
    'Start at zero. Both canals use the same three grays. Follow the three swatches below each view as you raise the strength. Which one stays gray in the second picture?',
    (split, p) => {
      const grade = (value: number) => {
        const shift = p * (split ? (value - 117) * 0.5 : 42)
        return 'rgb(' + [Math.round(value + shift), value, Math.round(value - shift)].join(',') + ')'
      }
      const dark = grade(49),
        stone = grade(117),
        light = grade(201)
      const tower = (x: number, y: number) =>
        group(
          x,
          y,
          rect(-10, 0, 20, 61 - y, dark, 0) +
            dot(0, 0, 10, dark) +
            line(0, -8, 0, -15, dark, 2) +
            rect(-3, 1, 6, 11, light, 2),
        )
      return (
        rect(0, 0, 240, 96, stone, 0) +
        dot(143, 26, 18, light) +
        rect(0, 64, 240, 35, dark, 0) +
        rect(13, 40, 65, 26, dark) +
        rect(189, 47, 51, 20, dark) +
        tower(31, 28) +
        tower(70, 34) +
        tower(204, 29) +
        loop(5, (i) => rect(15 + i * 14, 50, 5, 10, light, 1)) +
        path('M60 66Q127 32 196 66', dark, 12) +
        path('M60 58Q127 24 196 58', dark, 2) +
        loop(8, (i) => rect(80 + 13 * i, 54 + Math.abs(4 - i) * 2, 4, 14, dark, 0)) +
        rect(73, 62, 107, 6, dark, 0) +
        loop(6, (i) =>
          line(
            112 + noise(i) * 8,
            67 + i * 5,
            163 - noise(i + 1) * 18,
            67 + i * 5,
            i % 2 ? stone : light,
            2.4,
          ),
        ) +
        loop(3, (i) => line(24 + i * 4, 71 + i * 7, 46 + i * 3, 71 + i * 7, light, 2.5)) +
        line(185, 80, 219, 80, stone, 2) +
        loop(3, (i) => rect(3 + 79 * i, 104, 75, 31, [dark, stone, light][i], 3))
      )
    },
    'Grade strength',
    undefined,
    90,
  ),
  234: pic(
    'Input color grid',
    'Table lookup',
    'Watch the outlined cell while raising the grade. A lookup table supplies a replacement color for each input. This palette shows a few example mappings from a larger set.',
    (b, p) =>
      tiles(12, 6, (x, y) => hue(x * 30 + (b ? 52 * p * sin(x / 2) : 0), 25 + y * 10 + (b ? 7 * p : 0)), 2) +
      path('M67 50H86V70H67Z', B, 4) +
      path('M67 50H86V70H67Z', W, 2),
    'Grade amount',
  ),
  235: pic(
    'Starting exposure',
    'With compensation',
    'Each pair shows two neighboring patches. The numbers are example light values before clipping. The swatches show what you see when the display cuts off at 1.',
    (adjusted, p) => {
      const gain = adjusted ? 2 ** (4 * p - 2) : 1
      const pair = (x: number, title: string, a: number, b: number) =>
        text(x, 23, title, W, 14) +
        [a, b]
          .map((sample, i) => {
            const value = sample * gain
            const shade = Math.round(255 * (1.055 * Math.min(value, 1) ** (1 / 2.4) - 0.055))
            const left = x + (i - 1) * 51
            return (
              rect(left, 34, i === 0 ? 102 : 51, 68, 'rgb(' + [shade, shade, shade] + ')', 0) +
              text(left + 25.5, 123, value.toFixed(3).replace(/0$/, ''), W, 13)
            )
          })
          .join('')
      return rect(0, 0, 240, 140, '#101623') + pair(62, 'Feathers', 0.1, 0.2) + pair(178, 'Snow', 0.6, 0.8)
    },
    'Compensation',
    (p) => {
      const stops = Math.round(p * 400 - 200) / 100
      return (stops > 0 ? '+' : '') + stops + ' EV'
    },
    75,
  ),
  236: pic(
    'Limit at reference white',
    'Highlight headroom',
    'Bars represent brightness relative to a white surface, even on a standard display. Raise the limit to see which highlights separate first. Dark values stay put.',
    (b, p) => {
      const ceiling = b ? 1 + 3 * p : 1
      return (
        loop(
          4,
          (i) =>
            line(35, 114 - 24 * (i + 1), 222, 114 - 24 * (i + 1), i ? D : W, 1) +
            text(19, 118 - 24 * (i + 1), i + 1 + '×', W, 10),
        ) +
        loop(7, (i) => {
          const x = [0.2, 0.5, 1, 1.5, 2, 3, 4][i],
            v = Math.min(ceiling, x)
          return rect(41 + i * 26, 114 - v * 24, 18, v * 24, x > 1 ? O : C) + text(50 + i * 26, 130, x, W, 10)
        }) +
        line(35, 114 - 24 * ceiling, 222, 114 - 24 * ceiling, O, 1)
      )
    },
    'Highlight headroom',
    (p) => (1 + 3 * p).toFixed(2) + '× white',
  ),
  237: pic(
    'Read as sRGB',
    'Mistaken for linear light',
    'Both artists start with the same gray paint and add one stop of exposure. Follow the numbers down to see where the two pictures first disagree. The last square shows the ACES 2.0 result on an sRGB screen.',
    (wrong, p) => {
      const i = Math.round(p * 100)
      const row = gray[i],
        light = row[wrong ? 2 : 0],
        output = row[wrong ? 3 : 1]
      const patch = (n: number) =>
        'rgb(' +
        Array(3)
          .fill(Math.round(255 * n))
          .join(',') +
        ')'
      const tint = wrong ? O : C
      return (
        rect(0, 0, 240, 140, '#101929', 0) +
        loop(4, (k) => {
          const y = 19 + 34 * k
          const label = ['Texture code', 'ACEScg light', 'One stop up', 'Screen code'][k]
          const v = [p, light, 2 * light, output][k]
          return (
            text(64, y + 4, label, k === 1 ? tint : W, 12) +
            text(157, y + 4, v.toFixed(3), k === 1 ? tint : W, 13) +
            (k === 0 || k === 3
              ? rect(195, y - 12, 32, 24, '#74859a', 4) + rect(196, y - 11, 30, 22, patch(v), 3)
              : '') +
            (k < 3 ? arrow(157, y + 10, 157, y + 21, S) : '')
          )
        })
      )
    },
    'Texture code',
    (p) => p.toFixed(2),
    50,
  ),
  238: pic(
    'Linear clipping',
    'Filmic roll-off',
    'Read the strip below each curve from left to right. The higher the gold line, the paler the strip. Look for the point where the clipped strip turns solid white. Can you still see a change in the other strip?',
    (b, p) => {
      const sigmoid = (x: number) => 1 / (1 + Math.exp(-(5 + 7 * p) * (x - 0.45)))
      const y = (x: number) =>
        112 - 91 * (b ? (sigmoid(x) - sigmoid(0)) / (sigmoid(1) - sigmoid(0)) : Math.min(1, 1.6 * x))
      return (
        path('M22 18V112H222', S, 1) +
        line(22, 21, 222, 21, S, 1) +
        text(48, 15, 'White', W, 10) +
        plot(101, (i) => [22 + i * 2, y(i / 100)], O, 3) +
        loop(100, (i) => {
          const value = (112 - y(i / 100)) / 91
          const gray = Math.round(245 * value)
          return rect(22 + i * 2, 114, 2.4, 9, 'rgb(' + [gray, gray, gray] + ')', 0)
        }) +
        text(120, 136, 'Scene brightness →', W, 10) +
        (b
          ? dot(46, y(0.12), 4, C) +
            text(40, 66, 'Toe', C) +
            dot(182, y(0.8), 4, C) +
            text(189, 65, 'Shoulder', C)
          : text(182, 46, 'Clipped', W))
      )
    },
    'Curve slope',
  ),
  239: pic(
    'Fixed exposure',
    'Automatic exposure',
    'The stone and snow stay in the same light. Give the snow more say in the meter and watch the stone darken. The numbers show linear brightness after exposure. This display stops at 1.',
    (auto, p) => {
      const meter = 0.02 + 0.32 * p
      const gain = auto ? 0.18 / meter : 1
      const sample = (x: number, name: string, v: number) => {
        const value = Math.min(1, v * gain)
        const shade = Math.round(255 * (1.055 * value ** (1 / 2.4) - 0.055))
        return (
          text(x, 18, name, W, 13) +
          rect(x - 48, 26, 96, 46, 'rgb(' + [shade, shade, shade] + ')', 4) +
          text(x, 90, value.toFixed(2) + (v * gain > 1 ? ' · clipped' : ''), W, 12)
        )
      }
      return (
        rect(0, 0, 240, 140, '#101623') +
        sample(63, 'Stone', 0.02) +
        sample(177, 'Snow', 0.34) +
        text(
          120,
          119,
          auto ? '0.18 ÷ ' + meter.toFixed(3) + ' ≈ ' + gain.toFixed(2) + '×' : 'Exposure stays at 1×',
          C,
          13,
        )
      )
    },
    'Snow weight',
    (p) => Math.round(p * 100) + '%',
    10,
  ),
  240: pic(
    'Global exposure',
    'Local exposure',
    'Raise the gain only inside the room. The box emerges while the tree keeps its original contrast. Here a fixed region stands in for a local brightness estimate.',
    (b, p) => windowScene(b ? 1 + 2 * p : 1, 1),
    'Interior gain',
    (p) => (1 + 2 * p).toFixed(2) + '×',
  ),
  241: pic(
    'One card under two lights',
    'One correction for both',
    'The squares show the same grey card by a lamp and by a window. Read red, green and blue in that order. Match all three numbers under the lamp and check what happens beside the window. Values are linear and rounded for display.',
    (adjusted, p) => {
      const amount = adjusted ? p : 0
      return loop(2, (i) => {
        const red = (i ? 0.4 : 0.6) * (1 - amount / 6)
        const blue = (i ? 0.6 : 0.4) * (1 + amount / 4)
        const channels = [red, 0.5, blue]
        const rgb = channels.map((c) => Math.round(255 * (1.055 * c ** (1 / 2.4) - 0.055)))
        const y = 9 + i * 65
        return (
          rect(13, y, 53, 53, 'rgb(' + rgb.join(',') + ')', 4) +
          text(149, y + 20, i ? 'Window' : 'Lamp', W, 14) +
          text(149, y + 42, channels.map((v) => v.toFixed(2)).join(' / '), C, 13)
        )
      })
    },
    'Balance for the lamp',
    (p) => Math.round(p * 100) + '%',
    100,
  ),
  242: bloomPixels,
  243: pic(
    'Clear view',
    'Light scattered across the road',
    'Follow the same arrow beside the headlamp. The veil adds equal light to the road and the paint. The gap stays at two units. How much brighter than the road does the arrow look now?',
    (veiled, p) => {
      const extra = veiled ? Math.round(8 * p) : 0
      const shade = (light: number) => {
        const c = Math.round(255 * (1.055 * (light / 16) ** (1 / 2.4) - 0.055))
        return 'rgb(' + [c, c, c] + ')'
      }
      return (
        rect(8, 8, 224, 85, shade(2 + extra)) +
        solid('M112 78V49H89L130 19L171 49H148V78Z', shade(4 + extra)) +
        glow(42, 34, 28) +
        dot(42, 34, 7, W) +
        text(120, 110, 'Road ' + (2 + extra) + '     Paint ' + (4 + extra), W, 12) +
        text(120, 130, 'Paint is ' + Math.round(200 / (2 + extra)) + '% brighter', O, 12)
      )
    },
    'Light added',
    (p) => Math.round(8 * p) + ' units',
    50,
  ),
  244: pic(
    'Dark blue stone',
    'Bright blue ice',
    'The keys are identical. Lower Color remaining and follow the teeth of each key. Bring the color back to check whether the key moved.',
    (ice, p) => {
      // Mix in linear light. Both the gold and the ice round to sRGB gray 181.
      const surface = (r: number, g: number, b: number) => {
        const channels = [r, g, b].map((n) => (n <= 10 ? n / 3294.6 : ((n / 255 + 0.055) / 1.055) ** 2.4))
        const y = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
        return (
          'rgb(' +
          channels
            .map((c) => {
              const l = y + (c - y) * p
              return Math.round(255 * (l <= 0.0031308 ? l * 12.92 : 1.055 * l ** (1 / 2.4) - 0.055))
            })
            .join(',') +
          ')'
        )
      }
      const gold = surface(249, 163, 39)
      const blue = ice ? surface(36, 197, 238) : surface(24, 44, 86)
      return (
        rect(4, 4, 232, 132, blue, 8) +
        group(
          120,
          70,
          rect(-81, -7, 123, 14, gold, 2) +
            rect(-80, 3, 14, 24, gold, 1) +
            rect(-57, 4, 13, 16, gold, 1) +
            dot(54, 0, 33, gold) +
            dot(54, 0, 19, blue),
          1,
          -16,
        )
      )
    },
    'Color remaining',
    undefined,
    100,
  ),
  245: pic(
    'Outside the display gamut',
    'Mapped toward white',
    'A ring means the sample is outside the triangle. Move all seven toward the white point. Which color has to travel farthest? The tints are clues to the direction of change. This sketch leaves brightness out.',
    (b, p) => {
      const k = 1 - (b ? p * 0.68 : 0)
      let inside = 0
      const samples = loop(7, (i) => {
        const x = 112 + 95 * k * cos(i * 0.9),
          y = 68 + 49 * k * sin(i * 0.9)
        const height = (y - 8) / 95
        const fits = height <= 1 && x >= 112 - 82 * height && x <= 112 + 82 * height
        if (fits) inside++
        const tint = 'hsl(' + i * 51 + ' ' + 81 * k + '% 67%)'
        return dot(x, y, 5.5, tint) + (fits ? '' : dot(x, y, 7.5, W, 1.3))
      })
      return (
        path('M30 103L112 8 194 103Z', W, 1.5, D) +
        dot(112, 68, 3.5, W) +
        samples +
        text(120, 134, inside + ' of 7 in gamut', W, 11)
      )
    },
    'Compression',
  ),
}
