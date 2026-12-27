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
const wallScene = () => floor + rect(187, 16, 13, 100, V)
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
const portal = (light: number) =>
  rect(22, 16, 196, 108, D) +
  rect(80, 29, 80, 89, B) +
  rect(80, 29, 80 * light, 89, O) +
  alpha(light, soft(8, oval(125, 115, 82, 9, O)))
const paths = (n: number) =>
  loop(n, (i) =>
    path(
      'M23 56L' + (97 + noise(i) * 74) + ' 115L187 ' + (28 + noise(i + 9) * 64) + 'L61 23',
      i % 2 ? O : C,
      1.35,
    ),
  )
const probe = (x: number, y: number, c = C) => dot(x, y, 8, c, 1) + dot(x, y, 3, c)
const inner = rect(15, 13, 210, 115, '#292744', 5)
const sun = lamp(120, 20, 7)
const enclosure = rect(35, 21, 14, 92, S) + rect(35, 20, 109, 14, S) + floor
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
    'Door closed',
    'Indirect spill',
    'Open the door to extend the warm spill into the shaded room. Indirect lighting changes even on the side wall.',
    (b, p) => portal(b ? p : 0) + (b ? alpha(p, soft(8, rect(27, 52, 41, 56, '#b67753'))) : ''),
    'Door opening',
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
    'Coarse shadow',
    'Short contact trace',
    'A small dark patch closes the bright gap between each boot and the ground.',
    (b) => base + patch(4, 38, 172) + (b ? patch(1.5, 23, 106) : '') + actor(104, 112, 1.55),
  ),
  114: pic(
    'Point source',
    'Extended source',
    'The outer rays bound a partial shadow. Widening the source softens the transition.',
    (b, p) => cast(b ? 3 + p * 47 : 1),
    'Emitter size',
  ),
  115: pic(
    'Direct sun only',
    'Sky fill',
    'The roof blocks the sun. Open directions on the right still contribute cool sky light.',
    (b, p) =>
      enclosure +
      lamp(83, 13, 5) +
      sphere(93, 92, 23, D, 0.05) +
      (b
        ? alpha(
            p,
            sphere(93, 92, 23, '#49689e', 0.05) +
              loop(5, (i) => arrow(173 + 10 * i, 19, 108 + i * 9, 85, C)) +
              soft(6, oval(136, 107, 51, 7, C)),
          )
        : ''),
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
    'Facing the lamp',
    'Surface turned away',
    'With the same light, the projected area shrinks as the surface turns away.',
    (b, p) =>
      lamp(120, 16) +
      loop(6, (i) => line(70 + 20 * i, 31, 70 + 20 * i, 67, '#ffb84966', 1.5)) +
      group(
        120,
        77,
        rect(-53, 0, 106, 9, color(b ? cos(p * 1.48) : 1)) + arrow(0, 0, 0, -42, C),
        1,
        b ? 85 * p : 0,
      ),
    'Surface angle',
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
    'Probe samples',
    'Interpolated lighting',
    'The moving object receives a mixture of the warm interior and cool exterior probes.',
    (b, p) =>
      inner +
      loop(4, (i) => probe(42 + i * 52, 37, i < 2 ? O : C)) +
      (b ? sphere(42 + 156 * p, 84, 28, 'rgb(' + (255 - p * 170) + ',181,' + (68 + 170 * p) + ')') : ''),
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
    'Uniform projection',
    'Animated modulation',
    'A moving pattern breaks up the same pool of light without adding physical blockers.',
    (b, p) =>
      lamp(120, 23) +
      solid('M120 28L37 108H203Z', '#ffa74623') +
      oval(120, 108, 84, 15, O) +
      (b ? loop(8, (i) => oval(50 + ((18 * i + 73 * p) % 145), 108 + sin(i) * 5, 10, 5, '#655045')) : ''),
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
    'Visible bounce source',
    'Screen-only estimate',
    'Move the right edge of the camera crop past the violet wall. The scene stays fixed but the screen-only estimate loses its bounce source.',
    (b, p) => {
      const edge = b ? 219 - 62 * p : 219
      return (
        wallScene() +
        path('M26 17H' + edge + 'V125H26Z', C, 1.5) +
        alpha((edge - 187) / 13, arrow(187, 64, 116, 111, V) + soft(6, oval(118, 109, 55, 7, V)))
      )
    },
    'Crop from right',
  ),
  131: pic(
    'One indirect sample',
    'Multiple diffuse samples',
    'Rays starting on the floor gather radiance from different points along the wall.',
    (b, p) =>
      wallScene() +
      lamp(46, 27) +
      loop(b ? 2 + 12 * p : 1, (i) => {
        const y = 26 + noise(i) * 77
        return line(46, 27, 187, y, O, 1) + line(187, y, 91, 115, V, 1.4)
      }),
    'Samples',
  ),
  132: pic(
    'Camera path',
    'More paths to average',
    'Paths start at the viewer, bounce between surfaces and reach the light along different routes.',
    (b, p) => wallScene() + poly(24, 56, 11, 3, C, 90) + lamp(61, 23) + paths(b ? 2 + 12 * p : 1),
    'Paths',
  ),
  133: pic(
    'Camera depth',
    'Local depth comparisons',
    'Only depths visible to the camera participate. The highlighted samples lie behind the depth step.',
    (b, p) =>
      path('M20 97H135V38H219', S, 5) +
      loop(11, (i) => {
        const x = 107 + (i - 5) * (4 + 12 * p)
        return b ? dot(x, 81 - 15 * cos(i), 3, x > 135 ? O : C) : line(x, 20, x, x > 135 ? 35 : 94, C, 1)
      }) +
      dot(107, 97, 5, W),
    'Screen radius',
  ),
  134: pic(
    'Sampled profile',
    'Highest horizon',
    'The steepest visible slope limits the open angle. The nearer ridge can hide a taller distant one.',
    (b, p) => {
      const h = 87 - p * 67
      return (
        path('M17 112H70L101 ' + h + ' 131 89 190 26 220 21', S, 4) +
        dot(40, 112, 4, W) +
        (b
          ? line(40, 112, Math.min(190, 40 + 86 / Math.max(0.574, (112 - h) / 61)), 26, O, 3)
          : loop(2, (i) => line(40, 112, i ? 190 : 101, i ? 26 : h, V, 1)))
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
    'Binary comparisons',
    'Average of test results',
    'The white samples pass the depth test. Averaging the neighborhood produces a fractional shadow.',
    (b, p) => {
      const n = Math.round(16 * p)
      return b
        ? rect(72, 20, 96, 96, color(n / 16)) + text(120, 132, n + ' / 16 lit')
        : grid(4, 4, (x, y, i) => rect(72 + x * 24, 20 + y * 24, 22, 22, i < n ? W : D))
    },
    'Lit fraction',
  ),
  143: pic(
    'At contact',
    'Raised blocker',
    'The same source produces a broader penumbra as the object lifts away from the ground.',
    (b, p) => base + patch(b ? 1 + 10 * p : 1, 52, 139) + box(111, 88 - (b ? 55 * p : 0), 1.1),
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
    'One visibility ray',
    'Sampled light area',
    'The blocker stops orange rays. Turquoise rays reach the source. The fraction that arrive estimates visibility.',
    (b, p) =>
      floor +
      source(146) +
      rect(105, 60, 30, 8, V) +
      loop(b ? Math.round(p * 20) + 2 : 1, (i) => {
        const x = b ? 50 + (140 * i) / (Math.round(p * 20) + 1) : 120,
          hit = Math.abs(x - 120) <= 30
        return line(120, 114, hit ? 120 + (x - 120) * 0.5 : x, hit ? 68 : 22, hit ? O : C, 1.6)
      }),
    'Ray count',
  ),
}
