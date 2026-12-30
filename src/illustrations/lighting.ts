import { skyDirection } from './skyDirection'
import { gateMap } from './gateMap'
import { penumbra } from './penumbra'
import { ball } from './ball'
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
  poly,
  soft,
  glow,
  actor,
  lamp,
  solid,
  sphere,
  floor,
  V,
  C,
  O,
  P,
  W,
  B,
  D,
  S,
  type Plates,
} from './ink'
const probe = (x: number, y: number, c = C) => dot(x, y, 8, c, 1) + dot(x, y, 3, c)
const inner = rect(15, 13, 210, 115, '#292744', 5)
const sun = lamp(120, 20, 7)
const source = (w: number) => rect(120 - w / 2, 16, w, 6, O, 3)
const cast = (w: number, h = 60) => {
  const span = 52 / (h - 20),
    edge = 26 * (1 + span),
    a = (w / 2) * span
  return (
    rect(7, 111, 226, 11, '#bda285', 1) +
    text(120, 11, w ? 'Panel' : 'Point', O, 10) +
    text(120, h - 7, 'Blocker', W, 10) +
    text(120, 136, w ? 'Partial light at edges' : 'Hard edge', W, 10) +
    (w ? source(w) : dot(120, 20, 3, O)) +
    rect(94, h - 1.5, 52, 3, S) +
    loop(2, (i) => {
      const k = i ? 1 : -1
      return (
        line(120 + (k * w) / 2, 20, 120 + k * (edge - a), h + 52, O, 1) +
        line(120 - (k * w) / 2, 20, 120 + k * (edge + a), h + 52, O, 1) +
        dot(120 + k * 26, h, 2.5, W)
      )
    }) +
    // Nested strips increase coverage linearly from the outer ray to the umbra.
    loop(28, (i) => {
      const radius = edge + a * (1 - (2 * i + 1) / 28)
      return alpha(1 / (28 - i), rect(120 - radius, h + 52, 2 * radius, 10, '#050510', 0))
    })
  )
}
export const lighting: Plates = {
  111: pic(
    'Shutter closed',
    'Light reaches the card',
    'Open the shutter. A strip of direct light lands on the floor and a weaker orange path reaches the shaded card. Both disappear when the opening closes. The arrows show the route and brightness is illustrative.',
    (b, p) => {
      const open = b ? p : 0,
        edge = 111 + 91 * open
      return (
        rect(12, 21, 216, 96, '#27314d', 4) +
        rect(111, 25, 91, 67, B, 0) +
        rect(111, 25, 91 * open, 67, '#ffb963', 0) +
        alpha(0.75 * open, solid('M111 92H' + edge + 'L' + (edge - 21) + ' 114H90Z', O)) +
        rect(edge, 25, 91 * (1 - open), 67, '#495573', 0) +
        line(edge, 26, edge, 91, W, 1.3) +
        solid('M28 42H80L71 49H22Z', S) +
        rect(34, 56, 28, 44, '#707a94') +
        alpha(
          open,
          rect(34, 56, 28, 44, '#ff965e') +
            soft(7, rect(34, 56, 28, 44, '#ff965e')) +
            arrow(112 + 40 * open, 58, 102 + 33 * open, 103, W) +
            arrow(102 + 33 * open, 103, 63, 78, O) +
            dot(102 + 33 * open, 103, 3, W),
        ) +
        text(47, 32, 'Shade', W, 10) +
        text(47, 130, 'Card', W, 10) +
        text(151, 130, open ? 'Bounce' : 'No bounce', open ? O : W, 10)
      )
    },
    'Shutter opening',
  ),
  112: ball,
  113: pic(
    'Coin on the table',
    'Lift the coin',
    'Start at the white point on the wood. Each dot is a depth check toward the light. The first check inside the gold coin blocks the light. The search stops after 25 checks.',
    (adjust, b) => {
      const lift = adjust ? Math.round(b * 100) * 0.07 : 0
      const bottom = 108 - lift * 6
      // The same 14 mm coin and 3:1 travel as the overhead study.
      const checks = Math.max(8, Math.ceil((lift - 0.00001) / 0.2))
      const hit = checks <= 25
      const n = Math.min(25, checks)
      return (
        rect(7, 108, 226, 11, '#aa6546', 1) +
        rect(60, bottom - 10.8, 84, 10.8, '#ce742a', 2) +
        rect(60, bottom - 10.8, 84, 3, '#ffda79', 1) +
        loop(14, (i) => line(63 + i * 6, bottom - 6, 63 + i * 6, bottom - 2, '#8e411e', 1.8)) +
        text(101, bottom - 16, 'Coin', W, 12) +
        arrow(184, 40, 114, 17, O, 2) +
        text(165, 15, 'Toward light', O, 11) +
        line(171, 108, 171 - n * 3.6, 108 - n * 1.2, D, 4) +
        loop(n, (i) => dot(171 - (i + 1) * 3.6, 108 - (i + 1) * 1.2, 1.15, C)) +
        dot(171, 108, 3.8, W) +
        (hit ? dot(171 - n * 3.6, 108 - n * 1.2, 3.25, W) + dot(171 - n * 3.6, 108 - n * 1.2, 1.7, B) : '') +
        text(120, 134, hit ? 'Hit at check ' + n : 'No hit in 25 checks', W, 12)
      )
    },
    'Coin lift',
    (p) => Number((p * 7).toFixed(2)) + ' mm',
    100,
  ),
  114: pic(
    'Point source',
    'Extended source',
    'Follow the two rays grazing the same end of the blocker. Between their landing points only part of the panel is visible. A wider source spreads this partial shadow over more floor.',
    (b, p) => cast(b ? 3 + p * 47 : 0),
    'Emitter width',
    (p) => Math.round((100 * (3 + 47 * p)) / 52) + '% of blocker',
  ),
  115: pic(
    'Sun blocked',
    'Light from the open sky',
    'The amber sun ray ends at the roof. Raise the sky intensity to light the exposed floor and the right side of the sheltered sphere. The roof and sun stay fixed.',
    (b, p) => {
      const sky = b ? p : 0
      return (
        rect(9, 115, 222, 10, S) +
        rect(25, 33, 12, 82, S) +
        rect(25, 29, 100, 10, S) +
        lamp(72, 10, 5) +
        arrow(72, 15, 72, 29, O) +
        alpha(
          sky,
          rect(130, 115, 100, 10, C) +
            soft(6, oval(170, 108, 52, 7, C)) +
            loop(4, (i) => arrow(162 + i * 19, 28, 98 + i * 29, 84 + i * 9, C, 1.6)),
        ) +
        sphere(83, 88, 26, D, 0.05) +
        alpha(sky, sphere(83, 88, 26, '#49689e', 0.05) + path('M96 66Q117 80 103 104', C, 3)) +
        text(177, 17, 'Open sky', b ? C : W, 10) +
        text(62, 136, 'Sheltered', W, 10) +
        text(181, 136, 'Exposed', W, 10)
      )
    },
    'Sky intensity',
  ),
  116: pic(
    'Lost in shadow',
    'Backlit edge',
    'Turn up the cyan light behind the figure. The right edge separates from the dark background while the front remains in shadow.',
    (b, p) =>
      dot(117, 57, 29, D) +
      solid('M64 122Q66 76 117 79Q168 76 170 122Z', D) +
      (b
        ? alpha(
            p,
            path('M122 28A29 29 0 0 1 133 81Q164 85 169 115', C, 4) +
              glow(195, 28, 21, C) +
              arrow(184, 36, 151, 53, C, 1.8),
          )
        : ''),
    'Rim strength',
  ),
  117: pic(
    'Card facing the light',
    'The same card tilted',
    'Look down the beam. The gold strip across the top shows how wide the card looks to the light. The blue arrow points straight out from the card. Turn it to 60° and compare the two strips.',
    (tilted, p) => {
      const angle = tilted ? Math.round(85 * p) : 0
      const t = (angle * pi) / 180
      const half = 43 * cos(t)
      const drop = 43 * sin(t)
      const power = Math.round(100 * cos(t))
      return (
        rect(66, 8, 108, 8, D, 2) +
        rect(120 - half, 8, 2 * half, 8, O, 1) +
        alpha(
          0.16,
          solid(
            'M' +
              (120 - half) +
              ' 16h' +
              2 * half +
              'V' +
              (66 + drop) +
              ' L' +
              (120 - half) +
              ' ' +
              (66 - drop) +
              'Z',
            O,
          ),
        ) +
        loop(13, (i) => {
          const dx = (i - 6) * 8
          return Math.abs(dx) <= half
            ? arrow(120 + dx, 18, 120 + dx, 66 + dx * Math.tan(t), O, 1.4)
            : line(120 + dx, 19, 120 + dx, 110, S, 0.85)
        }) +
        group(
          120,
          66,
          rect(-43, 0, 86, 6, color(0.25 + 0.7 * cos(t)), 1) +
            line(-43, 0, 43, 0, W, 2) +
            arrow(0, 0, 0, -34, C, 2.6),
          1,
          angle,
        ) +
        text(32, 61, angle + '°', W, 14) +
        text(120, 130, power + '% of the face-on amount', O, 12)
      )
    },
    'Surface angle',
    (p) => Math.round(85 * p) + '°',
    71,
  ),
  118: pic(
    'Direct path',
    'Colored bounce',
    'Darken the violet wall. Less light returns to the floor on the indirect route, while the direct path stays lit.',
    (b, p) =>
      floor +
      rect(187, 16, 13, 100, '#080913') +
      alpha(p, rect(187, 16, 13, 100, V)) +
      path('M187 16H200V116H187Z', S, 1) +
      lamp(49, 25) +
      arrow(49, 25, b ? 187 : 88, b ? 48 : 114, O) +
      (b
        ? alpha(p, arrow(187, 48, 88, 114, V) + oval(88, 115, 29, 4, V) + soft(6, oval(88, 109, 29, 4, V)))
        : oval(88, 115, 29, 4, O)),
    'Wall reflectance',
  ),
  119: pic(
    'First hit',
    'Light exchange',
    'Trace one route. The first bounce lights the ceiling. A second reaches the back of the partition. The third picks up its violet color and lights the floor beyond it.',
    (b, p) =>
      floor +
      rect(24, 18, 12, 98, W) +
      rect(24, 12, 193, 9, S) +
      rect(112, 52, 12, 64, V) +
      lamp(86, 90) +
      (b && p >= 1 / 6 ? arrow(36, 66, 167, 21, O) + soft(7, rect(146, 14, 43, 10, O)) : '') +
      (b && p >= 0.5 ? arrow(167, 21, 124, 92, O) + soft(7, rect(121, 71, 8, 41, O)) : '') +
      (b && p >= 5 / 6 ? arrow(124, 92, 178, 115, V) + soft(6, oval(178, 115, 33, 6, V)) : '') +
      arrow(86, 90, 36, 66, O),
    'Bounces',
    (p) => String(Math.round(3 * p)),
  ),
  120: gateMap,
  121: pic(
    'Two UV islands',
    'Baked illumination',
    'Each grid represents one wall. Follow the cyan grid to its baked lighting. Raising the resolution fills gaps in the diagonal shadow but costs more texture space.',
    (b, p) => {
      const n = 4 + Math.round(12 * p)
      const size = 96 / n
      return loop(2, (i) =>
        grid(n, n, (x, y) => {
          const shade = Math.abs((x + 0.5) / n - 0.23 - (0.51 * (y + 0.5)) / n) < 0.08
          const light = i ? (shade ? 0.21 : 0.91) : 0.2 + 0.31 * (x / n)
          return rect(
            18 + i * 108 + x * size,
            22 + y * size,
            size - 0.7,
            size - 0.7,
            b ? color(light) : i ? C : V,
            0,
          )
        }),
      )
    },
    'Texels per wall side',
    (p) => String(4 + Math.round(12 * p)),
  ),
  122: pic(
    'Probe weights',
    'Mixed light',
    'Move the white marker between the warm and cool probes. The lines show their weights. The right sphere and the two-color bar use that same mix. This one-dimensional blend ignores occluding walls.',
    (b, p) => {
      const x = 41 + 158 * p
      const mix = 'rgb(' + (255 - p * 169) + ',' + (190 + p * 32) + ',' + (102 + 114 * p) + ')'
      return (
        inner +
        rect(16, 14, 104, 113, '#42303a') +
        rect(120, 14, 104, 113, '#193d54') +
        probe(41, 32, O) +
        probe(199, 32, C) +
        alpha(p === 1 ? 0 : 1, line(41, 32, x, 80, O, 1 + 4 * (1 - p))) +
        alpha(p === 0 ? 0 : 1, line(199, 32, x, 80, C, 1 + 4 * p)) +
        line(33, 81, 207, 81, S, 1) +
        (b ? sphere(x, 80, 19, mix) : dot(x, 80, 6, W) + dot(x, 80, 2, B)) +
        rect(41, 108, 158, 6, C, 0) +
        rect(41, 108, 158 * (1 - p), 6, O, 0) +
        text(83, 32, Math.round(100 * (1 - p)) + '%', O, 10) +
        text(157, 32, Math.round(p * 100) + '%', C, 10)
      )
    },
    'Object position',
  ),
  123: pic(
    'Uniform spacing',
    'Refined cells',
    'The gold samples follow the steps where light can change sharply. Adding them refines a vertical slice of the volume near geometry while the cyan grid stays coarse in open air.',
    (b, p) =>
      grid(10, 6, (x, y) => dot(22 + x * 21, 18 + y * 19, 2, C)) +
      loop(5, (i) => rect(61 + 27 * i, 101 - i * 15, 27, 19 + i * 15, S)) +
      (b
        ? grid(5, Math.round(5 * p), (x, y) =>
            loop(3, (i) => dot(65 + x * 27 + i * 8, 96 - 15 * x - y * 6, 1.8, O)),
          )
        : ''),
    'Extra samples',
    (p) => String(15 * Math.round(5 * p)),
  ),
  124: pic(
    'Original environment',
    'Rotated environment',
    'The ring represents a panorama. Rotate it and follow the gold window and blue sky in the mirror ball. The ball stays fixed. This sketch tracks directions and omits the distortion of a curved mirror.',
    (b, p) => {
      const angle = b ? p * 270 : 0
      const panorama = (k: number) =>
        group(
          0,
          0,
          rect(-15, -64, 30, 12, O, 1) + line(0, -64, 0, -52, B, 2) + path('M-53 24A58 58 0 0 0 20 55', C, 9),
          k,
        )
      return (
        dot(120, 70, 58, S, 1) +
        dot(120, 70, 43, D) +
        dot(120, 70, 43, 'url(#shade)') +
        group(120, 70, panorama(1) + panorama(0.48) + alpha(0.3, soft(4, panorama(0.53))), 1, angle) +
        text(32, 32, 'Sky', C, 11) +
        text(205, 113, 'Window', O, 11)
      )
    },
    'Rotation',
    (p) => Math.round(270 * p) + '°',
  ),
  125: pic(
    'Values clipped at 1',
    'Scene radiance',
    'Reduce exposure after capture. Paper and lamp fade together in the clipped copy. Only the HDR lamp retains its intense core. Numbers show stored values.',
    (b, p) => {
      const exposure = 2 ** (4 * p - 4)
      const level = Math.min(1, exposure * (b ? 16 : 1))
      return (
        rect(39, 48, 47, 43, color(exposure ** 0.45)) +
        alpha(level, soft(9, dot(168, 68, 23, O))) +
        dot(168, 68, 17, color(level ** 0.45)) +
        text(63, 32, 'Paper') +
        text(168, 32, 'Lamp', O) +
        text(63, 117, '1.0') +
        text(168, 117, b ? '16.0' : '1.0', O)
      )
    },
    'Exposure',
    (p) => (4 * p - 4).toFixed(1) + ' EV',
  ),
  126: penumbra,
  127: pic(
    'Unfiltered spotlight',
    'Moving light function',
    'Watch the white mark on the floor. The cone stays put while a moving pattern scales the light. Dark bands receive only a fraction of the brightness even with a clear path to the lamp.',
    (b, p) => {
      const marks = !b
        ? oval(120, 101, 104, 17, O)
        : loop(104, (i) => {
            const u = (i + 0.5) / 52 - 1
            const half = 17 * Math.sqrt(1 - u * u)
            const fraction = 0.12 + 0.88 * (0.5 + 0.5 * cos(u * 13 + 9 * p))
            return alpha(fraction, rect(16 + i * 2, 101 - half, 2.5, 2 * half, O, 0))
          })
      return (
        rect(9, 74, 222, 54, D, 3) +
        loop(8, (i) => line(29 + i * 26, 74, 29 + i * 26, 127, S, 1)) +
        line(10, 101, 230, 101, S, 1) +
        solid('M120 21L16 101H224Z', '#ffba551f') +
        marks +
        oval(120, 101, 104, 17, '#ffe5ae', 1.2) +
        line(120, 83, 120, 119, W, 1.6) +
        lamp(120, 21, 8) +
        text(120, 137, (b ? Math.round(12 + 88 * (0.5 + 0.5 * cos(9 * p))) : 100) + '% at center', W, 10)
      )
    },
    'Pattern offset',
    (p) => Math.round((p * 9 * 180) / pi) + '°',
  ),
  128: pic(
    'Wide distribution',
    'Directional IES profile',
    'Longer spokes mean more light in that direction. Tilt both fixtures together. The broad distribution stays even while the narrow central beam sweeps sideways. Both profiles are illustrative.',
    (b, p) =>
      lamp(120, 35) +
      loop(39, (i) => {
        const a = (i - 19) * 0.076,
          angle = a - ((p - 0.5) * pi) / 3,
          r = b ? 22 + 72 * Math.pow(cos(a * 3), 8) * cos(a) : 68
        return line(120, 35, 120 + r * sin(angle), 35 + r * cos(angle), O, 1.7)
      }),
    'Fixture tilt',
    (p) => Math.round((p - 0.5) * 60) + '°',
  ),
  129: pic(
    'No linking',
    'Linked receivers',
    'Choose which actors receive the lamp. The distance and light position stay fixed, even when both actors are excluded.',
    (b, p) =>
      sun +
      loop(2, (i) => {
        const linked = !b || (Math.round(p * 3) & (1 << (1 - i))) !== 0
        return (
          actor(68 + i * 102, 118, 1.15, linked ? O : S) + (linked ? arrow(120, 27, 68 + i * 102, 46, O) : '')
        )
      }),
    'Receivers',
    (p) => ['None', 'Right', 'Left', 'Both'][Math.round(3 * p)],
  ),
  130: pic(
    'Full scene',
    'Visible pixels only',
    'Crop the violet strip out of the cyan frame. The wall is still there, but its contribution to the floor vanishes when no violet pixels remain. A screen-only estimate has no other record of that source.',
    (b, p) => {
      const x = b ? 222 - 70 * p : 222
      const visible = Math.min(1, Math.max(0, (x - 170) / 27))
      return (
        rect(18, 27, 206, 95, '#23304c') +
        rect(170, 38, 27, 67, V, 1) +
        rect(18, 105, 206, 15, S, 0) +
        alpha(
          visible,
          soft(5, oval(97, 105, 37, 8, V)) + oval(97, 105, 31, 4, V) + arrow(170, 63, 97, 102, V),
        ) +
        rect(222, 28, 2, 94, S) +
        alpha(0.78, rect(x, 27, 224 - x, 95, B, 0)) +
        path('M18 27H' + x + 'V122H18Z', C, 1.8) +
        text(60, 17, 'Camera', C, 10) +
        text(170, 17, Math.round(visible * 100) + '% visible', W, 10) +
        text(92, 136, visible ? 'Indirect tint' : 'No tint', visible ? V : W, 10)
      )
    },
    'Crop from right',
    (p) => (70 * p).toFixed(1) + ' px',
  ),
  131: pic(
    'One ray misses',
    'Many wall samples',
    'From a single floor point, each ray tests a wall location. Follow the gold rays to the bright strip. Raising the sample count can reveal a small light that the first ray missed, without guaranteeing an exact average.',
    (b, p) => {
      const n = b ? 2 + Math.round(p * 12) : 1
      let hits = 0
      const samples = loop(n, (i) => {
        const y = 27 + ((i * 37 + 53) % 79)
        const lit = y >= 38 && y <= 61
        if (lit) hits++
        return (
          line(54, 111, 186, y, lit ? O : S, lit ? 1.8 : 1.2) +
          (lit ? dot(186, y, 3, O) : rect(184, y - 2, 4, 4, W))
        )
      })
      return (
        rect(15, 111, 204, 9, S) +
        rect(187, 21, 15, 90, D, 0) +
        rect(187, 38, 15, 23, O, 0) +
        soft(5, rect(186, 38, 14, 23, O)) +
        alpha(hits / n, soft(5, oval(54, 110, 31, 11, O))) +
        samples +
        dot(54, 111, 4, W) +
        text(51, 134, 'Receiver', W, 10) +
        text(177, 14, 'Bright strip', O, 10) +
        text(58, 20, hits + ' / ' + n + ' bright', hits ? O : W, 11)
      )
    },
    'Samples',
    (p) => String(2 + Math.round(12 * p)),
  ),
  132: pic(
    'Trace one route',
    'Sample more routes',
    'Start at the camera and follow the bright route to the floor, then the wall, then the light. The faint routes also sample that pixel. This slice shows paths that reach the lamp, without computing their radiance.',
    (b, p) => {
      const n = b ? 2 + Math.round(12 * p) : 1
      const first = [104, 64]
      const background = loop(n - 1, (i) =>
        alpha(0.35, path('M104 112L190 ' + (37 + noise(i + 9) * 61) + 'L74 21', S, 1.2)),
      )
      return (
        rect(11, 112, 198, 8, S) +
        rect(190, 26, 10, 87, V) +
        background +
        arrow(28, 66, first[0], 112, C, 2) +
        arrow(first[0], 112, 190, first[1], V, 2) +
        arrow(190, first[1], 74, 21, O, 2) +
        poly(23, 66, 9, 3, C, 90) +
        lamp(74, 21, 6) +
        dot(first[0], 112, 3, W) +
        dot(190, first[1], 3, W) +
        text(33, 51, 'Camera', C, 10) +
        text(75, 10, 'Light', O, 9) +
        text(102, 134, '1 · Floor', W, 10) +
        text(213, 21, '2 · Wall', V, 10) +
        text(150, 16, n + (n > 1 ? ' paths' : ' path'), W, 10)
      )
    },
    'Paths',
    (p) => String(2 + Math.round(12 * p)),
  ),
  133: pic(
    'First visible depth',
    'Test nearby points',
    'The camera looks down. Follow the same columns across both panels. A circle lies in open space. A gold square falls behind the first depth and counts as a possible blocker. This slice ignores distant-depth rejection.',
    (b, p) => {
      let blocked = 0
      const taps = loop(11, (i) => {
        const x = 107 + (i - 5) * (4 + 12 * p),
          hit = x >= 135,
          first = hit ? 37 : 103
        if (hit) blocked++
        const y = 99 - 30 * Math.sqrt(1 - ((i - 5) / 5) ** 2)
        return b
          ? hit
            ? line(x, first, x, y, O, 1) + rect(x - 2.65, y - 2.65, 5.3, 5.3, O, 0)
            : dot(x, y, 2.4, C)
          : arrow(x, 19, x, first, hit ? O : C, 1.35)
      })
      return (
        solid('M11 103H135V37H226V114H11Z', D) +
        path('M11 103H135V37H226', S, 3) +
        taps +
        dot(107, 103, 4, W) +
        text(120, 12, b ? blocked + ' of 11 behind surface' : 'Camera ↓', b && blocked ? O : W, 10) +
        text(107, 132, 'Floor sample', W, 10)
      )
    },
    'Screen radius',
    (p) => Math.round(20 + 60 * p) + ' px',
  ),
  134: pic(
    'Near and far ridges',
    'Horizon angle',
    'Raise the near ridge. The higher angle sets the horizon even when its peak is lower. The gold sector marks directions blocked in this one depth slice.',
    (b, p) => {
      const h = 93 - 66 * p,
        near = Math.atan2(112 - h, 61),
        far = Math.atan2(86, 150),
        t = Math.max(near, far)
      const d = Math.min(179 / cos(t), 96 / sin(t))
      const point = (r: number, a: number) => [40 + r * cos(a), 112 - r * sin(a)]
      const q = point(44, t)
      const end = point(d, t)
      return (
        solid('M15 112H70L101 ' + h + 'L131 89L190 26L220 21V122H15Z', D) +
        path('M15 112H70L101 ' + h + 'L131 89L190 26L220 21', S, 3) +
        (b
          ? path('M40 112L84 112A44 44 0 0 0 ' + q.join(' ') + 'Z', O, 1, '#ffb34755') +
            arrow(40, 112, end[0], end[1], O, 2.2)
          : line(40, 112, 101, h, V, 1.5) + line(40, 112, 190, 26, C, 1.5)) +
        dot(101, h, 3, V) +
        dot(190, 26, 3, C) +
        dot(40, 112, 4, W) +
        text(
          56,
          15,
          b ? (near > far ? 'Near' : 'Far') + ' wins' : 'Near ' + Math.round((near * 180) / pi) + '°',
          b ? O : V,
          10,
        ) +
        text(
          167,
          135,
          b ? Math.round((t * 180) / pi) + '° horizon' : 'Far ' + Math.round((far * 180) / pi) + '°',
          b ? O : C,
          10,
        )
      )
    },
    'Ridge height',
    (p) => Math.round(19 + 66 * p) + ' px',
  ),
  135: pic(
    '1 · Find the horizon',
    '2 · Weight visible sky',
    'Move the wall away. The gold horizon drops, revealing more sky. Cyan spokes shorten toward the ground because grazing light contributes less. The percentage measures weighted visibility in one slice viewed from overhead.',
    (weighted, p) => {
      const gap = 12 + 76 * p,
        x = 112 + gap,
        height = 49
      const horizon = Math.atan2(height, gap)
      // View and normal coincide. On this half-slice the visible integral of
      // cos(theta) sin(theta) is 0.5 cos²(horizon). The other side is open.
      const visibility = (1 + cos(horizon) ** 2) / 2
      const rays = loop(25, (i) => {
        const angle = ((i + 0.5) * pi) / 25
        const hit = angle < horizon
        if (hit && weighted) return ''
        const radius = hit ? gap / cos(angle) : weighted ? 94 * sin(angle) : 94
        return line(
          112,
          115,
          112 + radius * cos(angle),
          115 - radius * sin(angle),
          hit ? S : weighted ? C : V,
          1.7,
        )
      })
      return (
        floor +
        rect(x, 115 - height, 25, height, S, 0) +
        rays +
        line(112, 115, x, 115 - height, O, 2.4) +
        dot(x, 115 - height, 3, O) +
        dot(112, 115, 3.8, W) +
        text(
          121,
          13,
          weighted
            ? Math.round(100 * visibility) + '% visible'
            : Math.round((horizon * 180) / pi) + '° above floor',
          weighted ? C : O,
          11,
        ) +
        text(112, 133, 'Floor point', W, 10)
      )
    },
    'Wall distance',
    (p) => Math.round(12 + 76 * p) + ' px',
  ),
  136: pic(
    'Short traces',
    'Adjustable traces',
    'The white floor point sends out eighteen rays. Increase their reach until some terminate against the wall. A gold square means blocked. A cyan dot means nothing was hit within range.',
    (b, p) => {
      const r = b ? 17 + 79 * p : 17
      let hits = 0
      const rays = loop(18, (i) => {
        const angle = ((i + 0.5) * pi) / 18
        const hit = cos(angle) * r > 29
        const length = hit ? 29 / cos(angle) : r
        const x = 112 + cos(angle) * length,
          y = 115 - sin(angle) * length
        if (hit) hits++
        return (
          line(112, 115, x, y, hit ? O : V, 1.4) + (hit ? rect(x - 2, y - 2, 4, 4, O, 0) : dot(x, y, 1.8, C))
        )
      })
      return (
        floor +
        rect(141, 16, 47, 100, S, 3) +
        rays +
        dot(112, 115, 3, W) +
        text(112, 134, hits + ' of 18 blocked', hits ? O : C)
      )
    },
    'Ray length',
    (p) => Math.round(17 + 79 * p) + ' px',
  ),
  137: pic(
    'Distance to the roof',
    'One test for the sky above',
    'The white dot sits level with the underside of the roof. Compare the space around it with the circle a growing cone needs at that height. When does the roof touch the circle? When does it reach the dot?',
    (test, p) => {
      const width = 135 + Math.round(100 * p)
      const gap = Math.max(0, 190 - width)
      const s = 0.52,
        x = 92,
        y = 116 - 155 * s
      const edge = x + (190 - width) * s
      const r = 49.6 * s
      const tint = gap < 49.6 ? O : C
      return (
        floor +
        rect(x + 190 * s, y, 16, 116 - y, S, 0) +
        rect(edge, y - 15, x + 190 * s + 16 - edge, 15, V, 0) +
        line(x, 116, x, y, W, 1.5) +
        (test
          ? solid('M' + x + ' 116L' + (x - r) + ' ' + y + 'h' + 2 * r + 'Z', '#7af4ff32') +
            path('M' + (x - r) + ' ' + y + 'L' + x + ' 116L' + (x + r) + ' ' + y, tint, 1.6) +
            dot(x, y, r, tint, 2.1) +
            line(x, y, x + r, y, tint, 1.9) +
            text(153, 64, '49.6 cm', tint, 12) +
            text(
              120,
              134,
              !gap ? 'Roof at dot' : gap < 49.6 ? 'Circle overlaps roof' : 'Circle fits',
              tint,
              13,
            )
          : (gap ? dot(x, y, gap * s, C, 1.9) + line(x, y, edge, y, C, 2) + dot(edge, y, 3.2, C) : '') +
            text(144, 83, '155 cm', W, 12) +
            text(120, 134, 'Gap · ' + gap + ' cm', C, 13)) +
        dot(x, y, 4.2, W) +
        oval(x, 115, 10, 3.4, O, 2)
      )
    },
    'Overhang width',
    (p) => 135 + Math.round(100 * p) + ' cm',
    30,
  ),
  138: skyDirection,
  139: pic(
    '4 mm wide',
    '16 mm wide',
    'Both cuts are 8 mm deep. From the middle of each floor, check 13 directions. A dot marks a wall hit. A line without a dot ran out of reach or escaped through the opening. The count is a side view of the idea behind a short-range occlusion test.',
    (wide, p) => {
      const reach = 1 + Math.round(p * 160) * 0.1
      const half = wide ? 8 : 2
      const scale = 5.1
      let hits = 0
      const rays = loop(13, (i) => {
        const angle = ((i - 6) * 13 * pi) / 180
        const wall = half / Math.abs(sin(angle))
        const hit = wall <= reach && wall * cos(angle) <= 8
        if (hit) hits++
        const len = (hit ? wall : reach) * scale
        const x = 120 + len * sin(angle),
          y = 100 - len * cos(angle)
        return line(120, 100, x, y, hit ? O : C, 1.4) + (hit ? dot(x, y, 2.4, O) : '')
      })
      const gap = half * scale
      return (
        rect(4, 59.2, 116 - gap, 51, '#73462b', 0) +
        rect(120 + gap, 59.2, 116 - gap, 51, '#73462b', 0) +
        rect(4, 100, 232, 11, '#73462b', 0) +
        path('M4 59.2H' + (120 - gap) + 'V100H' + (120 + gap) + 'V59.2H236', '#efb67a', 1.8) +
        rays +
        dot(120, 100, 3, W) +
        text(120, 131, hits + ' of 13 hit a wall', W, 12)
      )
    },
    'Reach',
    (p) => (1 + Math.round(p * 160) * 0.1).toFixed(1) + ' mm',
    25,
  ),
  140: pic(
    '1 · Store the first hit',
    '2 · Compare the wall depth',
    'Trace A and B from the lamp. The wall is 6 m away along each ray. Raise the blocker. B first hits it at 3 m, so the wall at 6 m falls in shadow there. A still reaches the wall directly.',
    (test, p) => {
      const x = 22,
        y = 66,
        end = 204,
        mid = (x + end) / 2
      const top = 104 - 36 * p,
        blocked = top <= 85
      const ray = (r: number) => 'M22 66L204 ' + r
      const label = (yy: number, value: string, c: string) =>
        rect(128, yy - 9, 59, 16, '#111a30', 5) + text(157, yy + 2, value, c, 9)
      const mark = (yy: number, name: string, col: string) =>
        dot(end, yy, 7, B) + dot(end, yy, 5, col) + text(221, yy + 3, name, W, 10)
      return (
        solid('M22 66L204 19V113Z', '#473528') +
        rect(202, 14, 7, 103, '#7584a7', 2) +
        rect(200, 14, 3, 103, '#bec9d9', 1) +
        '<path d="' +
        ray(104) +
        '" stroke="#f59ea9" stroke-width="1.5" stroke-dasharray="3 4"/>' +
        arrow(x, y, end, 28, C, 1.8) +
        arrow(x, y, blocked ? mid : end, blocked ? 85 : 104, blocked ? O : C, 1.8) +
        solid('M113 ' + top + 'l9 3V119H113Z', '#8a6eaa') +
        rect(mid, top, 2, 119 - top, '#f3d9ff', 1) +
        lamp(x, y) +
        text(24, 46, 'Light', O, 9) +
        text(102, 132, 'Blocker', W, 9) +
        text(204, 132, 'Wall', W, 9) +
        label(20, test ? '6 = 6 m' : '6 m', C) +
        label(81, test ? (blocked ? '6 > 3 m' : '6 = 6 m') : blocked ? '3 m' : '6 m', blocked ? O : C) +
        mark(28, 'A', C) +
        (test || !blocked
          ? mark(104, 'B', blocked ? P : C)
          : dot(mid, 85, 4, O) + text(221, 107, 'B', W, 10)) +
        (test
          ? text(66, 18, 'A · LIT', C, 9) +
            text(51, 112, blocked ? 'B · SHADOW' : 'B · LIT', blocked ? P : C, 9)
          : text(59, 18, 'Light view', W, 9))
      )
    },
    'Blocker height',
    (p) => (p < 19 / 36 ? 'B lit' : 'B blocked'),
  ),
  141: pic(
    'Middle post at 6 m',
    'Middle post at 66 m',
    'Both gold posts are 28 cm wide. Each dot marks the center of one column in an 80-column map. When a dot hits the post, that whole column turns dark below it. Move the split and see when the rays miss.',
    (far, p) => {
      const split = Math.round(12 + 46 * p)
      const start = far ? split : 0
      const center = far ? 66 : 6
      const pitch = ((far ? 72 : split) - start) / 80
      const samples = Array.from({ length: 80 }, (_, i) => start + (i + 0.5) * pitch - center)
      const hits = samples.filter((d) => Math.abs(d) <= 0.14).length
      return (
        text(120, 16, 'Spacing  ' + Number((pitch * 100).toFixed(2)) + ' cm', W, 12) +
        rect(0, 79, 240, 30, '#f2cd96', 0) +
        rect(106, 45, 28, 25, O, 2) +
        loop(80, (i) => {
          const x = 120 + 100 * samples[i]
          if (x < -38 || x > 278) return ''
          const hit = Math.abs(samples[i]) <= 0.14
          return (
            (hit ? rect(x - 50 * pitch, 79, 100 * pitch + 0.2, 30, B, 0) : '') +
            line(x, 30, x, hit ? 43 : 77, hit ? C : S, 1.3) +
            dot(x, 56, 3.8, hit ? B : W) +
            line(x - 50 * pitch, 79, x - 50 * pitch, 109, '#6b5548', 0.8)
          )
        }) +
        text(
          120,
          130,
          hits === 0 ? 'No shadow' : hits === 1 ? '1 column in shadow' : hits + ' columns in shadow',
          hits ? C : W,
          12,
        )
      )
    },
    'First split',
    (p) => Math.round(12 + 46 * p) + ' m',
    0,
  ),
  142: pic(
    '1 · Test 16 depths',
    '2 · Average visibility',
    'Each white cell passes its own depth test. Divide the number of white cells by sixteen to predict the brightness of the middle strip. The filter averages these yes or no decisions.',
    (b, p) => {
      const n = Math.round(16 * p),
        rank = [0, 1, 3, 6, 2, 4, 7, 10, 5, 8, 11, 13, 9, 12, 14, 15]
      const shade = color(n / 16)
      return b
        ? rect(25, 27, 190, 65, D, 4) +
            rect(27, 29, 60, 61, color(0), 0) +
            rect(87, 29, 66, 61, shade, 0) +
            rect(153, 29, 60, 61, W, 0) +
            path('M87 23V96M153 23V96', C, 1.5) +
            text(120, 16, Math.round((100 * n) / 16) + '% lit', C, 11) +
            text(57, 110, '0%', W) +
            text(120, 110, 'Filtered', C, 10) +
            text(183, 110, '100%', W) +
            text(120, 132, n + ' ÷ 16 = ' + n / 16, W, 10)
        : grid(4, 4, (x, y, i) => rect(72 + x * 24, 15 + y * 24, 22, 22, rank[i] < n ? W : D)) +
            text(120, 129, n + ' lit · ' + (16 - n) + ' blocked', W, 10)
    },
    'Passing tests',
    (p) => Math.round(16 * p) + ' / 16',
  ),
  143: pic(
    'Disk on the floor',
    'Adjustable gap',
    'The white dot marks the right edge of the disk. See where the two lines through it reach the floor. Between those marks, only some of the lamp is visible.',
    (adjustable, p) => {
      // A diameter through the 200 cm lamp and 96 cm disk, drawn at 0.4 units per cm.
      const cm = adjustable ? Math.round(90 * p) : 0
      const y = 102 - 0.4 * cm
      const spread = cm / (200 - cm)
      const inner = 19.2 - 20.8 * spread,
        outer = 19.2 + 59.2 * spread
      return (
        rect(8, 102, 224, 14, '#f9d59a', 0) +
        loop(42, (i) => {
          const x = inner + ((outer - inner) * (i + 0.5)) / 42
          return alpha(1 / (i + 1), rect(120 - x, 102, 2 * x, 14, B, 0))
        }) +
        solid('M139.2 ' + y + ' L' + (120 + inner) + ' 102H' + (120 + outer) + 'Z', '#ffbf573b') +
        line(80, 22, 120 + outer, 102, O, 1.8) +
        line(160, 22, 120 + inner, 102, C, 1.8) +
        rect(80, 17, 80, 5, O, 1) +
        text(120, 12, '200 cm lamp', O, 11) +
        rect(100.8, y - 5, 38.4, 5, '#ff8366', 1) +
        text(45, y - 1, 'Disk', W, 11) +
        line(61, y - 3, 97, y - 3, W, 1) +
        dot(120 + outer, 102, 2.4, O) +
        dot(120 + inner, 102, 2.4, C) +
        dot(139.2, y, 2.4, W) +
        text(120, 132, cm ? 'Soft edge · ' + Math.round(spread * 200) + ' cm wide' : 'Sharp edge', W, 12)
      )
    },
    'Gap under disk',
    (p) => Math.round(p * 90) + ' cm',
    83,
  ),
  144: pic(
    'Find the nearest surface',
    'Move toward the lamp',
    'The white dot is where the next step starts. The circle just touches the block. The arrow shows how far you can travel toward the lamp without crossing a surface. Follow the dot through the gap.',
    (advance, p) => {
      const step = Math.round(8 * p)
      const clearance = (x: number) => Math.hypot(Math.max(108 - x, 0, x - 156), 10)
      const steps = [60]
      for (let i = 0; i < step; i++) steps.push(steps[i] + clearance(steps[i]))
      const x = steps[step],
        radius = clearance(x),
        to = Math.min(x + radius, 212)
      const nearest = Math.max(108, Math.min(x, 156))
      return (
        rect(108, 9, 48, 50, V, 0) +
        text(132, 38, 'Block', B, 12) +
        line(60, 69, 212, 69, S, 1.3) +
        line(60, 69, x, 69, C, 2) +
        loop(step, (i) => dot(steps[i], 69, 2.4, C)) +
        dot(x, 69, radius, C, 1.7) +
        lamp(212, 69, 6) +
        (advance
          ? arrow(x, 69, to, 69, O, 2.8)
          : line(x, 69, nearest, 59, O, 2.6) + dot(nearest, 59, 3.2, O)) +
        dot(x, 69, 3.3, W) +
        text(
          120,
          134,
          advance
            ? (to === 212 ? 'Lamp reached · ' : 'Step · ') + Math.round(to - x) + ' cm'
            : 'Nearest · ' + Math.round(radius) + ' cm',
          W,
          13,
        )
      )
    },
    'Follow the trace',
    (p) => 'Step ' + (1 + Math.round(p * 8)) + ' of 9',
    0,
  ),
  145: pic(
    'Light reaching the dot',
    'Shadow across the floor',
    'Lift one capsule. The dot stays on the floor. Gold lines can reach the light, while the short pink ones hit the capsule. The strip repeats that test across the floor with more samples. The bracket includes even the faintest edges. Compare the width and darkness of the shadow at both ends of the slider.',
    (floorView, p) => {
      const h = Math.round(16 + 64 * p)
      const halfSpan = h + 16 + 8 * Math.SQRT2
      const blocked = (x: number, k: number) => Math.abs(x + h * k) <= 16 + 8 * Math.hypot(1, k)
      const hits = (x: number, count: number) => {
        let n = 0
        for (let i = 0; i < count; i++) if (blocked(x, (2 * i) / (count - 1) - 1)) n++
        return n
      }
      if (floorView)
        return (
          rect(8, 31, 224, 69, '#d7e3ef', 3) +
          loop(112, (i) =>
            rect(
              8 + 2 * i,
              31,
              i === 111 ? 2 : 3.3,
              69,
              color(0.92 - (0.8 * hits(2 * i - 111, 129)) / 129),
              0,
            ),
          ) +
          text(120, 16, 'Shadow width   ' + Math.round(2 * halfSpan) + ' cm', W, 12) +
          line(120 - halfSpan, 24, 120 + halfSpan, 24, C, 1.4) +
          line(120 - halfSpan, 20, 120 - halfSpan, 29, C, 1.4) +
          line(120 + halfSpan, 20, 120 + halfSpan, 29, C, 1.4) +
          line(120, 28, 120, 104, '#0a142a', 1) +
          dot(120, 65, 6, B) +
          dot(120, 65, 4, C) +
          text(120, 124, 'Dot under the center', W, 11)
        )
      return (
        rect(17, 7, 206, 6, O, 2) +
        loop(17, (i) => {
          const k = (i - 8) / 8
          const cut = blocked(0, k)
          const near = h - 8
          const a = Math.abs(k)
          const d = !cut
            ? 100
            : a * near <= 16
              ? near
              : (16 * a + h - Math.sqrt(Math.max(0, 64 * (1 + a * a) - (h * a - 16) ** 2))) / (1 + a * a)
          return line(120, 113, 120 + d * k, 113 - d, cut ? P : O, 1.35)
        }) +
        line(104, 113 - h, 136, 113 - h, B, 18) +
        line(104, 113 - h, 136, 113 - h, V, 16) +
        line(15, 113, 225, 113, S, 2) +
        dot(120, 113, 5, C) +
        text(120, 134, hits(0, 17) + ' of 17 blocked', W, 12)
      )
    },
    'Capsule height',
    (p) => Math.round(16 + 64 * p) + ' cm',
    50,
  ),
  146: pic(
    'Single center ray',
    'Sample visibility',
    'Cast rays from the floor point toward equally spaced positions on the light. A square marks a blocked ray. Each turquoise dot reaches the emitter. The visible fraction is an estimate, so a sparse sample can miss the blocker.',
    (b, p) => {
      const count = b ? Math.round(p * 20) + 2 : 1
      let clear = 0
      const rays = loop(count, (i) => {
        const dx = b ? -78 + (156 * i) / (count - 1) : 0,
          hit = Math.abs(0.5 * dx) <= 15
        if (!hit) clear++
        return hit
          ? line(120, 114, 120 + dx / 2, 68, O, 1.2) + rect(118 + dx / 2, 66, 4, 4, O, 0)
          : line(120, 114, 120 + dx, 22, C, 1.45) + dot(120 + dx, 22, 2.3, C)
      })
      return (
        floor +
        source(162) +
        rect(105, 60, 30, 8, V) +
        rays +
        dot(120, 114, 3.8, W) +
        text(120, 11, 'Emitter', O, 10) +
        text(
          120,
          134,
          clear + ' / ' + count + ' clear · ' + Math.round((clear * 100) / count) + '% visible',
          clear ? C : W,
          10,
        )
      )
    },
    'Ray count',
    (p) => String(Math.round(p * 20) + 2),
  ),
}
