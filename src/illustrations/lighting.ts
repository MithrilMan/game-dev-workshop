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
  box,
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
const occluder = rect(141, 16, 47, 100, S, 3)
function fan(n: number, r: number, gap = 29, weighted = false) {
  return loop(n, (i) => {
    const a = ((i + 0.5) * pi) / n,
      hit = cos(a) * r > gap,
      l = hit ? gap / cos(a) : weighted ? r * sin(a) : r,
      x = 112 + cos(a) * l,
      y = 115 - sin(a) * l
    return line(112, 115, x, y, hit ? O : V, 1.4) + dot(x, y, 2, hit ? O : C)
  })
}
const patch = (blur: number, w = 57, x = 124) => soft(blur, oval(x, 110, w, 7, '#040510'))
const base = rect(7, 87, 226, 41, D, 6)
const probe = (x: number, y: number, c = C) => dot(x, y, 8, c, 1) + dot(x, y, 3, c)
const inner = rect(15, 13, 210, 115, '#292744', 5)
const sun = lamp(120, 20, 7)
const source = (w: number) => rect(120 - w / 2, 16, w, 6, O, 3)
const cast = (w: number, h = 60) => {
  const span = 52 / (h - 20),
    edge = 26 * (1 + span),
    a = (w / 2) * span
  return (
    base +
    source(w) +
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
    'Light returned to the card',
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
  112: pic(
    'Open sky · 15 clear paths',
    'Sky blocked by the pillar',
    'Each line tests a direction from the same floor point. A dot at the end means open sky. A square marks a hit within reach. Move the pillar away to open more paths. This slice counts directions equally.',
    (b, p) => {
      const gap = 96 - 80 * p
      let hits = 0
      const paths = loop(15, (i) => {
        const angle = ((i + 0.5) * pi) / 15,
          hit = b && cos(angle) * 89 > gap
        const reach = hit ? gap / cos(angle) : 89
        const x = 112 + cos(angle) * reach,
          y = 115 - sin(angle) * reach
        if (hit) hits++
        return (
          line(112, 115, x, y, hit ? O : '#8dbeec', 1.25) +
          (hit ? rect(x - 2, y - 2, 4, 4, O, 0.4) : dot(x, y, 2, C))
        )
      })
      return (
        rect(9, 115, 222, 10, '#465579', 2) +
        (b ? rect(112 + gap, 22, 23, 93, '#67558d', 1) + rect(112 + gap, 22, 3, 93, V, 1) : '') +
        paths +
        dot(112, 115, 5, B) +
        dot(112, 115, 3.2, W) +
        text(112, 136, 'Sample point', W, 9) +
        text(41, 15, 15 - hits + ' clear', C, 10) +
        text(194, 15, hits + ' blocked', hits ? O : W, 10)
      )
    },
    'Pillar proximity',
    (p) =>
      Array.from({ length: 15 }, (_, i) => cos(((i + 0.5) * pi) / 15) * 89).filter((x) => x > 96 - 80 * p)
        .length + ' hits',
  ),
  113: pic(
    'Missing contact',
    'Near-field shadow',
    'The long shadow starts a few pixels beyond the sole. The short trace restores the contact patch. Look at the bright gap just beyond the heel, where the main shadow begins.',
    (b) =>
      rect(12, 87, 216, 33, '#b3a68e', 4) +
      alpha(0.84, soft(1.7, solid('M105 102L146 102L217 89H163Z', B))) +
      (b ? alpha(0.9, soft(1.6, oval(77, 102, 44, 5, B))) : '') +
      solid('M60 18H103L98 73L101 97H32Q29 81 53 76Z', '#9363d0') +
      solid('M81 18H103L98 75L101 97H82Z', '#604392') +
      rect(31, 94, 71, 7, '#29223f', 1) +
      line(56, 63, 83, 67, W, 3) +
      line(54, 73, 81, 77, W, 3) +
      arrow(142, 42, 102, 99, b ? C : O, 2) +
      text(168, 31, b ? 'Contact' : 'Gap', b ? C : O, 12),
  ),
  114: pic(
    'Point source',
    'Extended source',
    'The outer rays bound a partial shadow. Widening the source softens the transition.',
    (b, p) => cast(b ? 3 + p * 47 : 1),
    'Emitter size',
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
    'The thin strip follows just the side of the silhouette facing the light.',
    (b, p) =>
      dot(117, 57, 29, D) +
      solid('M64 122Q66 76 117 79Q168 76 170 122Z', D) +
      (b ? alpha(p, path('M122 28Q164 42 136 81Q161 86 168 115', C, 4) + glow(195, 28, 21, C)) : ''),
    'Rim strength',
  ),
  117: pic(
    'Facing the beam',
    'Tilted card',
    'All rays are parallel. Rotate the card and count the amber rays that still hit it. The cyan arrow is the surface normal. The percentage uses the cosine of the angle, independent of how many rays are drawn.',
    (b, p) => {
      const angle = b ? Math.round(p * 85) : 0,
        t = (angle * pi) / 180,
        half = 46 * cos(t)
      return (
        rect(66, 13, 108, 6, O) +
        loop(13, (i) => {
          const delta = (i - 6) * 8
          const hit = Math.abs(delta) <= half
          return hit
            ? arrow(120 + delta, 20, 120 + delta, 74 + delta * Math.tan(t), O, 1.4)
            : alpha(0.35, line(120 + delta, 20, 120 + delta, 121, S, 1))
        }) +
        group(
          120,
          74,
          rect(-46, -2, 92, 7, color(0.15 + 0.85 * cos(t)), 1) + arrow(0, -2, 0, -38, C, 3),
          1,
          angle,
        ) +
        text(32, 45, angle + '°', W, 13) +
        text(191, 133, Math.round(cos(t) * 100) + '% direct', O, 10)
      )
    },
    'Surface angle',
    (p) => Math.round(85 * p) + '°',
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
    'Trace one route. The first bounce lights the ceiling. A second carries light behind the partition and a third reaches the floor.',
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
  120: pic(
    'Light baked here',
    'Object moved later',
    'Move the crate. Its original shadow is still painted into the ground lighting.',
    (b, p) => base + patch(4, 44, 73) + box(66 + (b ? 112 * p : 0), 79, 1.37),
    'Crate position',
  ),
  121: pic(
    'Two UV islands',
    'Baked illumination',
    'Each UV island stores a different wall. More texels on the same surface resolve the narrow diagonal shadow, at a cost in texture space.',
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
    'Nearest samples',
    'Mixed light',
    'Move the white marker between the warm and cool probes. The lines show their weights. The right sphere and the two-color bar use that same mix. This one-dimensional blend ignores occluding walls.',
    (b, p) => {
      const x = 41 + 158 * p
      const mix = 'rgb(' + (255 - p * 169) + ',' + (177 + p * 45) + ',' + (78 + 138 * p) + ')'
      return (
        inner +
        rect(16, 14, 104, 113, '#42303a') +
        rect(120, 14, 104, 113, '#193d54') +
        probe(41, 32, O) +
        probe(199, 32, C) +
        line(41, 32, x, 80, O, 1 + 4 * (1 - p)) +
        line(199, 32, x, 80, C, 1 + 4 * p) +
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
    'Add lighting samples in a slice of air above the stairs. The coarse cyan grid stays fixed farther away.',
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
    'Environment A',
    'Environment rotated',
    'Rotating the luminous window shifts its reflection around a stationary sphere.',
    (b, p) => {
      const a = b ? p * 4.9 : 0
      return (
        dot(120, 70, 62, S, 1) +
        sphere(120, 70, 41, D, 0.08) +
        group(120, 70, rect(-14, -63, 28, 9, O) + rect(-8, -33, 16, 10, W), 1, (a * 180) / pi)
      )
    },
    'Rotation',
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
        text(63, 117, '1.0') +
        text(168, 117, b ? '16.0' : '1.0', O)
      )
    },
    'Exposure',
    (p) => (4 * p - 4).toFixed(1) + ' EV',
  ),
  126: pic(
    'Small source',
    'Wide panel',
    'The reflected shape reveals the width of a rectangular emitter.',
    (b, p) =>
      source(b ? 24 + p * 114 : 9) +
      sphere(120, 86, 42, S, 0.01) +
      rect(120 - (b ? 4 + p * 21 : 3), 58, b ? 8 + p * 42 : 6, 8, W),
    'Panel width',
  ),
  127: pic(
    'Unfiltered spotlight',
    'Moving light function',
    'Follow the center tile while moving the pattern. Amber bands slide through a fixed cone. The dim bands represent a light multiplier near zero, with no geometry blocking the lamp.',
    (b, p) => {
      const marks = loop(104, (i) => {
        const u = (i + 0.5) / 52 - 1
        const half = 17 * Math.sqrt(1 - u * u)
        const fraction = b ? 0.18 + 0.82 * (0.5 + 0.5 * cos(u * 13 + 9 * p)) : 1
        return alpha(fraction, rect(16 + i * 2, 101 - half, 2.1, 2 * half, O, 0))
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
        text(120, 137, 'Center tile', W, 10)
      )
    },
    'Pattern offset',
  ),
  128: pic(
    'Wide distribution',
    'Directional IES profile',
    'Each spoke shows intensity in one direction. Rotate the fixture to aim its strongest lobe. These illustrative profiles use the same angular scale.',
    (b, p) =>
      lamp(120, 35) +
      loop(39, (i) => {
        const a = (i - 19) * 0.076,
          angle = a + ((p - 0.5) * pi) / 3,
          r = b ? 22 + 72 * Math.pow(cos(a * 3), 8) * cos(a) : 68
        return line(120, 35, 120 + r * sin(angle), 35 + r * cos(angle), O, 1.7)
      }),
    'Fixture tilt',
    (p) => Math.round((p - 0.5) * 60) + '°',
  ),
  129: pic(
    'Light affects both',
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
      const x = b ? 222 - 87 * p : 222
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
    'Average many routes',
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
  ),
  135: pic(
    'Hemisphere slice',
    'Cosine weighting',
    'Move the wall closer. Orange rays stop at the wall. On the right, the length of each open ray shows its cosine weight in this slice.',
    (b, p) => {
      const gap = 9 + 73 * p
      return floor + rect(112 + gap, 16, 29, 100, S) + fan(23, 81, gap, b)
    },
    'Wall distance',
  ),
  136: pic(
    'Short rays',
    'Longer rays',
    'Increasing trace length catches more of the hidden wall. Orange dots mark actual intersections.',
    (b, p) => floor + occluder + fan(18, b ? 17 + 79 * p : 17),
    'Ray length',
  ),
  137: pic(
    'Distance samples',
    'Blocked sky directions',
    'Extend the roof. A clearance circle starts to shrink when the roof becomes its nearest surface, even before the upward ray is blocked.',
    (b, p) => {
      const edge = 54 + p * 135
      return (
        floor +
        rect(35, 21, 14, 95, S) +
        rect(35, 20, edge - 35, 14, S, 0) +
        loop(5, (i) => {
          const x = 64 + 27 * i,
            roof = Math.hypot(Math.max(0, x - edge), 59 - 34)
          return b
            ? arrow(x, 113, x, x <= edge ? 35 : 14, x <= edge ? O : C)
            : dot(x, 59, Math.min(roof, x - 49, 116 - 59), C, 1) + dot(x, 59, 2, W)
        })
      )
    },
    'Roof reach',
  ),
  138: pic(
    'Geometric normal',
    'Bent normal',
    'Bring the wall closer. As it removes open directions, their average tilts away from the wall. The geometric normal stays vertical.',
    (b, p) => {
      const gap = 76 - 68 * p
      let dx = 0,
        dy = 0
      const rays = loop(22, (i) => {
        const a = ((i + 0.5) * pi) / 22
        if (75 * cos(a) > gap) return ''
        dx += cos(a)
        dy -= sin(a)
        return line(112, 115, 112 + 75 * cos(a), 115 - 75 * sin(a), V, 1.4)
      })
      const scale = 91 / Math.hypot(dx, dy)
      return (
        floor +
        rect(112 + gap, 16, 36, 100, S) +
        rays +
        arrow(112, 115, b ? 112 + dx * scale : 112, b ? 115 + dy * scale : 24, O, 4)
      )
    },
    'Wall proximity',
  ),
  139: pic(
    'Engraved surface',
    'Cavity mask',
    'Widen the engraving and compare the regenerated mask. White marks the recessed area a dust layer could cover.',
    (b, p) =>
      rect(22, 18, 196, 104, b ? B : S, 7) +
      loop(3, (i) =>
        group(
          60 + i * 60,
          70,
          path('M-16 -23L16 0 -16 23', b ? W : D, 3 + 15 * p) +
            (b ? '' : path('M-16 -23L16 0 -16 23', V, 1.2 + p)),
        ),
      ),
    'Groove width',
  ),
  140: pic(
    '1 · Store the first hit',
    '2 · Compare the wall depth',
    'Trace A and B from the lamp. The wall is 6 m away along each ray. Slide the blocker past B. When the stored distance changes from 3 m to 6 m, the wall receives direct light.',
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
    'One shadow map',
    'Three cascades',
    'Extend the cyan cascade. Its six columns must cover more world space, leaving less ground for the violet cascade.',
    (b, p) =>
      poly(19, 70, 10, 3, W, 90) +
      path('M32 68L222 12V128L32 72Z', S, 1) +
      loop(18, (i) => {
        const band = Math.floor(i / 6),
          near = 18 + p * 27,
          w = b ? [near / 6, (90 - near) / 6, 100 / 6][band] : 190 / 18,
          x = b ? [32, 32 + near, 122][band] + w * (i % 6) : 32 + w * i,
          h = (x + w - 32) * 0.29,
          c = b ? [C, V, O][band] : S
        return (
          line(x + w, 70 - h, x + w, 70 + h, c, 1.4) +
          loop(Math.floor(h / w + 0.5), (j) => {
            const y = (j + 0.5) * w,
              start = Math.max(x, 32 + y / 0.29)
            return line(start, 70 - y, x + w, 70 - y, c, 1) + line(start, 70 + y, x + w, 70 + y, c, 1)
          })
        )
      }),
    'Near cascade reach',
    (p) => Math.round(18 + 27 * p) + ' m',
  ),
  142: pic(
    '1 · Compare 16 depths',
    '2 · Average visibility',
    'Each white cell passes its own depth test. Count those cells, then divide by sixteen. The patch on the right shows the resulting light fraction. The filter averages the decisions after comparing depths.',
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
            text(120, 132, n + ' ÷ 16 = ' + (n / 16).toFixed(3), W, 10)
        : grid(4, 4, (x, y, i) => rect(72 + x * 24, 15 + y * 24, 22, 22, rank[i] < n ? W : D)) +
            text(120, 129, n + ' lit · ' + (16 - n) + ' blocked', W, 10)
    },
    'Lit fraction',
    (p) => Math.round(16 * p) + ' / 16',
  ),
  143: pic(
    'Touching the ground',
    'Raised above ground',
    'Follow the two rays that skim the right edge of the card. The floor between them sees only part of the panel. Lifting the card widens this transition, called the penumbra.',
    (b, p) => {
      const separation = b ? 46 * p : 0,
        h = 102 - separation
      const k = separation / (h - 18),
        center = 24 * (1 + k),
        blur = 32 * k
      const inner = center - blur,
        outer = center + blur
      return (
        rect(9, 102, 222, 16, '#e1ba86', 0) +
        source(64) +
        loop(36, (i) => {
          const w = outer - ((outer - inner) * (i + 0.5)) / 36
          return alpha(1 / (36 - i), rect(120 - w, 102, 2 * w, 16, B, 0))
        }) +
        line(88, 18, 120 + outer, 102, O, 1.5) +
        line(152, 18, 120 + inner, 102, C, 1.5) +
        rect(96, h - 6, 48, 6, S, 1) +
        dot(144, h, 2.6, W) +
        text(120, 11, 'Area light', O, 10) +
        text(53, h - 1, 'Card', W, 10) +
        text(120, 134, blur > 0.5 ? 'Partial light at each edge' : 'Sharp edge', W, 10)
      )
    },
    'Separation',
  ),
  144: pic(
    'Empty space',
    'Distance-guided steps',
    'Each turquoise arrow advances by the clearance to the nearest surface. Increase the gap and count how few steps it takes to reach the lamp.',
    (b, p) => {
      const gap = 6 + 23 * p
      let out = rect(133, 13, 86, 63 - gap, V, 0) + line(74, 76, 215, 76, O)
      if (b) {
        let x = 74,
          steps = 0
        while (x < 215) {
          const r = Math.hypot(Math.max(0, 133 - x), gap)
          const next = Math.min(215, x + r)
          out += dot(x, 76, r, C, 1) + arrow(x, 76, next, 76, C, 1.8) + dot(x, 76, 2, W)
          x = next
          steps++
        }
        out += text(181, 125, steps + ' steps')
      }
      return group(0, -5, out + dot(74, 76, 3, W) + lamp(215, 76, 5))
    },
    'Ray clearance',
  ),
  145: pic(
    'Limb proxies',
    'Diffuse grounding',
    'Widen the stance. As the leg proxies separate, the two soft grounding shadows overlap less. The torso stays centered.',
    (b, p) => {
      const spread = 8 + 26 * p,
        hip = 107 - Math.sqrt(41 ** 2 - (spread - 6) ** 2)
      return (
        base +
        (b ? patch(6, 22, 120 - spread) + patch(6, 22, 120 + spread) : '') +
        group(
          120,
          hip,
          dot(0, -48, 11, C) +
            line(0, -30, 0, -4, V, b ? 19 : 14) +
            loop(2, (i) => {
              const s = i ? 1 : -1
              return line(11 * s, -27, 24 * s, -3, V, 10) + line(6 * s, 0, spread * s, 107 - hip, V, 11)
            }),
        )
      )
    },
    'Stance width',
  ),
  146: pic(
    'One blocked ray',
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
