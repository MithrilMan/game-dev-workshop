import { grainSpectrum } from './grainSpectrum'
import { throws } from './throw'
import { poses } from './motion-poses'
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
  star,
  soft,
  glow,
  gem,
  actor,
  lamp,
  solid,
  tiles,
  V,
  C,
  G,
  O,
  P,
  W,
  B,
  D,
  S,
  R,
  type Plates,
} from './ink'
const target = (x: number, y: number) => dot(x, y, 11, O, 2) + dot(x, y, 4, O)
const arc = (a: number, r: number) => [67 + r * cos(a), 109 - r * sin(a)]
const rock = (x: number, y: number, k = 1) =>
  group(
    x,
    y,
    poly(0, 0, 14, 5, S) + solid('M0 -14L13 -4 0 2 -13 -4Z', V) + solid('M0 2L13 -4 8 11 -7 11Z', D),
    k,
  )
const spark = (x: number, y: number) => star(x, y, 0.75, O) + glow(x, y, 9)
export const motion: Plates = {
  ...poses,
  152: pic(
    'Tracked markers',
    'Reconstructed joints',
    'Scrub a simulated arm raise. Only the elbow and wrist markers move. The fitted pose connects those observations into a chain.',
    (b, p) => {
      const a = 1 - 1.94 * p
      const elbowX = 129 + 24 * cos(a),
        elbowY = 62 + 24 * sin(a)
      const wristX = elbowX + 22 * cos(a - 0.39),
        wristY = elbowY + 22 * sin(a - 0.39)
      return (
        (b
          ? dot(120, 42, 10, S) +
            path('M99 117L120 89 141 117M120 89V50M86 96L111 62H129', S, 7) +
            line(129, 62, elbowX, elbowY, S, 7) +
            line(elbowX, elbowY, wristX, wristY, S, 7)
          : '') +
        [
          [120, 42],
          [111, 62],
          [129, 62],
          [120, 89],
          [86, 96],
          [elbowX, elbowY],
          [wristX, wristY],
          [99, 117],
          [141, 117],
        ]
          .map(([x, y]) => dot(x, y, 4, C))
          .join('')
      )
    },
    'Capture time',
    (p) => p.toFixed(2) + ' s',
  ),
  153: pic(
    'Five recorded paths',
    'Selected clip',
    'Steer the gold targets between recorded paths. The cyan clip switches when a different path comes closer. Only the desired path moves continuously. This example holds pose matching constant.',
    (b, p) => {
      const curve = (turn: number, t: number) => [49 + 158 * t, 70 + turn * t * t]
      const desired = 100 * p - 50
      const choice = Math.round(4 * p)
      return (
        actor(30, 99, 0.94) +
        loop(5, (i) => {
          const chosen = b && i === choice
          return plot(31, (j) => curve(i * 25 - 50, j / 30), chosen ? C : S, chosen ? 4 : 1.6)
        }) +
        loop(4, (i) => {
          const [x, y] = curve(desired, (i + 2) / 5)
          return dot(x, y, 4.4, B) + dot(x, y, 3, O)
        }) +
        text(68, 130, b ? 'Clip ' + (choice + 1) : 'Desired path', b ? C : O, 11)
      )
    },
    'Desired turn',
    (p) => (p === 0.5 ? 'Straight' : Math.abs(Math.round(p * 200 - 100)) + '% ' + (p < 0.5 ? 'up' : 'down')),
  ),
  156: pic(
    'Unadjusted stride',
    'Ground-corrected pose',
    'Raise the step under the right foot. A ground probe locates the tread, then the knee bends to keep the sole on top.',
    (b, p) => {
      const tread = 113 - 45 * p
      const ankle = b ? tread - 5 : 108
      // Intersect two circles at the knee, keeping both bone lengths fixed.
      const dx = 43,
        dy = ankle - 41,
        span = Math.hypot(dx, dy)
      const along = (37.5 ** 2 - 45.5 ** 2 + span ** 2) / (2 * span)
      const lift = Math.sqrt(37.5 ** 2 - along ** 2)
      const kx = 115 + (dx * along + dy * lift) / span
      const ky = 41 + (dy * along - dx * lift) / span
      return (
        path('M18 113H117V' + tread + 'H220', S, 4) +
        path('M81 108L92 69 115 41', V, 8) +
        line(115, 41, kx, ky, V, 8) +
        line(kx, ky, 158, ankle, V, 8) +
        dot(kx, ky, 4, O) +
        line(157, ankle, 175, ankle, b ? C : P, 6) +
        arrow(183, 28, 183, tread - 2, O)
      )
    },
    'Step height',
    (p) => Math.round(45 * p) + ' cm',
  ),
  160: pic(
    'Before the drop',
    'After the drop',
    'The top point is pinned. Gravity has pulled the two free points down by 4 cm. One pass fixes the upper link, then the lower link. Watch which length changes when the middle point moves.',
    (after, p) => {
      let middle = after ? 14 : 10,
        bottom = after ? 24 : 20
      for (let i = 0; i < Math.round(p * 8); i++) {
        if (i % 2 === 0) middle = 10
        else {
          const share = (bottom - middle - 10) / 2
          middle += share
          bottom -= share
        }
      }
      const point = (y: number) => 16 + 4.5 * y
      const link = (a: number, b: number) => {
        const c = b - a === 10 ? C : P
        return (
          line(86, point(a), 86, point(b), c, 5) + text(156, point((a + b) / 2) + 5, b - a + ' cm', W, 15)
        )
      }
      return (
        line(44, 11, 128, 11, S, 4) +
        loop(2, (i) => line(45, point(10 + i * 10), 74, point(10 + i * 10), W, 1.5)) +
        link(0, middle) +
        link(middle, bottom) +
        dot(86, 16, 8, O) +
        dot(86, point(middle), 7, W) +
        dot(86, point(bottom), 7, W) +
        text(157, 20, 'Pin', O, 13)
      )
    },
    'Corrections',
    (p) => Math.round(p * 8) + ' of 8',
    0,
  ),
  161: pic(
    'Three guide curves',
    'Strands between guides',
    'Follow the three gold curves in both views. The fine strands interpolate between them. Raise frizz to spread individual tips without moving roots or guides.',
    (b, p) => {
      const strand = (t: number, k: number, c: string, width: number) =>
        path('M' + (52 + 119 * t) + ' 24q-31 50 ' + (32 * t + k) + ' 89', c, width)
      return (
        (b ? loop(47, (i) => strand((i + 1) / 48, p * 42 * (noise(i) - 0.5), V, 1.3)) : '') +
        loop(3, (i) => strand(i / 2, 0, O, 2.7) + dot(52 + (119 * i) / 2, 24, 3, O))
      )
    },
    'Frizz',
  ),
  162: pic(
    'Curved strips',
    'Textured hair cards',
    'Paint more strands on each card. The number of curved strips stays at five, even as the gaps between hairs close.',
    (b, p) => {
      const strands = 2 + Math.round(10 * p)
      return loop(5, (i) =>
        group(
          46 + 29 * i,
          25,
          b
            ? loop(strands, (j) => {
                const x = (20 * j) / (strands - 1) - 10
                return solid(
                  'M' +
                    x +
                    ' 0q-25 43 18 ' +
                    (81 + 11 * noise(j)) +
                    'Q' +
                    (x - 21) +
                    ' 43 ' +
                    (x + 2.7) +
                    ' 0Z',
                  j % 2 ? V : P,
                )
              })
            : path('M0 0Q-25 43 18 90', S, 24),
          1,
          i * 5 - 11,
        ),
      )
    },
    'Strands per card',
    (p) => String(2 + Math.round(10 * p)),
  ),
  163: throws,
  164: pic(
    'Warning begins',
    'Approaching impact',
    'Watch the warning fill up. The rim marks where damage will land and the growing pink area tells you when. At impact the fill reaches the rim. The cyan character remains clear.',
    (b, p) =>
      oval(98, 86, 68, 32, R, 2) +
      (b ? alpha(0.4, oval(98, 86, 68 * p, 32 * p, P)) : '') +
      actor(188, 89, 0.94, C),
    'Warning elapsed',
    (p) => (p === 1 ? 'Impact' : Math.round(100 * p) + '%'),
  ),
  165: pic(
    'Approach',
    'Contact frame',
    'Follow both sword tips to the centre. On contact the blades turn to silhouettes and a burst replaces the gap. This single frame is held still for inspection.',
    (contact, p) => {
      const blade = (sign: number, tint: string) =>
        group(
          120 + (contact ? 0 : 10 * sign),
          62,
          rect(-107, -4, 30, 8, contact ? B : S) +
            rect(-87, -18, 7, 36, contact ? B : O, 3) +
            dot(-108, 0, 6, contact ? B : O) +
            solid('M-80 -8H-16L0 0 -16 8H-80Z', contact ? B : tint) +
            (contact ? '' : solid('M-80 -8H-16L0 0H-80Z', W)) +
            dot(-83, 0, 5, contact ? W : D),
          1,
          sign < 0 ? -31 : 211,
        )
      const burst =
        loop(12, (i) =>
          group(120, 62, solid('M-7 0L0 -54 7 0Z', B), (0.44 + 0.56 * p) * (i % 2 ? 0.61 : 1), i * 30),
        ) +
        star(120, 62, 1.1 + p * 1.6, O) +
        star(120, 62, 0.6 + p, W)
      return (contact ? rect(4, 4, 232, 132, W) : '') + blade(-1, V) + blade(1, C) + (contact ? burst : '')
    },
    'Burst size',
  ),
  166: pic(
    'Aim once',
    'Follow the lift',
    'Start with the lift at the bottom. Raise it and watch the gold ring. The first beam keeps the original destination. The second uses the current position of the socket.',
    (follow, p) => {
      const y = 110 - p * 80
      const end = follow ? y : 110
      return (
        rect(0, 0, 240, 140, '#101722') +
        rect(194, 8, 24, 124, D) +
        loop(11, (i) => line(195, 110 - i * 8, i % 5 === 0 ? 217 : 210, 110 - i * 8, S, 2)) +
        path('M33 59L51 89 33 120 15 89Z', C, 2, '#0f79a6') +
        path('M33 59L40 89 33 120 26 89Z', W, 1, C) +
        line(20, 79, 46, 79, O, 3) +
        line(20, 99, 46, 99, O, 3) +
        rect(180, y - 12, 44, 24, '#526788', 4) +
        rect(176, y - 16, 52, 5, O, 1) +
        soft(4, line(49, 89, 181, end, C, 9)) +
        line(49, 89, 181, end, C, 5) +
        line(49, 89, 181, end, W, 2) +
        glow(49, 89, 17, C) +
        target(181, y) +
        (end === y ? star(181, y, 0.78, W) : '') +
        text(73, 24, end === y ? 'Centered' : 'Off center', end === y ? C : P, 14)
      )
    },
    'Lift height',
    (p) => Math.round(p * 200 - 100) + ' cm',
    90,
  ),
  167: pic(
    'Sparse samples',
    'Ribbon strip',
    'Each cyan bar records the blade at one instant. The trail joins consecutive tips and bases. Increase the sample count to round out the corners without changing the start or end pose.',
    (b, p) => {
      const n = b ? 2 + Math.round(p * 18) : 2
      return (
        loop(n + 1, (i) => {
          const a = 0.06 + (i * 1.55) / n,
            [x, y] = arc(a, 91),
            [u, v] = arc(a, 47)
          return line(x, y, u, v, C, 1.6) + dot(x, y, 3, O)
        }) +
        plot(n + 1, (i) => arc(0.06 + (i * 1.55) / n, 91), V, 4) +
        plot(n + 1, (i) => arc(0.06 + (i * 1.55) / n, 47), V, 4)
      )
    },
    'Samples',
    (p) => String(3 + Math.round(p * 18)),
  ),
  168: pic(
    'Camera-facing sprites',
    'Spinning mesh fragments',
    'Watch the gold faces turn out of sight. Mesh fragments expose new triangles and change silhouette as they spin. The flat sprites keep facing the camera at the same spawn points.',
    (b, p) =>
      grid(4, 3, (i, j, k) => {
        const x = 38 + 55 * i + 10 * (noise(k) - 0.5),
          y = 30 + 40 * j + 7 * (noise(k + 77) - 0.5)
        const yaw = (noise(k) - 0.5) * pi * 0.44 + p * pi
        const radius = 12 + 4 * noise(k + 13)
        const fragment = loop(4, (n) => {
          const a = yaw + (n * pi) / 2
          // Front-facing sides of a spinning square bipyramid in orthographic view.
          const u = radius * sin(a),
            v = radius * sin(a + pi / 2)
          if (v <= u) return ''
          const shade = cos(a + pi / 4 + 0.6)
          return (
            solid('M' + u + ' 0L0 -18 ' + v + ' 0Z', n === 3 ? O : color(0.57 + 0.3 * shade)) +
            solid('M' + u + ' 0L0 18 ' + v + ' 0Z', color(0.23 + 0.21 * shade))
          )
        })
        return group(
          x,
          y,
          b ? fragment : rect(-radius, -radius, 2 * radius, 2 * radius, V),
          0.96,
          30 * noise(k + 12) - 15,
        )
      }),
    'Mesh rotation',
    (p) => Math.round(p * 180) + '°',
  ),
  169: pic(
    'Animation atlas',
    'Selected frame',
    'Follow the highlighted cell from left to right across each row. The particle plays these eight drawings in sequence. Its ring expands and thins while the spark shrinks.',
    (b, p) => {
      const n = Math.min(7, Math.floor(p * 8)),
        frame = (f: number) =>
          rect(-21, -21, 42, 42, n === f ? V : D) +
          dot(0, 0, 3 + f * 2, O, 5 - f * 0.55) +
          star(0, 0, 1.3 - f * 0.14, W)
      return b
        ? group(120, 70, frame(n), 2.52)
        : grid(4, 2, (x, y, i) => group(49 + 47 * x, 47 + y * 47, frame(i)))
    },
    'Particle age',
    (p) => 'Frame ' + (1 + Math.min(7, Math.floor(8 * p))) + ' / 8',
  ),
  170: pic(
    'Five spots on the curtain',
    'What the player sees',
    'Follow the middle spot. Its mask value stays at 50%. Move the cutoff from 44% to 51%, one step at a time. Here the glowing strip is six percentage points wide.',
    (result, p) => {
      const cut = Math.round(100 * p)
      const state = (value: number) => (value < cut ? 'Sky' : cut > 0 && value < cut + 6 ? 'Rim' : 'Silk')
      return (
        text(120, 20, result ? 'Middle spot · ' + state(50) : 'Fixed mask', W, 14) +
        loop(5, (i) => {
          const val = [26, 47, 50, 53, 73][i]
          const x = 34 + i * 43
          const kind = state(val)
          const light = 'hsl(0 0% ' + val + '%)'
          return (
            rect(
              x - 21,
              35,
              42,
              61,
              result ? (kind === 'Silk' ? '#6236a0' : kind === 'Rim' ? '#ff8b21' : '#184475') : light,
              1,
            ) +
            (result
              ? kind === 'Silk'
                ? path('M' + (x - 18) + ' 64h36', O, 3) + solid('M' + x + ' 53l10 11-10 11-10-11Z', W)
                : kind === 'Rim'
                  ? line(x - 17, 65, x + 17, 65, '#fff2a1', 9)
                  : star(x - 6, 55, 0.9, W) + dot(x + 9, 77, 2, C)
              : '') +
            text(x, 118, result ? kind : val + '%', W, 13)
          )
        }) +
        path('M99 31v-3h42v3M99 99v4h42v-4', C, 2.4)
      )
    },
    'Cutoff',
    (p) => Math.round(p * 100) + '%',
    47,
  ),
  171: pic(
    'Two bright objects',
    'Bloom selection',
    'Raise the bloom strength. A mask sends only the crystal into the blur, so its cyan halo grows brighter. The white lamp stays sharp despite its brightness.',
    (b, p) => (b ? soft(10, alpha(p, dot(68, 70, 38, C))) : '') + gem(68, 70, 1.7, C) + dot(175, 70, 18, W),
    'Halo strength',
  ),
  172: pic(
    'One second of life',
    'Your lifetime',
    'Both fires produce 200 sparks per second. Each column holds half a second of births, youngest on the left. A dot stands for ten sparks still alive.',
    (right, p) => {
      const columns = right ? 1 + Math.round(5 * p) : 2
      return (
        text(120, 17, columns * 100 + ' live sparks', W, 13) +
        loop(6, i => {
          const x = 14 + i * 36
          return (
            rect(x, 26, 32, 71, D) +
            (i < columns
              ? loop(10, j => dot(x + 10 + (j % 2) * 12, 36 + Math.floor(j / 2) * 13, 4, i === 0 ? W : O))
              : '') +
            text(x + 16, 111, String((i + 1) / 2), W, 10)
          )
        }) +
        text(120, 130, 'Age up to (seconds)')
      )
    },
    'Lifetime',
    p => (1 + Math.round(5 * p)) / 2 + ' s',
    60,
  ),
  173: pic(
    'One spark',
    'Contacts reported to the game',
    'Wind the clock back to zero. Follow the spark down the steps. Each time it lands, the game receives the step number and the time of contact. The last step catches the spark.',
    (log, p) => {
      const ms = Math.round(2000 * p)
      const hits = [500, 1100, 1600]
      if (log)
        return loop(3, (i) => {
          const ready = ms >= hits[i],
            y = 26 + i * 44
          return (
            rect(6, y - 19, 228, 37, ready ? '#21413b' : D, 7) +
            (ready ? spark(26, y) : dot(26, y, 6, S, 1.5)) +
            text(77, y + 5, 'Step ' + (i + 1), W, 15) +
            text(175, y + 5, ready ? hits[i] + ' ms' : 'Waiting', ready ? C : W, 15)
          )
        })
      const pos = (t: number) => {
        const j = hits.filter((m) => t >= m).length
        if (j === 3) return [180, 108]
        const start = j ? hits[j - 1] : 0
        const dt = (t - start) / 1000,
          total = (hits[j] - start) / 1000
        return [20 + 0.1 * t, 27 + 27 * j + (27 * dt) / total - 360 * dt * (total - dt)]
      }
      const [x, y] = pos(ms)
      return (
        solid('M0 60H98V87H156V114H240V140H0Z', D) +
        loop(3, (i) => {
          const y = 60 + 27 * i,
            active = ms >= hits[i]
          return (
            line([0, 98, 156][i], y, [98, 156, 240][i], y, active ? O : S, 3) +
            text([68, 128, 178][i], y + 19, String(i + 1), W, 15)
          )
        }) +
        loop(33, (i) => {
          const [cx, cy] = pos(50 * i)
          return dot(cx, cy, 1.7, i * 50 <= ms ? O : S)
        }) +
        spark(x, y) +
        dot(x, y, 4.2, W)
      )
    },
    'Time since launch',
    (p) => Math.round(2000 * p) + ' ms',
    67,
  ),
  174: pic(
    'Incoming velocity',
    'Outgoing velocity',
    'On this frictionless floor the horizontal speed stays fixed. The cyan arrow gains height as restitution returns more of the incoming vertical speed.',
    (after, p) => {
      const y = 106 - 79 * p
      return (
        rect(12, 110, 216, 17, D) +
        loop(15, (i) => line(15 + i * 14, 123, 24 + i * 14, 114, S, 1.8)) +
        line(11, 110, 229, 110, W, 2) +
        loop(12, (i) => dot(116, 12 + i * 8, 1.6, S)) +
        alpha(
          after ? 0.33 : 1,
          solid('M49 27V106H116Z', '#644739') +
            path('M49 27V106H116', O, 1.8) +
            line(49, 27, 116, 106, O, 4) +
            group(114, 104, solid('M0 0L-14 -7V7Z', O), 1, (Math.atan2(79, 67) * 180) / pi),
        ) +
        (after
          ? solid('M116 106H183V' + y + 'Z', '#16536a') +
            path('M116 106H183V' + y, C, 1.8) +
            line(116, 106, 183, y, C, 4) +
            group(183, y, solid('M0 0L-14 -7V7Z', C), 1, (Math.atan2(y - 106, 67) * 180) / pi) +
            dot(183, 106, 2.4, W)
          : '') +
        dot(116, 106, 5, W)
      )
    },
    'Restitution',
  ),
  175: pic(
    'One sample',
    'Vector field',
    'Slide along the center row. The gold arrow isolates the acceleration at one cell in the field. Its direction changes with the sample position even though the surrounding field stays fixed.',
    (b, p) =>
      grid(10, 5, (i, j) => {
        const x = 25 + i * 21,
          y = 24 + j * 23,
          a = j * 0.5 + i * 0.38 - 2.2,
          selected = i === Math.round(9 * p) && j === 2
        return b || selected
          ? arrow(x, y, x + 14 * cos(a), y - 13 * sin(a), selected ? O : C, selected ? 3 : 1.6)
          : dot(x, y, 1.8, D)
      }),
    'Sample column',
    (p) => String(1 + Math.round(9 * p)),
  ),
  176: pic(
    'Walk downhill',
    'Walk along a contour',
    'Both dots start on the same ring around a hollow. Rewind to zero and compare the arrows. They have the same length at the start. Only the dot on the left crosses into darker ground.',
    (curl, p) => {
      const t = 4 * p
      const x = 103 + 46 * (curl ? cos(t) : Math.exp(-t))
      const y = 70 + (curl ? 46 * sin(t) : 0)
      const ink = curl ? C : O
      return (
        dot(103, 70, 64, '#3a4b70') +
        loop(
          4,
          (i) =>
            dot(103, 70, 61 - i * 15, ['#304368', '#243457', '#152443', '#081329'][i]) +
            dot(103, 70, 61 - i * 15, '#7888a7', 1),
        ) +
        text(192, 75, 'Start', W, 14) +
        line(156, 70, 169, 70, W, 1.4) +
        (curl
          ? plot(51, (i) => [103 + 46 * cos((t * i) / 50), 70 + 46 * sin((t * i) / 50)], ink, 3)
          : line(149, 70, x, y, ink, 3)) +
        dot(149, 70, 4, W, 1.5) +
        arrow(x, y, x - 26 * (curl ? sin(t) : Math.exp(-t)), y + (curl ? 26 * cos(t) : 0), W, 2.4) +
        dot(x, y, 7, B) +
        dot(x, y, 5, ink) +
        dot(x, y, 2, W)
      )
    },
    'Travel time',
    (p) => (4 * p).toFixed(2) + ' s',
    52,
  ),
  177: pic(
    'One octave',
    'Layered gradient noise',
    'Add two shorter wavelengths to the same hill profile. The dotted white trace preserves the original slopes so you can pick out the new ridges.',
    (layered, p) => {
      const height = (j: number, t: number) =>
        74 - 43 * (perlin(j / 50) + t * (0.55 * perlin(j / 20) + 0.28 * perlin(j / 8)))
      const t = layered ? p : 0
      return (
        loop(3, (i) =>
          plot(
            153,
            (j) =>
              j === 0
                ? [15, 126]
                : j === 152
                  ? [225, 126]
                  : [15 + 1.4 * (j - 1), height(j - 1, t) + (126 - height(j - 1, t)) * 0.31 * i],
            [G, '#44aeab', '#5e6da3'][i],
            2,
            ['#247c75', '#245375', '#383860'][i],
          ),
        ) +
        plot(151, (j) => [15 + 1.4 * j, height(j, t)], G, 3) +
        (layered ? loop(31, (i) => dot(15 + 7 * i, height(i * 5, 0), 1.6, W)) : '')
      )
    },
    'Fine detail',
  ),
  178: pic(
    'Distance to the white ring',
    'Nearest cells',
    'Move the amber seed toward the white ring. The shortest line picks its color. Where two distances tie, the cell boundary crosses the ring. This grid samples the cells at pixel centers.',
    (b, p) => {
      const pts = [
        [30 + 58 * p, 38],
        [139, 36],
        [44, 102],
        [111, 83],
        [198, 76],
        [168, 117],
      ]
      const colors = [O, C, P, V, G, S]
      const distance = (x: number, y: number) => pts.map(([u, v]) => Math.hypot(u - x, v - y))
      const qx = 16 + (17.5 * 208) / 42,
        qy = 14 + (4.5 * 112) / 22
      const distances = distance(qx, qy)
      const nearest = distances.indexOf(Math.min(...distances))
      return (
        (b
          ? tiles(
              42,
              22,
              (x, y) => {
                const u = 16 + ((x + 0.5) * 208) / 42,
                  v = 14 + ((y + 0.5) * 112) / 22,
                  ds = distance(u, v)
                return colors[ds.indexOf(Math.min(...ds))]
              },
              0,
            )
          : pts
              .map(([x, y], i) => line(qx, qy, x, y, i === nearest ? colors[i] : D, i === nearest ? 3 : 1.6))
              .join('')) +
        pts.map(([x, y], i) => dot(x, y, 5, b ? B : colors[i])).join('') +
        dot(qx, qy, 7, B, 3.8) +
        dot(qx, qy, 7, W, 2) +
        dot(qx, qy, 3, colors[nearest])
      )
    },
    'Seed position',
  ),
  179: grainSpectrum,
  180: pic(
    'Where the stripe is stored',
    'Where the stripe appears',
    'Read the middle row. The white dot marks a stripe on the texture or screen. Each screen pixel in that row reads farther right by the same amount. The arrow points to the source. Rows at the very top and bottom have no offset.',
    (screen, p) => {
      const shift = screen ? Math.round(p * 80) : 0
      const x = 160 - shift
      const stripe = (u: number, colour: string, width: number) =>
        plot(41, (i) => [u - shift * sin((i * pi) / 40) ** 2, 20 + i * 2], colour, width)
      return (
        loop(5, (i) => line(10, 20 + i * 20, 230, 20 + i * 20, S, 1)) +
        (screen ? line(160, 20, 160, 100, S, 1.5) : '') +
        stripe(100, C, 4) + stripe(160, O, 8) + stripe(220, C, 4) +
        (shift >= 14 ? arrow(x, 60, 160, 60, W, 2) : '') +
        dot(x, 60, 5, B) + dot(x, 60, 3, W) +
        text(120, 128, (screen ? 'Screen column ' : 'Source column ') + x, W, 14)
      )
    },
    'Read to the right',
    (p) => Math.round(p * 80) + ' columns',
    50,
  ),
  181: pic(
    'Cartesian grid',
    'Radius and angle',
    'Choose a column to highlight its matching spoke. The last column wraps back beside the first, and rows become concentric rings.',
    (b, p) => {
      const selected = Math.round(p * 13)
      return b
        ? loop(7, (i) => dot(120, 70, 7 + i * 8, V, 1.2)) +
            loop(14, (i) =>
              group(
                120,
                70,
                line(0, 0, 0, -56, i === selected ? C : S, i === selected ? 3 : 1.4),
                1,
                (i * 360) / 14,
              ),
            )
        : grid(14, 7, (i, j) => rect(20 + i * 14, 22 + j * 14, 12, 12, i === selected ? C : V))
    },
    'Column',
    (p) => String(1 + Math.round(p * 13)) + ' · ' + Math.round((Math.round(p * 13) * 360) / 14) + '°',
  ),
  182: pic(
    'Hard floor cut',
    'Depth-based fade',
    'Widen the fade and watch the dust just above the floor disappear first. In a shader the depth gap sets opacity. This side view uses height above the floor to stand in for that gap.',
    (b, p) =>
      line(16, 93, 224, 93, S, 3) +
      loop(69, (i) =>
        alpha(
          b ? Math.min(1, (69 - i) / (65 * p + 1)) : 1,
          line(
            120 - Math.sqrt(48 ** 2 - (i - 48) ** 2),
            24 + i,
            120 + Math.sqrt(48 ** 2 - (i - 48) ** 2),
            24 + i,
            V,
            1.5,
          ),
        ),
      ),
    'Fade width',
  ),
  183: pic(
    'Starting coordinates',
    'Moving with flow',
    'Follow the gold marks that start in one column. The middle of the current carries them farther than the slow water along both banks.',
    (moving, p) => {
      const shift = (i: number) => (moving ? p * (7 + 92 * sin((i * pi) / 6)) : 0)
      const bank = (y: number) =>
        loop(12, (i) => rock(14 + i * 19.2, y + noise(i + y) * 2 - 1, 0.64 + 0.21 * noise(i)))
      return (
        rect(9, 15, 222, 110, '#183b57') +
        rect(9, 38, 222, 64, '#174965') +
        rect(9, 56, 222, 27, '#155776') +
        grid(8, 7, (i, j) => {
          const x = 12 + ((i * 26 + shift(j) + 14 * noise(j)) % 202)
          return alpha(0.65, line(x, 31 + j * 13, x + 9 + 7 * sin((j * pi) / 6), 31 + j * 13, C, 2))
        }) +
        bank(13) +
        bank(127) +
        (moving ? loop(14, (i) => dot(72, 28 + i * 6.5, 1.4, W)) : '') +
        plot(7, (i) => [72 + shift(i), 31 + i * 13], O, 2) +
        loop(
          7,
          (i) =>
            line(66 + shift(i), 31 + i * 13, 78 + shift(i), 31 + i * 13, B, 7) +
            line(66 + shift(i), 31 + i * 13, 78 + shift(i), 31 + i * 13, O, 4),
        )
      )
    },
    'Advection time',
  ),
  184: pic(
    'Cool air',
    'Rising heat',
    'Watch the vertical rails over the grille. Heat shifts the sampled background sideways in a narrow plume, leaving the outer rails and their supports still.',
    (heated, p) => {
      const k = heated ? p : 0
      return (
        rect(13, 15, 214, 99, D) +
        rect(13, 51, 214, 12, '#405176') +
        loop(11, (i) => {
          const x = 20 + i * 20
          const amp = Math.exp(-((i - 5) ** 2) / 4) * k * 13
          const rail = (j: number) => [x + amp * sin((j * pi) / 48) * sin(j * 0.37 + i * 0.67), 17 + 2 * j]
          return plot(49, rail, B, 9) + plot(49, rail, i % 2 ? C : W, 3)
        }) +
        rect(9, 10, 222, 9, S) +
        rect(9, 109, 222, 9, S) +
        (k ? alpha(k, soft(8, rect(84, 90, 72, 29, O))) : '') +
        rect(74, 108, 92, 21, B) +
        loop(8, (i) => rect(78 + i * 11, 112, 7, 13, S) + alpha(k, rect(78 + i * 11, 112, 7, 13, O)))
      )
    },
    'Heat strength',
  ),
  185: pic(
    'Undisturbed grid',
    'Expanding front',
    'Watch the gold ring pass through the grid. The dots near the front shift outward and turn gold, then return to their old positions. The center settles before the outer rows move.',
    (b, p) =>
      grid(19, 11, (i, j) => {
        const x = i * 12 - 108,
          y = j * 11 - 55,
          d = Math.hypot(x, y),
          k = b ? 1 + 0.18 * Math.exp(-((d - 56 * p) ** 2) / 39) : 1
        return dot(120 + x * k, 70 + y * k, 2, k > 1.05 ? O : V)
      }) + (b ? dot(120, 70, 56 * p, O, 1.7) : ''),
    'Wave time',
  ),
  186: pic(
    'Unmasked lamp',
    'Grating cookie',
    'Add dark bars to the light texture. Each one suppresses a wider stripe on the floor as the beam spreads.',
    (b, p) => {
      const bars = 1 + Math.round(p * 8),
        period = 166 / bars
      return (
        lamp(120, 19) +
        solid('M120 27L37 115H203Z', '#ffb65138') +
        rect(37, 115, 166, 8, O) +
        (b
          ? rect(78.5, 67, 83, 8, O, 0) +
            loop(bars, (i) => {
              const x = 37 + (i + 0.25) * period,
                mask = 120 + (x - 120) / 2
              return (
                solid(
                  'M' + mask + ' 71L' + x + ' 115h' + period / 2 + 'L' + (mask + period / 4) + ' 71Z',
                  B,
                ) +
                rect(x, 115, period / 2, 8, B, 0) +
                rect(mask, 67, period / 4, 8, B, 0)
              )
            })
          : '')
      )
    },
    'Dark bars',
    (p) => String(1 + Math.round(8 * p)),
  ),
  187: pic(
    'Emissive specks',
    'Light reaching the wall',
    'Raise light power and follow the four large embers. Only their nearby bricks brighten. The specks themselves stay white. This model samples light once per brick to separate illumination from a screen halo.',
    (b, p) => {
      const embers = Array.from({ length: 19 }, (_, i) => [27 + noise(i) * 186, 30 + noise(i + 77) * 80])
      return (
        grid(13, 9, (i, j) => {
          const x = 22 + 16 * i,
            y = 22 + 12 * j
          const power = b
            ? p *
              embers
                .slice(0, 4)
                .reduce((sum, [u, v]) => sum + Math.max(0, 1 - Math.hypot(x - u, y - v) / 44) ** 2, 0)
            : 0
          const amount = 1 - Math.exp(-2.3 * power)
          return rect(
            x - 7.5,
            y - 5.5,
            15,
            11,
            'rgb(' + [48 + 196 * amount, 51 + 89 * amount, 76 - 35 * amount].join(',') + ')',
            1,
          )
        }) +
        embers
          .map(([x, y], i) => star(x, y, i < 4 ? 0.73 : 0.3, B) + star(x, y, i < 4 ? 0.56 : 0.19, W))
          .join('')
      )
    },
    'Light power',
  ),
  188: pic(
    'Smoke at rest',
    'Smoke carried by a vortex',
    'The arrows trace a clockwise current. The outer smoke travels around the gold center faster than the inner smoke, stretching the cloud. This example moves smoke through a prescribed flow.',
    (b, p) => {
      const flow = loop(8, (i) => group(120, 70, arrow(-13, -49, 13, -49, S, 2), 1, i * 45))
      return (
        flow +
        loop(130, (i) => {
          const a = noise(i) * 2 * pi,
            r = noise(i + 4) * 18
          const x = 38 + r * cos(a),
            y = r * sin(a)
          return group(120, 70, alpha(0.34, dot(x, y, 5, C)), 1, b ? p * (Math.hypot(x, y) * 4.5 - 30) : 0)
        }) +
        dot(120, 70, 4, O)
      )
    },
    'Advection time',
  ),
  189: pic(
    'Density slices',
    'Volume lookup',
    'Step through the violet layers from bottom to top. The cyan cross-section widens toward the middle and narrows again. These discrete samples show how depth selects a layer in a 3D texture.',
    (b, p) => {
      const n = Math.round(5 * p)
      const slice = (i: number) =>
        solid('M-55 0L0 -24 55 0 0 24Z', i === n ? V : D) +
        oval(0, 0, 14 + 15 * sin((i * pi) / 5), 6 + 6 * sin((i * pi) / 5), C)
      return b
        ? group(120, 70, slice(n), 1.75)
        : loop(6, (i) => group(82 + 14 * i, 95 - i * 11, alpha(i === n ? 1 : 0.32, slice(i))))
    },
    'Slice',
    (p) => Math.round(p * 5) + 1 + ' / 6',
  ),
}
function perlin(x: number) {
  const i = Math.floor(x),
    u = x - i,
    f = u ** 3 * (u * (6 * u - 15) + 10)
  return 2 * ((1 - f) * u * (noise(i) * 2 - 1) + f * (u - 1) * (noise(i + 1) * 2 - 1))
}
