import { frameBudget } from './frameBudget'
import { inlay } from './inlay'
import {
  pic,
  loop,
  grid,
  noise,
  sin,
  color,
  alpha,
  group,
  path,
  line,
  rect,
  dot,
  text,
  arrow,
  poly,
  star,
  soft,
  box,
  tree,
  hill,
  lamp,
  solid,
  sphere,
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
  hue,
  type Plates,
} from './ink'
// Encode the direction of the sphere normal in RGB at each sample.
const normalMap = (x: number, y: number, r: number) =>
  dot(x, y, r, V) +
  grid(10, 10, (i, j) => {
    const u = (i - 4.5) / 5,
      v = (4.5 - j) / 5,
      z = Math.sqrt(1 - u * u - v * v)
    if (!Number.isFinite(z)) return ''
    const rgb = [u, v, z].map((n) => Math.round((1 + n) * 127.5))
    return rect(x + (u - 0.1) * r, y - (v + 0.1) * r, r / 5, r / 5, 'rgb(' + rgb.join(',') + ')', 0)
  })
const stairs = (strength: number, run: number) =>
  tiles(17, 9, (x, y) => {
    const distance = y - 3.5 - (x - 8.25) / run
    const binary = Number(distance > 0)
    const coverage = Math.min(1, Math.max(0, distance + 0.5))
    return color(0.18 + 0.76 * (binary + (coverage - binary) * strength))
  })
// Average the same source texels for every level so coarse shapes remain registered.
function mipTexels(n: number, texel: (x: number, y: number) => number) {
  const stride = 16 / n
  const cell = 90 / n
  return grid(n, n, (x, y) => {
    let total = 0
    for (let j = 0; j < stride; j++)
      for (let i = 0; i < stride; i++) total += texel(x * stride + i, y * stride + j)
    return rect(cell * x, cell * y, cell - 0.4, cell - 0.4, color(0.18 + (0.78 * total) / stride ** 2), 0)
  })
}
const checksAcross = (p: number) => 2 ** (1 + Math.round(3 * p))
const sign = (x: number, y: number) => {
  if (y === 1 || y === 14) return 1
  if (y < 4 || y > 11) return 0
  if (x < 4) return Number(x === 2 || ((x === 1 || x === 3) && (y === 4 || y === 11)))
  const col = x - (x >= 11 ? 11 : 5)
  return Number(col === 0 || col === 4 || col === Math.round(((y - 4) * 4) / 7))
}
const buildingsPerProxy = (p: number) => [1, 2, 3, 6][Math.round(3 * p)]
const clusterWidth = (p: number) => 2 ** Math.round(3 * p)
const fullRateWidth = (p: number) => 2 + 2 * Math.round(4 * p)

function coveragePixel(samples: number[][], left: number, right: number, unit: 'tests' | 'frames') {
  const edge = (x: number) => left + (x * (right - left)) / 104
  const hits = samples.filter(([x, y]) => y >= edge(x)).length
  const fraction = hits / samples.length
  const dots = samples
    .map(
      ([x, y], i) =>
        dot(x, y, 4, y >= edge(x) ? W : B) +
        dot(x, y, 4, S, 0.9) +
        (unit === 'frames' && i === samples.length - 1 ? dot(x, y, 6, O, 1.5) : ''),
    )
    .join('')
  return (
    group(14, 18, rect(0, 0, 104, 104, D, 0) + solid('M0 ' + left + 'L104 ' + right + 'V104H0Z', V) + dots) +
    text(179, 27, hits + ' of ' + samples.length + ' covered', W) +
    rect(151, 41, 56, 52, D) +
    alpha(fraction, rect(151, 41, 56, 52, V)) +
    text(179, 114, Math.round(100 * fraction) + '%', C)
  )
}
export const rendering: Plates = {
  289: pic(
    'Two tests for the same pixel',
    'What reaches the screen',
    'Follow the numbers. A filled spot passes a test. Only numbers filled in both boxes get leaf color. The triangle always misses spot 2. Try raising alpha from 25% to 50%.',
    (right, p) => {
      const positions = [
        [23, 23],
        [73, 23],
        [23, 73],
        [73, 73],
      ]
      const count = Math.round(p * 4)
      const hits = count - Number(count >= 2)
      const square = (x: number, kind: 'triangle' | 'alpha' | 'result') =>
        group(
          x,
          12,
          rect(0, 0, 96, 96, B, 7) +
            (kind === 'triangle' ? solid('M0 0H30L96 64V96H0Z', '#36467b') : '') +
            positions
              .map(([u, v], i) => {
                const on = (kind === 'alpha' || i !== 1) && (kind === 'triangle' || i < count)
                const c = kind === 'alpha' ? O : kind === 'triangle' ? W : G
                return dot(u, v, 16, on ? c : S, on ? 0 : 1.5) + text(u, v + 5, i + 1, on ? B : '#c9cde0', 15)
              })
              .join(''),
        )
      return right
        ? square(10, 'result') +
            arrow(110, 60, 130, 60) +
            rect(134, 12, 96, 96, '#ade5ff', 7) +
            alpha(hits / 4, rect(134, 12, 96, 96, '#15765d', 7)) +
            text(58, 128, hits + ' of 4', G, 13) +
            text(182, 128, 'Pixel color', W, 13)
        : square(10, 'triangle') +
            text(120, 65, '∩', W, 19) +
            square(134, 'alpha') +
            text(58, 128, 'Triangle', W, 13) +
            text(182, 128, 'Alpha', O, 13)
    },
    'Alpha',
    (p) => Math.round(p * 100) + '% · ' + (Math.round(p * 4) - Number(Math.round(p * 4) >= 2)) + '/4 kept',
    50,
  ),
  246: pic(
    'Local light assignment',
    'Shade each surface',
    'Switch on one lamp at a time. Here each reaches one sphere. Each draw uses its assigned light while drawing the surface, so it can write the finished color immediately.',
    (b, p) =>
      loop(3, (i) => {
        const x = 46 + i * 74,
          on = i < Math.round(3 * p),
          c = [P, C, O][i]
        return (
          (on ? lamp(x, 19, 6, c) + arrow(x, 31, x, 52, c) : dot(x, 19, 6, S, 1)) +
          (b && on ? sphere(x, 82, 27, c) : dot(x, 82, 27, b ? D : S)) +
          text(x, 128, b ? 'Draw ' + (i + 1) : on ? 'Light ' + (i + 1) : 'Off', on ? c : W)
        )
      }),
    'Active lamps',
    (p) => Math.round(p * 3) + ' of 3',
  ),
  247: pic(
    'Two spots on the top ray',
    'The same ray under the lamp',
    'Both spots have the same gold paint. The arrows show which way the faces tilt. Move the lamp over the tip. When do both sides catch the same amount of light?',
    (lit, p) => {
      const ridge = (left: string, right: string) =>
        solid('M120 32 L82 108 L120 118 Z', left) +
        solid('M120 32 L158 108 L120 118 Z', right) +
        line(120, 32, 120, 117, B, 1)
      if (!lit)
        return (
          text(120, 17, 'Same base color', O, 12) +
          ridge(O, O) +
          dot(104, 88, 4, B) +
          dot(136, 88, 4, B) +
          arrow(104, 88, 58, 77, C, 3) +
          arrow(136, 88, 182, 77, P, 3) +
          text(38, 63, 'Left', C, 12) +
          text(202, 63, 'Right', P, 12) +
          text(120, 133, 'Different normals', W, 12)
        )
      const angle = Math.PI * (1 - p)
      // Use the two sloping faces of the long ray, omitting the glossy term.
      const shade = (side: number) => {
        const x = (side * 0.53) / 0.137,
          z = 0.6 / 0.115
        const light =
          (x * Math.cos(angle) + sin(angle) + z * 0.42) / (Math.hypot(x, 1, z) * Math.hypot(1, 0.42))
        const strength = 0.075 + Math.max(0, light)
        return (
          'rgb(' +
          [255, 202, 102].map((c) => Math.round(c * Math.min(1, Math.sqrt(strength)))).join(',') +
          ')'
        )
      }
      const x = 120 + 91 * Math.cos(angle),
        y = 81 - 65 * sin(angle)
      return (
        path('M29 81 A91 65 0 0 1 211 81', S, 1) +
        ridge(shade(-1), shade(1)) +
        dot(104, 88, 4, B) +
        dot(136, 88, 4, B) +
        lamp(x, y, 7, O) +
        text(120, 133, 'Light on the paint', W, 12)
      )
    },
    'Lamp position',
    (p) => Math.round(p * 100) + '%',
    0,
  ),
  248: pic(
    'All five lamps',
    'Lamps to check',
    'Look down on a street. Each circle shows how far a lamp reaches. Slide the violet cell from the near end toward the far end. Which circles touch any part of it?',
    (filtered, p) => {
      const x = 16 + 26 * Math.round(7 * p)
      const list: number[] = []
      const lamps = loop(5, (i) => {
        const cx = 34 + 42 * i,
          cy = i % 2 ? 88 : 37,
          tint = i % 2 ? O : C
        const reach =
          Math.hypot(Math.max(0, Math.abs(cx - x - 13) - 13), Math.max(0, Math.abs(cy - 63) - 11)) <= 26
        if (reach) list.push(i + 1)
        return alpha(
          !filtered || reach ? 1 : 0.18,
          alpha(0.12, dot(cx, cy, 26, tint)) +
            dot(cx, cy, 26, tint, 2) +
            dot(cx, cy, 10, B) +
            text(cx, cy + 4, i + 1, W, 13),
        )
      })
      return (
        loop(8, (i) => rect(16 + 26 * i, 52, 25, 22, D, 1)) +
        rect(x, 52, 26, 22, V, 1) +
        lamps +
        text(120, 132, filtered ? 'Check ' + list.join(' and ') : 'Near to far   →', W, 14)
      )
    },
    'Cluster depth',
    (p) => 'Cell ' + (1 + Math.round(7 * p)) + ' of 8',
    56,
  ),
  249: pic(
    'A smooth surface',
    'Rougher microfacets',
    'Follow the white rays down to the violet facets. Each ray reflects about its local normal. Raise roughness to spread the gold reflections across more viewing directions. This sketch omits masking and multiple bounces.',
    (b, p) => {
      const angles = [-11, 6, 0, -8, 14]
      const rays = angles
        .map((a, i) => {
          const x = 39 + i * 37,
            tilt = b ? p * a : 0
          const reflected = ((20 + 2 * tilt) * Math.PI) / 180
          return group(
            x,
            101,
            group(0, 0, line(-17, 0, 17, 0, V, 5) + line(0, 0, 0, -25, S, 1.4), 1, tilt) +
              arrow(-27, -74, 0, 0, W, 1.8) +
              arrow(0, 0, 64 * Math.sin(reflected), -64 * Math.cos(reflected), O, 2),
          )
        })
        .join('')
      return rays + text(120, 128, b && p ? 'Spread directions' : 'Parallel reflections', W)
    },
    'Surface roughness',
  ),
  250: pic(
    'Candidate intersections',
    'Nearest opaque hit',
    'Move the sphere down through the ray and out again. The box always intersects the ray. A nearer opaque sphere can hide it. Distance is measured from the gold origin.',
    (b, p) => {
      const dy = 30 - 60 * p,
        near = Math.abs(dy) <= 24
      const hit = near ? 102 - Math.sqrt(24 ** 2 - dy ** 2) : 175
      return (
        rect(175, 46, 43, 48, C) +
        dot(102, 58 - dy, 24, V) +
        line(18, 58, 222, 58, S, 1) +
        dot(18, 58, 5, O) +
        arrow(18, 58, b ? hit : 222, 58, O, 3) +
        dot(hit, 58, 5, W) +
        (!b && near ? dot(175, 58, 4, W) : '') +
        text(
          120,
          130,
          b
            ? (near ? 'Sphere' : 'Box') + ' at ' + ((hit - 18) / 20).toFixed(2) + ' m'
            : near
              ? '2 objects'
              : '1 object',
          W,
        )
      )
    },
    'Sphere position',
  ),
  251: pic(
    'Projected steps',
    'Depth crossing',
    'Depth increases downward. Tilt the ray. Its first cyan sample behind the gray depth profile turns gold and stops the trace. A shallow ray can leave the screen without a crossing.',
    (b, p) => {
      let stopped = false
      return (
        arrow(9, 24, 9, 108, W, 1.5) +
        text(181, 14, 'Depth ↓', W, 11) +
        path('M18 105H87V85H149V54H222', S, 5) +
        loop(11, (i) => {
          if (stopped) return ''
          const x = 25 + i * 18,
            y = 18 + i * (2 + 9.5 * p)
          stopped = b && y >= (x >= 149 ? 54 : x >= 87 ? 85 : 105)
          return dot(x, y, stopped ? 5 : 3.5, stopped ? O : C)
        })
      )
    },
    'Ray slope',
  ),
  252: pic(
    'Draw the shop, then the sign',
    'Find the nearest surface first',
    'Slide the sign across the shop. Count the colored squares along one row of the picture. Each costs one shading calculation. Which method still shades the windows under the sign?',
    (early, p) => {
      const overlap = Math.round(p * 6)
      const board = 120 - 17 * overlap
      const shop = early ? 6 - overlap : 6
      const x = 18
      return (
        rect(x, 7, 102, 57, '#315877', 0) +
        loop(3, (i) =>
          group(
            x + 17 + i * 34,
            0,
            path('M-12 59V29a12 12 0 0 1 24 0V59Z', C, 2, '#163049') +
              path('M0 17V59M-12 32H12M-12 46H12', C, 1),
          ),
        ) +
        rect(board + 8, 26, 4, 43, '#c7783c') +
        rect(board + 90, 26, 4, 43, '#c7783c') +
        rect(board, 24, 102, 35, O) +
        rect(board + 4, 28, 94, 27, '#644135') +
        loop(12, (i) => rect(18 + 17 * i, 39, 16, 2, W, 0)) +
        loop(
          6,
          (i) =>
            rect(x + 17 * i, 77, 15, 12, i < shop ? C : D, 1) +
            (i >= shop ? line(x + 3 + 17 * i, 86, x + 11 + 17 * i, 80, W, 1.3) : '') +
            rect(board + 17 * i, 93, 15, 12, O, 1),
        ) +
        text(120, 126, shop + ' shop + 6 sign = ' + (6 + shop) + ' shaded', W, 12)
      )
    },
    'Overlap',
    (p) => Math.round(p * 6) + ' of 6',
    50,
  ),
  253: pic(
    'Tower first, then gate',
    'Gate first, then tower',
    'Watch the dot in the ring as you add each object. Both cover that spot. The tower is 9 m away and the gate is 3 m away. Which one ends up there?',
    (gateFirst, p) => {
      const step = Math.round(2 * p)
      const tower =
        rect(94, 35, 52, 81, '#5274b4', 0) +
        rect(131, 35, 15, 81, '#364781', 0) +
        solid('M86 39 L120 5 L154 39 Z', '#aad8ff') +
        solid('M120 5 L154 39 H130 Z', '#658ed0') +
        rect(90, 39, 60, 6, '#23345f') +
        loop(
          3,
          (i) => rect(100 + 15 * i, 53, 9, 24, '#1d2b54', 4) + rect(102 + 15 * i, 56, 5, 17, '#80e7fc', 2),
        ) +
        rect(91, 83, 58, 5, '#91bcff') +
        rect(109, 93, 22, 25, '#253760', 8)
      const gate =
        loop(5, (i) => {
          const x = 34 + 40 * i
          return (
            rect(x, 0, 12, 100, '#af5b37', 0) +
            rect(x, 0, 4, 99, O, 0) +
            solid('M' + x + ' 98l6 10l6 -10Z', O)
          )
        }) +
        loop(2, (i) => {
          const y = 12 + i * 60
          return (
            rect(0, y, 240, 9, '#86412a', 0) +
            rect(0, y, 240, 3, O, 0) +
            loop(5, (k) => dot(40 + 40 * k, y + 4, 2.4, '#ffe9ae'))
          )
        })
      const label =
        step === 0
          ? 'No surface yet'
          : step === 1
            ? gateFirst
              ? 'Gate writes 3 m'
              : 'Tower writes 9 m'
            : gateFirst
              ? '9 m fails. Keep 3 m.'
              : '3 m replaces 9 m.'
      return (
        rect(0, 0, 240, 140, '#202d4b') +
        ((step === 1 && !gateFirst) || step === 2 ? tower : '') +
        ((step === 1 && gateFirst) || step === 2 ? gate : '') +
        dot(120, 63, 12, B, 4) +
        dot(120, 63, 12, W, 1.8) +
        dot(120, 63, 3.8, B) +
        dot(120, 63, 1.8, W) +
        rect(0, 111, 240, 29, B, 0) +
        text(120, 130, label, W, 13)
      )
    },
    'Objects drawn',
    (p) => Math.round(p * 2) + ' of 2',
    50,
  ),
  254: pic(
    'Visible material',
    'Stored properties',
    'Move the ring. It marks the same pixel in three buffers. The normal changes as the sphere curves while the base color and roughness stay constant.',
    (b, p) =>
      b
        ? loop(3, (i) =>
            group(
              51 + 69 * i,
              63,
              (i === 1 ? normalMap(0, 0, 30) : dot(0, 0, 30, i ? S : O)) +
                dot(44 * p - 22, -9, 4, W, 1.5) +
                text(0, 53, ['Albedo', 'Normal', 'Roughness'][i], W, 10),
            ),
          )
        : sphere(120, 70, 51, O, 0.62) + dot(120 + (44 * p - 22) * 1.7, 54.7, 6.8, W, 2),
    'Sample position',
  ),
  255: pic(
    'Previous frame',
    'Previous → current',
    'Track the white mark on the crate. The arrow shows its screen displacement, measured here in pixels with positive Y downward. Some engines store the reverse direction.',
    (b, p) => {
      const dx = b ? Math.round(p * 134) : 0,
        dy = b ? -Math.round(p * 37) : 0
      return (
        alpha(0.4, box(50, 81, 1.38)) +
        (b
          ? box(50 + dx, 81 + dy, 1.38) +
            path('M50 81h' + dx + 'v' + dy, S, 1) +
            arrow(50, 81, 50 + dx, 81 + dy, O, 3)
          : '') +
        dot(50, 81, 4, W) +
        dot(50 + dx, 81 + dy, 4, W) +
        text(120, 128, b ? 'Δx ' + dx + ' px     Δy ' + dy + ' px' : 'Reference point', W)
      )
    },
    'Motion',
  ),
  256: pic(
    'Standard alpha blending',
    'Equal-weight accumulation',
    'Raise opacity and compare the overlaps. Standard blending favors the last color. This approximate method averages colors equally and combines opacity separately. The order stops mattering but the front layer loses priority.',
    (b, p) =>
      loop(2, (i) => {
        const red = rect(0, 0, 66, 61, R, 0),
          cyan = rect(31, 26, 66, 61, C, 0)
        const mixed =
          alpha(p, solid('M0 0H66V26H31V61H0Z', R) + solid('M66 26H97V87H31V61H66Z', C)) +
          alpha(1 - (1 - p) ** 2, rect(31, 26, 35, 35, '#9ba295', 0))
        return (
          group(
            14 + 115 * i,
            18,
            b ? mixed : i ? alpha(p, cyan) + alpha(p, red) : alpha(p, red) + alpha(p, cyan),
          ) + text(62 + 115 * i, 125, i ? 'Red last' : 'Cyan last', W, 10)
        )
      }),
    'Layer opacity',
  ),
  257: pic(
    'Previous frame',
    'Reproject or reject',
    'The cyan arrow follows one surface sample to its new position. Gold stripes mark newly exposed background. Reusing last frame’s tile color there would leave a ghost.',
    (b, p) => {
      const d = b ? Math.round(p * 118) : 0,
        w = Math.min(62, d)
      return (
        grid(12, 5, (i, j) => rect(12 + i * 18, 16 + j * 18, 17, 17, (i + j) % 2 ? D : '#242744', 0)) +
        rect(29, 29, w, 63, '#613c31', 0) +
        loop(Math.floor(w / 6), (i) => line(31 + 6 * i, 30, 31 + 6 * i, 91, O, 2)) +
        rect(29 + d, 29, 62, 63, V, 0) +
        dot(60, 61, 4, W, 1) +
        (d > 0 ? arrow(60, 61, 60 + d, 61, C, 3) : '') +
        dot(60 + d, 61, 5, W) +
        text(120, 126, b ? w + ' px newly exposed' : 'Saved surface sample', b ? O : W)
      )
    },
    'Displacement',
  ),
  258: pic(
    'One bright pixel among five',
    'What if it really was a dot?',
    'The bracket marks the pixels we average. Compare the new center with two possible originals. An error of zero means an exact match.',
    (test, p) => {
      const r = Math.round(2 * p)
      const n = 2 * r + 1
      const value = 80 + 75 / n
      const paint = (v: number) => 'rgb(' + Math.round(v * 0.48) + ',' + v + ',' + (v + 42) + ')'
      if (!test)
        return (
          text(120, 15, 'One row of pixels', W, 12) +
          loop(5, (i) => {
            const x = 36 + i * 42,
              y = i === 2 ? 155 : 80
            return rect(x - 19, 25, 38, 33, paint(y), 1) + text(x, 47, y, i === 2 ? B : W, 12)
          }) +
          path('M' + (101 - r * 42) + ' 64v7h' + (38 + 84 * r) + 'v-7', O, 2) +
          arrow(120, 73, 120, 88, O) +
          rect(29, 95, 182, 32, D, 5) +
          text(96, 115, 'New center', W, 12) +
          rect(150, 98, 47, 26, paint(value), 2) +
          text(173.5, 116, value, value > 140 ? B : W, 13)
        )
      return (
        text(61, 16, 'Original', W, 12) +
        text(153, 16, 'Result', W, 12) +
        text(211, 16, 'Error', W, 12) +
        loop(2, (i) => {
          const target = i ? 155 : 80,
            y = 47 + 54 * i,
            delta = Math.abs(value - target)
          return (
            text(61, y - 8, i ? 'Painted dot' : 'Plain glaze', W, 12) +
            rect(33, y, 56, 23, paint(target), 2) +
            text(61, y + 16, target, i ? B : W, 12) +
            rect(131, y, 44, 23, paint(value), 2) +
            text(153, y + 16, value, value > 140 ? B : W, 12) +
            text(211, y + 16, delta, O, 14)
          )
        })
      )
    },
    'Pixels to average',
    (p) => String(Math.round(p * 2) * 2 + 1),
    50,
  ),
  259: inlay,
  260: pic(
    'One center test',
    '4× MSAA',
    'Slide the edge across a pixel. White dots are inside the triangle. A center test flips between two colors. Four coverage tests in one frame allow the resolved swatch to change in steps.',
    (b, p) => {
      const v = 10 + 84 * p
      return coveragePixel(
        b
          ? [
              [39, 13],
              [91, 39],
              [13, 65],
              [65, 91],
            ]
          : [[52, 52]],
        v + 10,
        v - 10,
        'tests',
      )
    },
    'Edge position',
  ),
  261: pic(
    'Final-image edge',
    'Contrast smoothing',
    'Increase local blending. The stair steps soften, but so does the thin cyan accent. This sketch exaggerates how a contrast filter can mistake detail for an edge.',
    (b, p) => {
      const blend = b ? p : 0
      return stairs(blend, 2.4) + soft(blend * 2, line(124, 29, 152, 29, C, 4))
    },
    'Edge blending',
  ),
  262: pic(
    'Stair pattern',
    'Matched edge weights',
    'Lengthen the highlighted run between two steps. The slope gets shallower and the blend varies along the new span. The weights illustrate partial coverage.',
    (b, p) => {
      const run = 2 + Math.round(4 * p)
      const x = 16 + (208 * Math.ceil(8.25 - run / 2)) / 17
      const y = 14 + (112 * 4) / 9
      return (
        stairs(b ? 1 : 0, run) +
        path('M' + x + ' ' + (y - 12.5) + 'V' + y + 'h' + (run * 208) / 17 + 'v12.5', b ? O : P, 2.5)
      )
    },
    'Horizontal run',
    (p) => 2 + Math.round(4 * p) + ' pixels',
  ),
  263: pic(
    'Current center test',
    'Jitter over time',
    'Keep the edge still and add one sample per frame. The gold ring marks the newest point. A white dot counts toward the purple area. This model averages all frames equally and omits motion.',
    (b, p) => {
      const count = b ? 1 + Math.round(15 * p) : 1
      const samples = Array.from({ length: count }, (_, i) =>
        i === 0 ? [52, 52] : [7 + ((i * 47) % 92), 7 + ((i * 29) % 92)],
      )
      return coveragePixel(samples, 29, 86, 'frames')
    },
    'History length',
    (p) => 1 + Math.round(15 * p) + (p < 1 / 30 ? ' frame' : ' frames'),
  ),
  264: pic(
    'One coarse frame',
    'Reused subpixel samples',
    'Add aligned frames to the same static edge. Each offset supplies another position inside a coarse pixel. The finer grid starts with repeated colors and gains detail. This simplified reconstruction omits motion and rejection.',
    (b, p) => {
      const count = b ? 1 + Math.round(3 * p) : 1
      const hit = (x: number, y: number) => Number((x + 0.5) * 0.42 + 1.28 > y + 0.5)
      const offsets = [
        [0, 0],
        [1, 1],
        [0, 1],
        [1, 0],
      ]
      const n = b ? 2 : 1
      return (
        group(
          12,
          -2,
          tiles(
            16 * n,
            8 * n,
            (x, y) => {
              const i = Math.floor(x / n) * 2,
                j = Math.floor(y / n) * 2
              const hasSample = offsets.slice(0, count).some(([u, v]) => u === x % 2 && v === y % 2)
              return color(0.18 + 0.76 * (b && hasSample ? hit(x, y) : hit(i, j)))
            },
            0.7,
          ),
          0.9,
        ) + text(120, 129, b ? count + ' of 4 offsets' : '16 × 8 pixels', W)
      )
    },
    'Frame history',
    (p) => 1 + Math.round(3 * p) + ' / 4',
  ),
  265: pic(
    'Super Resolution',
    'With Frame Generation',
    'Imagine the game draws a new view every 40 milliseconds. At 20 ms, which screen has already moved the tower? Compare again at 40 ms. The diamonds mark extra pictures in this timing example.',
    (extra, p) => {
      const now = Math.round(80 * p)
      const step = extra ? 20 : 40
      const time = step * Math.floor(now / step)
      const x = 200 - 2 * time
      const generated = time % 40 !== 0
      return (
        rect(6, 5, 228, 82, '#395e93', 4) +
        dot(181, 42, 18, '#ffecb6') +
        solid('M6 87V73L32 51L54 66L73 58L93 78L121 57L142 68L173 51L212 72L234 56V87Z', '#27365c') +
        group(
          x,
          0,
          line(-32, 86, 0, 45, W, 1.4) +
            line(32, 86, 0, 45, W, 1.4) +
            solid('M-16 87L-3 32H3L16 87Z', B) +
            path('M-10 83L7 66L-5 50L4 39M10 83L-7 66L5 50L-4 39', W, 2) +
            line(0, 19, 0, 39, B, 4) +
            line(-18, 50, 18, 50, B, 4) +
            dot(0, 20, 10, '#ed4b36') +
            dot(0, 20, 5, W),
        ) +
        line(24, 103, 216, 103, S, 1.8) +
        loop(5, (i) => {
          const cx = 24 + 48 * i
          const c = i * 20 === time ? O : W
          return i % 2 === 0 ? dot(cx, 103, 5, c) : extra ? solid('M' + cx + ' 97l6 6-6 6-6-6Z', c) : ''
        }) +
        path('M' + (24 + 2.4 * now) + ' 92v21', C, 2) +
        text(120, 132, (generated ? 'Extra picture' : 'Game frame') + ' · ' + time + ' ms', W, 14)
      )
    },
    'Time',
    (p) => Math.round(p * 80) + ' ms',
    25,
  ),
  266: pic(
    'Smoke crossing a wall',
    'One possible temporal blend',
    'The puff moved right. Watch the brick it left behind. As you raise the reactive mask, the old puff fades from the result. The percentages illustrate the blend here, not settings inside an AMD upscaler.',
    (result, p) => {
      const wall = (y: number, old: number, now: number) =>
        rect(10, y, 220, 43, '#251d22', 0) +
        grid(5, 3, (x, j) => rect(12 + x * 43 + (j % 2) * 6, y + 2 + j * 14, 40, 11, '#995348', 1)) +
        alpha(old, puff(59, y + 22)) +
        alpha(now, puff(174, y + 22))
      const puff = (x: number, y: number) =>
        dot(x - 11, y + 3, 14, '#bbffee') + dot(x + 10, y + 3, 12, '#bbffee') + dot(x, y - 4, 17, '#bbffee')
      const old = 0.8 * (1 - p)
      return result
        ? text(120, 20, 'Result', W, 13) +
            wall(32, old, 1 - old) +
            rect(20, 88, 200, 12, C, 0) +
            rect(20, 88, 200 * old, 12, O, 0) +
            text(62, 121, Math.round(100 * old) + '% old', O, 12) +
            text(169, 121, Math.round(100 * (1 - old)) + '% current', C, 12)
        : text(120, 16, 'Earlier frame', O, 12) +
            wall(22, 1, 0) +
            text(120, 84, 'Current frame', C, 12) +
            wall(90, 0, 1)
    },
    'Reactive mask',
  ),
  267: pic(
    'Fence and previous samples',
    'Shifted samples in cyan',
    'Move the sample grid less than one pixel. A cyan point can hit a slat that the earlier gold ring missed. Green marks these new hits. Jitter supplies this evidence before XeSS reconstructs an image.',
    (b, p) => {
      const slats = loop(12, (i) => line(17 + 17 * i, 103, 33 + 17 * i, 15, S, 3))
      let added = 0
      const samples = grid(10, 4, (i, j) => {
        const x = 26 + 20 * i,
          y = 27 + 22 * j
        const hits = (u: number) => {
          const dx = u - 17 - ((103 - y) * 16) / 88
          const index = Math.round(dx / 17)
          return index >= 0 && index < 12 && Math.abs(dx - index * 17) < 1.53
        }
        const current = x + 15 * p,
          fresh = !hits(x) && hits(current)
        if (fresh) added++
        return dot(x, y, 4, O, 1.6) + (b ? dot(current, y, fresh ? 4 : 2.4, fresh ? G : C) : '')
      })
      return slats + samples + text(120, 127, b ? added + ' new slat hits' : 'Previous frame', b ? G : W, 12)
    },
    'Subpixel jitter',
    (p) => (0.75 * p).toFixed(2) + ' px',
  ),
  268: frameBudget,
  269: pic(
    'One edge before sharpening',
    'The same edge after sharpening',
    'The left half starts at 80 and the right at 160. Only the two columns touching the edge have a neighbour on the other side. Turn up the gain and compare each narrow stripe with the flat area beside it.',
    (after, p) => {
      // Three neighbours match the centre. The fourth differs by 80 grey levels.
      const correction = after ? Math.round(40 * p) : 0
      const levels = [80, 80 - correction, 160 + correction, 160]
      const cuts = [10, 98, 120, 142, 230]
      return (
        text(120, 18, 'Brightness from 0 to 255', W, 12) +
        levels.map((grey, i) => {
          const x = (cuts[i] + cuts[i + 1]) / 2
          const label = [54, 95, 145, 186][i]
          const ink = i === 1 ? C : i === 2 ? O : W
          return (
            '<g shape-rendering="crispEdges">' +
            rect(cuts[i], 26, cuts[i + 1] - cuts[i], 47, 'rgb(' + grey + ' ' + grey + ' ' + grey + ')', 0) +
            '</g>' +
            line(x, 76, label, 87, ink, 1.5) +
            text(label, 101, String(grey), ink, 14)
          )
        }).join('') +
        text(120, 125, correction ? 'Edge change  −' + correction + '  /  +' + correction : 'Flat on both sides', W, 12)
      )
    },
    'Gain',
    (p) => Math.round(p * 200) + '%',
    50,
  ),
  270: pic(
    'Base texture',
    'Mip chain',
    'Increase texture frequency. Find the first smaller copy where every texel averages equal areas of light and dark. From that level onward the checks merge into a uniform gray.',
    (b, p) => {
      const width = 16 / checksAcross(p)
      const checks = (x: number, y: number) => (Math.floor(x / width) + Math.floor(y / width)) % 2
      return (
        group(10, 26, mipTexels(16, checks)) +
        (b
          ? group(110, 26, mipTexels(8, checks), 0.5) +
            group(165, 26, mipTexels(4, checks), 0.25) +
            group(196, 26, mipTexels(2, checks), 0.125) +
            group(220, 26, mipTexels(1, checks), 0.0625) +
            text(132, 91, '½') +
            text(176, 91, '¼') +
            text(201, 91, '⅛') +
            text(223, 91, '1/16', W, 10)
          : '')
      )
    },
    'Texture frequency',
    (p) => checksAcross(p) + ' checks across',
  ),
  271: pic(
    'Far mip resident',
    'Near mip loaded',
    'Approach the sign. Each cyan bar represents one resident texture level. Finer levels reveal the letters INN while the size of the sign stays fixed for comparison.',
    (b, p) =>
      group(76, 24, mipTexels(b ? 2 ** Math.round(4 * p) : 1, sign)) +
      loop(5, (i) => rect(69 + 22 * i, 122, 19, 6, i <= (b ? Math.round(p * 4) : 0) ? C : D)),
    'Proximity',
    (p) => 2 ** Math.round(4 * p) + ' px across',
  ),
  272: pic(
    'Coarse geometry',
    'Detail streamed in',
    'Load the district from left to right. Roofs change the skyline and windows add surface detail. Until each building arrives, a simpler mesh fills its footprint.',
    (b, p) =>
      loop(5, (i) =>
        group(
          18 + i * 41,
          0,
          rect(0, 34 + i * 6, 39, 86 - i * 6, S) +
            (b && i < Math.round(5 * p)
              ? solid('M0 ' + (34 + i * 6) + 'l19 -18 20 18Z', O) +
                grid(2, 3, (x, y) => rect(6 + x * 17, 68 + y * 17, 10, 10, D))
              : ''),
        ),
      ),
    'Resident detail',
    (p) => Math.round(5 * p) + ' of 5 loaded',
  ),
  273: pic(
    'Full mesh',
    'Distance-based LOD',
    'Move both objects away. Their projected size shrinks together, but only the right mesh drops triangles at thresholds. Compare the outline each time the count changes.',
    (b, p) => {
      const n = !b || p < 0.34 ? 24 : p < 0.72 ? 12 : 6,
        r = 46 - 29 * p
      return (
        poly(120, 60, r, n, V) +
        loop(n, (i) => group(120, 60, line(0, 0, 0, -r, D, 1), 1, (i * 360) / n)) +
        text(120, 129, n + ' triangles', W)
      )
    },
    'Distance',
    (p) => (p < 0.34 ? 'LOD 0' : p < 0.72 ? 'LOD 1' : 'LOD 2') + ' · ' + Math.round(p * 100) + '%',
  ),
  274: pic(
    'Six separate meshes',
    'Distant proxies',
    'Merge neighboring buildings into proxies. Count the remaining blocks and compare the lost rooflines. The example keeps the windows to preserve the impression of a street.',
    (b, p) => {
      const count = b ? buildingsPerProxy(p) : 1
      return loop(6 / count, (i) => {
        const h = count === 1 ? 56 + 13 * (i % 3) : count === 2 ? 64 + 10 * (i % 2) : 72
        return group(
          25 + i * 32 * count,
          114 - h,
          rect(0, 0, 32 * count - 3, h, S) +
            grid(2 * count, 3, (x, y) => rect(4 + 16 * x, 6 + y * 16, 7, 10, C)),
        )
      })
    },
    'Buildings per proxy',
    (p) => String(buildingsPerProxy(p)),
  ),
  275: pic(
    'All candidates',
    'Intersecting bounds',
    'Start with the narrowest view. In the first column, find the two circles nearest the middle. Their centers lie outside the gold lines. Why are both still bright on the right?',
    (b, p) => {
      const slope = 0.17 + p * 0.43
      let count = 0
      const towers = grid(5, 4, (i, j) => {
        const x = 50 + i * 40,
          y = 18 + j * 26
        const keep = Math.abs(y - 57) <= (x - 17) * slope + 8 * Math.hypot(1, slope)
        if (keep) count++
        return alpha(!b || keep ? 1 : 0.18, dot(x, y, 8, b ? C : V) + rect(x - 4, y - 4, 8, 8, D))
      })
      return (
        solid('M17 57L225 ' + (57 - 208 * slope) + 'V' + (57 + 208 * slope) + 'Z', D) +
        path('M225 ' + (57 - 208 * slope) + 'L17 57L225 ' + (57 + 208 * slope), O, 1.6) +
        towers +
        poly(17, 57, 9, 3, W, 90) +
        rect(0, 111, 240, 29, B) +
        text(120, 130, b ? count + ' of 20 retained' : '20 towers', W)
      )
    },
    'View angle',
    (p) => Math.round((360 * Math.atan(0.17 + p * 0.43)) / Math.PI) + '°',
  ),
  276: pic(
    'Candidates behind the wall',
    'Skip fully hidden boxes',
    'Widen the gold wall in this top view. A box fades only when both near corners fit inside the blocked wedge. The outer boxes remain visible at least in part, so both stay in the draw list.',
    (b, p) => {
      const half = 3 + 23 * p,
        slope = half / 70
      let count = 0
      const boxes = loop(5, (i) => {
        const y = 15 + i * 22,
          hidden = Math.abs(y - 59) + 8 <= 133 * slope
        if (hidden) count++
        return alpha(
          b && hidden ? 0.17 : 1,
          rect(153, y - 8, 16, 16, C, 1) + path('M155 ' + (y + 6) + 'l12 -12', D),
        )
      })
      return (
        solid(
          'M90 ' +
            (59 - half) +
            'L219 ' +
            (59 - 199 * slope) +
            'V' +
            (59 + 199 * slope) +
            'L90 ' +
            (59 + half) +
            'Z',
          D,
        ) +
        loop(2, (i) => line(20, 59, 219, 59 + (i ? 1 : -1) * 199 * slope, S, 1)) +
        poly(20, 59, 9, 3, W, 90) +
        rect(90, 59 - half, 6, 2 * half, O, 0) +
        boxes +
        rect(0, 115, 240, 25, B) +
        text(120, 131, b ? count + ' hidden · ' + (5 - count) + ' kept' : '5 candidates', W)
      )
    },
    'Wall width',
  ),
  277: pic(
    'Separate submissions',
    'One instanced draw',
    'Add copies of the same mesh. Each gold marker represents one draw submission. Instancing sends a list of transforms and colors in one draw. Both views still produce the same number of boxes.',
    (b, p) => {
      const count = 1 + Math.round(4 * p)
      return (
        loop(count, (i) => {
          const x = 120 + 42 * (i - (count - 1) / 2)
          return (
            box(x, 89, 0.4 + i * 0.1, i % 2 ? V : C) +
            arrow(b ? 120 : x, 32, x, 65, S) +
            (b ? '' : dot(x, 24, 7, O))
          )
        }) +
        (b ? dot(120, 24, 7, O) : '') +
        text(120, 129, b || count === 1 ? '1 draw' : count + ' draws', W)
      )
    },
    'Instances',
    (p) => String(1 + Math.round(4 * p)),
  ),
  278: pic(
    'Connected triangles',
    'Local meshlets',
    'Count adjacent triangles of one color. A larger patch shares more vertices within its local list. The total triangle count stays fixed, but there are fewer patches to reject individually.',
    (b, p) => {
      const width = clusterWidth(p)
      return grid(8, 4, (x, y) =>
        group(
          24 + x * 24,
          22 + y * 24,
          rect(0, 0, 23, 23, b ? [C, O, V, G][(Math.floor(x / width) % 2) + 2 * Math.floor(y / 2)] : S) +
            line(0, 0, 23, 23, D, 1),
        ),
      )
    },
    'Meshlet size',
    (p) => 4 * clusterWidth(p) + ' triangles',
  ),
  279: pic(
    'Uniform shading',
    'Variable shading rate',
    'Each square represents one shading evaluation. One gray square serves four pixels. Widen the cyan center and watch the count rise toward 200, even though display resolution stays fixed.',
    (b, p) => {
      const width = b ? fullRateWidth(p) : 10
      const cells = grid(10, 5, (x, y) =>
        Math.abs(x - 4.5) < width / 2
          ? group(
              20 + x * 20,
              10 + y * 20,
              grid(2, 2, (i, j) => rect(10 * i, 10 * j, 9, 9, C)),
            )
          : rect(20 + x * 20, 10 + y * 20, 19, 19, S),
      )
      return cells + text(120, 130, 50 + 15 * width + ' evaluations for 200 pixels', W, 11)
    },
    'Full-rate width',
    (p) => 10 * fullRateWidth(p) + '%',
  ),
  280: pic(
    'Straight-line estimate',
    'If the ball bounced up',
    'The red rings mark the positions in the two pictures we have. Where should the gold ball go between them? Both paths fit the same endpoints. The arc is one possible motion we could have missed.',
    (arc, p) => {
      const x = (t: number) => 30 + 180 * t
      const y = (t: number) => 96 - (arc ? 252 * t * (1 - t) : 0)
      return (
        rect(0, 0, 240, 140, '#101828') +
        line(6, 110, 234, 110, S, 2) +
        loop(31, (i) => dot(x(i / 30), y(i / 30), 1.35, W)) +
        dot(30, 96, 13, '#ff7388', 3) +
        dot(210, 96, 13, '#ff7388', 3) +
        text(30, 129, 'Start', W, 11) +
        text(210, 129, 'End', W, 11) +
        sphere(x(p), y(p), 10, O) +
        text(120, 14, arc ? 'Possible flight' : 'Even motion', W, 11)
      )
    },
    'Time between frames',
    (p) => Math.round(p * 100) + '%',
    50,
  ),
  281: pic(
    'Uniform clusters',
    'View-dependent detail',
    'Raise the detail demand. Near patches on the left subdivide before distant ones on the right. The colors mark depth bands. This sketch illustrates local detail selection and omits streaming and culling.',
    (b, p) =>
      grid(5, 3, (x, y) => {
        const n = b ? Math.max(1, Math.min(5, 1 + Math.round(6 * p) - x)) : 3
        return group(
          20 + x * 40,
          16 + y * 36,
          grid(n, n, (i, j) =>
            group(
              (40 * i) / n,
              (36 * j) / n,
              rect(0, 0, 40 / n - 1, 36 / n - 1, hue(185 + 20 * x), 0) + line(0, 0, 40 / n, 36 / n, B, 1),
            ),
          ),
        )
      }),
    'Projected detail demand',
  ),
  282: pic(
    'Receiver in shadow space',
    'Requested shadow pages',
    'Slide the gold footprint across the grid. Every page it touches needs shadow data. Count the marked pages near the border. This example omits caching and neighboring filter taps.',
    (b, p) => {
      const cx = 9 * p,
        r = 1.28
      let count = 0
      const pages = grid(10, 5, (x, y) => {
        const active =
          Math.hypot(Math.max(0, Math.abs(x - cx) - 0.5), Math.max(0, Math.abs(y - 2) - 0.5)) <= r
        if (active) count++
        return (
          rect(20 + 20 * x, 9 + y * 20, 19, 19, active ? (b ? V : C) : D) +
          (active && b ? solid('M' + (20 + 20 * x) + ' ' + (9 + 20 * y) + 'h19v19Z', B) : '')
        )
      })
      return (
        pages +
        (b ? '' : dot(30 + 20 * cx, 59, 20 * r, B, 4) + dot(30 + 20 * cx, 59, 20 * r, O, 2)) +
        text(120, 128, b ? count + ' of 50 pages' : 'Projected footprint', W)
      )
    },
    'Receiver position',
  ),
  283: pic(
    'Trace on screen',
    'Scene fallback',
    'Shrink the camera view. When the white trace leaves the image it loses the tree. Lumen can continue in a scene representation, shown in cyan. The sketch illustrates the fallback decision.',
    (b, p) => {
      const edge = 110 + 118 * p ** 3
      const x = Math.min(202, edge)
      const y = 113 - ((x - 98) * 62) / 104
      return (
        rect(18, 14, edge - 18, 110, D, 0) +
        line(edge, 14, edge, 124, V, 1.5) +
        tree(202, 102, 1.75, b || edge >= 202 ? G : S) +
        path('M27 29L98 113 ' + x + ' ' + y, W, 2) +
        (b && edge < 202 ? arrow(x, y, 202, 51, C, 3) : dot(x, y, 5, edge < 202 ? P : O))
      )
    },
    'View width',
  ),
  284: pic(
    'Spark emitter',
    'Sparks and smoke',
    'Scrub forward. The same gold sparks fly apart and fade in both panels. The second emitter gives smoke particles a longer lifetime, so its plume keeps rising after the burst ends.',
    (b, p) => {
      const flight = Math.min(1, p / 0.9)
      const sparks = loop(24, (i) =>
        alpha(
          Math.min(1, (1 - flight) * 5),
          star(
            120 + 175 * (noise(i) - 0.5) * flight,
            100 - (64 + noise(i + 9) * 82) * flight + 58 * flight ** 2,
            0.34 + noise(i + 2) * 0.4,
            O,
          ),
        ),
      )
      const smoke = b
        ? loop(16, (i) => alpha(0.35, soft(4, dot(120 + 20 * sin(i) * p, 101 - 5.3 * i * p, 5 + p * i, S))))
        : ''
      return (
        smoke +
        sparks +
        text(
          120,
          129,
          flight < 1 ? (b ? 'Burst + plume' : 'Burst') : b ? 'Only smoke remains' : 'Burst ended',
          W,
        )
      )
    },
    'System age',
  ),
  285: pic(
    'Write ground color',
    'Read at rock base',
    'Follow the arrow from the terrain to the cached green swatch. The rock samples this color at its base. Raising the blend height hides the seam without changing the silhouette.',
    (b, p) =>
      hill(93, G) +
      box(123, 77, 1.62, S) +
      (b
        ? loop(16, (i) => {
            const y = 95 - (36 * p * i) / 16
            return alpha((1 - i / 16) * Math.min(1, 5 * p), rect(89, y, 68, (36 * p) / 16 + 0.8, G, 0))
          }) + alpha(Math.min(1, 5 * p), solid('M89 96H157L123 115Z', G))
        : rect(22, 24, 40, 40, G) + arrow(48, 99, 43, 67, C)),
    'Blend height',
  ),
  286: pic(
    'Separate dry materials',
    'Shared rain parameter',
    'Increase rain. Both materials read one shared value but choose different responses. The roof gains a short highlight while a broader reflection appears across the road.',
    (b, p) =>
      solid('M21 86L66 48 110 86Z', R) +
      rect(137, 63, 78, 40, S) +
      text(66, 124, 'Roof') +
      text(176, 124, 'Road') +
      (b
        ? text(120, 17, 'Rain ' + Math.round(100 * p) + '%', C) +
          arrow(111, 25, 76, 53, C) +
          arrow(129, 25, 170, 59, C) +
          alpha(p, line(47, 76, 78, 69, W, 4) + line(143, 90, 201, 76, W, 4))
        : ''),
    'Rain',
  ),
  287: pic(
    'Offscreen texture',
    'Terrain samples the mask',
    'Add footsteps one at a time. Each new print joins the existing mask. The terrain reads the white areas as compressed grass. The texture must retain earlier writes between steps.',
    (b, p) => {
      const n = Math.round(9 * p)
      return (
        rect(17, 11, 206, 96, b ? '#569665' : D) +
        grid(16, 7, (i, j) =>
          b
            ? line(21 + 13 * i, 21 + 13 * j, 24 + 13 * i, 16 + 13 * j, '#b3dc804d', 1.5)
            : dot(22 + 13 * i, 21 + 13 * j, 0.9, S),
        ) +
        loop(n, (i) =>
          group(
            37 + 21 * i,
            30 + i * 7 + (i % 2 ? 10 : -3),
            rect(-11, -5, 6, 10, b ? '#213c36' : W) + rect(-3, -6, 12, 12, b ? '#213c36' : W, 4),
            1,
            15 + (i % 2) * 12,
          ),
        ) +
        text(120, 128, n + (b ? ' visible on grass' : ' stored in texture'), W)
      )
    },
    'Steps',
    (p) => String(Math.round(p * 9)),
  ),
  288: pic(
    'After the hit',
    'After the fall',
    'Above 30 the plaque comes loose. Above 70 the joints split. A plaque that lands in one piece takes another 20 points. Try 50 and 51. These scores belong to our gate example.',
    (after, p) => {
      const strength = Math.round(p * 100)
      const falls = strength > 30
      const add = after && falls && strength <= 70
      const points = strength + (add ? 20 : 0)
      const split = points > 70
      const y = falls ? (after ? 65 : 48) : 31
      return (
        rect(19, 5, 202, 9, S, 1) +
        (falls ? '' : line(82, 12, 82, 30, S, 4) + line(158, 12, 158, 30, S, 4)) +
        loop(3, (i) => {
          const x = 120 + (i - 1) * (split ? 69 : 44)
          return group(
            x,
            y,
            rect(-21, -15, 42, 30, '#126073', 2) +
              (i === 1
                ? dot(0, 0, 6, O) + loop(8, (j) => group(0, 0, line(0, 8, 0, 11, O, 2), 1, 45 * j))
                : loop(3, (j) => line(-15, 7 * j - 7, 15, 7 * j - 7, O, 3))),
            1,
            split && !after ? (i - 1) * 10 : 0,
          )
        }) +
        line(12, 82, 228, 82, S, 2) +
        text(
          120,
          101,
          !falls
            ? 'Still attached'
            : !split
              ? 'One cluster'
              : strength > 70
                ? 'Split on hit'
                : 'Split on landing',
          W,
          12,
        ) +
        text(
          120,
          125,
          add
            ? strength + ' + 20 = ' + points + (split ? ' > 70' : ' ≤ 70')
            : after
              ? falls
                ? 'Already apart'
                : 'No fall'
              : 'Hit score ' + strength,
          O,
          13,
        )
      )
    },
    'Hit strength',
    (p) => String(Math.round(p * 100)),
    60,
  ),
}
