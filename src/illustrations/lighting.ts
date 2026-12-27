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
const bounce = (b: boolean) =>
  wallScene() +
  lamp(49, 25) +
  arrow(49, 25, b ? 187 : 88, b ? 48 : 114, O) +
  (b ? arrow(187, 48, 88, 114, V) : '') +
  oval(88, 115, 29, 4, b ? V : O)
const occluder = rect(141, 16, 47, 100, S, 3)
function fan(n: number, r: number, hide = false) {
  return loop(n, (i) => {
    const a = ((i + 0.5) * pi) / n,
      hit = cos(a) * r > 29,
      l = hit ? 29 / cos(a) : r,
      x = 112 + cos(a) * l,
      y = 115 - sin(a) * l
    return hit && hide ? '' : line(112, 115, x, y, hit ? O : V, 1.4) + dot(x, y, 2, hit ? O : C)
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
    'Open surface',
    'Next to a wall',
    'Purple rays escape. Amber rays hit the column within the sampled radius. This is a slice of the hemisphere.',
    (b) =>
      floor +
      (b
        ? occluder + fan(15, 89)
        : loop(15, (i) =>
            line(
              112,
              115,
              112 + 89 * cos(((i + 0.5) * pi) / 15),
              115 - 89 * sin(((i + 0.5) * pi) / 15),
              V,
              1.5,
            ),
          )) +
      dot(112, 115, 4, W),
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
    'The second path reaches the floor by way of the violet wall. The bounce carries the wall color.',
    bounce,
  ),
  119: pic(
    'First hit',
    'Light exchange',
    'Light reflected by the left wall reaches the ceiling. From there it can illuminate the far side of the partition.',
    (b) =>
      floor +
      rect(24, 18, 12, 98, W) +
      rect(24, 12, 193, 9, S) +
      rect(112, 52, 12, 64, V) +
      lamp(86, 90) +
      (b
        ? arrow(36, 66, 167, 21, O) +
          arrow(167, 21, 124, 92, O) +
          alpha(0.55, soft(7, rect(146, 14, 43, 10, O) + rect(121, 71, 8, 41, O)))
        : '') +
      arrow(86, 90, 36, 66, O),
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
    'Each wall owns its own texels. The gap prevents the dark corner leaking into the lit face.',
    (b) =>
      grid(12, 6, (x, y) =>
        x === 6
          ? ''
          : rect(
              17 + x * 17,
              20 + y * 17,
              16,
              16,
              b ? color(x < 6 ? 0.23 + x * 0.06 : 0.82 - y / 16) : x < 6 ? V : C,
              1,
            ),
      ),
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
    'A denser volume of samples follows the steps where lighting changes rapidly.',
    (b) =>
      loop(5, (i) => rect(61 + 27 * i, 101 - i * 15, 27, 19 + i * 15, S)) +
      grid(10, 6, (x, y) => dot(22 + x * 21, 18 + y * 19, 2, C)) +
      (b ? grid(18, 3, (x, y) => dot(57 + x * 8, 83 - x * 4 + y * 7, 1.45, O)) : ''),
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
    'White paper and a lamp both display white after clipping. Only the HDR data preserves which one can light the room.',
    (b) =>
      rect(39, 48, 47, 43, W) +
      lamp(168, 68, b ? 20 : 11) +
      text(63, 117, '1.0') +
      text(168, 117, b ? '16.0' : '1.0', O),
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
    'The lobes encode intensity by direction, so the two lamps cast different pools from the same height.',
    (b) =>
      lamp(120, 30) +
      loop(39, (i) => {
        const a = (i - 19) * 0.076,
          r = b ? 28 + 77 * Math.pow(cos(a * 3), 8) * cos(a) : 77
        return line(120, 30, 120 + r * sin(a), 30 + r * cos(a), O, 1.7)
      }),
  ),
  129: pic(
    'Light affects both',
    'Only the linked actor',
    'The same lamp stays in place. The second actor no longer receives its contribution.',
    (b) =>
      sun +
      loop(
        2,
        (i) =>
          actor(68 + i * 102, 118, 1.15, b && i ? S : O) +
          (b && i ? '' : arrow(120, 27, 68 + i * 102, 46, O)),
      ),
  ),
  130: pic(
    'Visible bounce source',
    'Outside screen bounds',
    'The wall still exists beyond the camera rectangle. A screen-only bounce loses its color.',
    (b) =>
      wallScene() +
      path(b ? 'M26 17H168V125H26Z' : 'M26 17H219V125H26Z', C, 1) +
      (b ? '' : arrow(184, 64, 116, 111, V) + soft(6, oval(118, 109, 55, 7, V))),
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
    'The visible slice contributes most near the surface normal. Orange segments terminate at the blocker.',
    (b) =>
      floor +
      occluder +
      (b
        ? loop(23, (i) => {
            const a = ((i + 1) * pi) / 24,
              r = 78 * sin(a),
              hit = cos(a) * 81 > 29,
              l = hit ? 29 / cos(a) : r
            return line(112, 115, 112 + cos(a) * l, 115 - sin(a) * l, hit ? O : C, 2)
          })
        : fan(19, 81)),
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
    'Circles touch the nearest surface. Beneath the overhang the roof limits clearance and blocks the upward rays.',
    (b) =>
      enclosure +
      loop(5, (i) => {
        const x = 64 + 31 * i,
          roof = Math.hypot(Math.max(0, x - 144), 57 - 34)
        return b
          ? arrow(x, 113, x, x < 144 ? 35 : 14, x < 144 ? O : C)
          : dot(x, 57, Math.min(roof, x - 49, 116 - 57), C, 1) + dot(x, 57, 2, W)
      }),
  ),
  138: pic(
    'Geometric normal',
    'Bent normal',
    'Average the open directions. The resulting direction tilts away from the obstruction.',
    (b) => floor + occluder + fan(16, 75, true) + arrow(112, 115, b ? 69 : 112, 33, O, 4),
  ),
  139: pic(
    'Engraved surface',
    'Cavity mask',
    'The mask singles out recessed grooves so dust can settle into the carving.',
    (b) =>
      rect(22, 18, 196, 104, b ? B : S, 7) +
      loop(3, (i) =>
        group(
          60 + i * 60,
          70,
          path('M-16 -23L16 0 -16 23', b ? W : D, 7) + (b ? '' : path('M-15 -19L11 0 -16 20', V, 2)),
        ),
      ),
  ),
  140: pic(
    'Nearest light depth',
    'Shadow test',
    'The upper receiver passes. The lower point falls behind an earlier depth sample from the lamp.',
    (b) =>
      lamp(31, 67) +
      rect(110, 65, 11, 51, S) +
      line(199, 14, 199, 124, S, 5) +
      arrow(37, 67, 196, 29, C) +
      arrow(37, 67, 110, 85, O) +
      (b ? line(121, 89, 199, 110, D, 3) + dot(199, 110, 6, P) + dot(199, 29, 6, C) : ''),
  ),
  141: pic(
    'One shadow map',
    'Three cascades',
    'Near the camera each shadow texel covers less world space. Farther cascades trade resolution for reach.',
    (b) =>
      poly(19, 70, 10, 3, W, 90) +
      path('M32 68L222 12V128L32 72Z', S, 1) +
      loop(18, (i) => {
        const band = Math.floor(i / 6),
          w = b ? [5, 10, 100 / 6][band] : 190 / 18,
          x = b ? [32, 62, 122][band] + w * (i % 6) : 32 + w * i,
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
    'Each turquoise arrow advances by the clearance to the nearest surface. The steps shrink as the ray approaches the corner.',
    (b) => {
      let x = 74
      return (
        rect(133, 13, 80, 49, V) +
        line(12, 76, 227, 76, O) +
        (b
          ? loop(6, () => {
              const r = Math.hypot(Math.max(0, 133 - x), 14),
                start = x
              x += r
              return dot(start, 76, r, C, 1) + arrow(start, 76, x, 76, C, 2) + dot(start, 76, 2, W)
            })
          : '')
      )
    },
  ),
  145: pic(
    'Limb proxies',
    'Diffuse grounding',
    'Rounded volumes approximate the limbs. Their projected shadows soften under the feet.',
    (b) =>
      base +
      (b
        ? patch(5, 49) + actor(120, 111, 1.53)
        : path('M120 44V77M111 51L96 78M129 51L144 78M114 81L104 108M126 81L136 108', V, 12) +
          dot(120, 28, 12, C)),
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
