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
const blades = (p: number) => 3 + Math.round(6 * p)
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
    '18 bricks',
    'One parent, two clusters',
    'Pull the two branches apart. Each set of nine bricks still moves as one piece after the gold parent connection breaks.',
    (b, p) => {
      const shift = b ? 13 * p : 0
      return (
        grid(6, 3, (i, j) =>
          rect(25 + i * 32 + (i < 3 ? -shift : shift), 71 + j * 18, 30, 16, b ? (i < 3 ? V : C) : S),
        ) +
        (b
          ? loop(2, (i) => {
              const x = i ? 167 + shift : 70 - shift
              return (
                (p === 0 ? line(120, 16, x, 43, W, 1.6) : '') +
                line(x, 43, x, 64, W, 1.6) +
                dot(x, 43, 6, i ? C : V)
              )
            }) + (p === 0 ? dot(120, 16, 6, O) : text(120, 19, 'Parent released', O))
          : '')
      )
    },
    'Cluster separation',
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
    'Large fragments',
    'Same chunks plus fine debris',
    'Follow the same five purple chunks in both views. Adding small gold chips makes the burst spread farther from the impact without changing the large pieces.',
    (b, p) =>
      floor +
      loop(b ? 49 : 5, (i) => {
        const t = p
        return poly(
          118 + t * (noise(i) - 0.5) * (i < 5 ? 116 : 202),
          (i < 5 ? 107 : 112) - t * (1 - t) * 346 * noise(i + 9),
          i < 5 ? 9 : 2 + noise(i) * 2,
          5,
          i < 5 ? V : O,
          247 * t * i,
        )
      }),
    'Flight time',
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
    'Blast point',
    'Persistent ground mark',
    'Move the impact along the paving. A decal leaves a dark scar in the same spot after the flash fades. The straight ground profile stays level.',
    (b, p) =>
      oval(120, 72, 103, 43, S) +
      group(
        (p - 0.5) * 95,
        0,
        b
          ? oval(120, 71, 41, 20, D) +
              group(
                120,
                71,
                '<g transform="scale(1 .52)">' +
                  loop(16, (i) => group(0, 0, line(6, 0, 28 + noise(i) * 20, 0, B, 2), 1, i * 22.5)) +
                  '</g>',
              )
          : glow(120, 70, 43, O),
      ) +
      floor,
    'Impact position',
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
    'Solid screen',
    'Dithered coverage',
    'Raise the discard threshold to cut more holes in the purple screen. The figure shows through the holes. Every surviving square remains fully opaque.',
    (b, p) =>
      actor(120, 122, 1.7, O) +
      '<g shape-rendering="crispEdges">' +
      grid(24, 16, (x, y, i) => (b && noise(i) < p ? '' : rect(36 + x * 7, 14 + y * 7, 7, 7, V, 0))) +
      '</g>',
    'Discard fraction',
  ),
  202: pic(
    'Main depth at the ring',
    'Selected object depth',
    'Raise the white wall past the pink ring. The main buffer stores the nearer wall. Only the figure writes to the custom pass, so a shader can compare the two distances there to detect a hidden player.',
    (b, p) => {
      const h = Math.round(101 * p)
      const blocked = !b && 117 - h <= 67
      return (
        actor(120, 116, 1.5, S) +
        (b ? '' : rect(36, 117 - h, 162, h, W, 0)) +
        dot(120, 67, 9, B, 3) +
        dot(120, 67, 9, P, 1.6) +
        dot(120, 67, 1.6, B) +
        text(120, 132, blocked ? 'Wall · 3 m' : 'Player · 6 m', W, 12)
      )
    },
    'Wall height',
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
  205: pic(
    'Clear valley',
    'With aerial perspective',
    'Follow the tower on the far ridge as the air thickens. Its edges stay sharp but lose contrast much faster than the trees in front.',
    (b, p) => {
      const skyColor = '#b3d6fd',
        haze = b ? p : 0
      return (
        rect(0, 0, 240, 140, skyColor) +
        dot(55, 30, 16, '#fff6d8') +
        alpha(
          1 - haze,
          solid('M0 83L72 30 104 57 161 40 185 40 240 72V140H0Z', '#475775') +
            path('M165 42V23H181V42M165 23V19M173 23V19M181 23V19', '#475775', 4, '#475775'),
        ) +
        alpha(
          1 - haze * 0.6,
          hill(82, '#284b64', 2) + loop(4, (i) => tree(62 + i * 13, 91, 0.65, '#284b64')),
        ) +
        alpha(
          1 - haze * 0.09,
          hill(125, '#10293b', 1) +
            tree(26, 133, 1.9, '#12273e') +
            tree(199, 131, 1.45, '#12273e') +
            tree(219, 133, 1.05, '#12273e'),
        )
      )
    },
    'Haze',
  ),
  206: pic(
    'No fog',
    'Low fog bank',
    'Lift the fog bank from the valley floor. Trunks disappear into the mist before crowns at the same distance. Here a soft band approximates the height profile.',
    (b, p) => ruins() + (b ? alpha(0.59, soft(12, rect(-30, 150 - 110 * p, 300, 146, C))) : ''),
    'Fog height',
  ),
  207: pic(
    'Empty clearing',
    'Local mist',
    'Expand the mist from the crate toward the trunks. The treetops stay clear because this volume has a limited height as well as a radius.',
    (b, p) => ruins() + (b ? alpha(0.67, soft(11, oval(120, 89, p * 88, 34, W))) : ''),
    'Volume radius',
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
    'Bright openings',
    'Screen-space shafts',
    'Trace each gold streak back through a slit to the sun. A radial image filter spreads visible brightness along these lines. A blocked region between slits stays dark.',
    (b, p) =>
      lamp(120, 14) +
      (b
        ? alpha(
            p,
            loop(5, (i) => {
              const x = 120 + (i - 2) * 47
              return solid('M120 14L' + (x - 10) + ' 136h20Z', '#ffdb81aa')
            }),
          )
        : '') +
      rect(0, 50, 240, 9, S, 0) +
      loop(5, (i) => rect(120 + (i - 2) * 16 - 4, 50, 8, 9, O, 0)) +
      text(38, 33, 'Screen', W, 10),
    'Shaft intensity',
  ),
  210: pic(
    'Sunlit hillside',
    'Projected shadow',
    'Move the cloud across the hill. It blocks direct sunlight, so the soft shadow travels with it. The gold guide follows the sunlight direction to the shadow center.',
    (b, p) =>
      hill(93, G) +
      tree(54, 121, 1.08) +
      clouds(43 + 113 * p, 42, 1) +
      (b
        ? line(47 + 113 * p, 54, 69 + 113 * p, 121, O, 1.8) +
          alpha(0.52, soft(4, oval(69 + 113 * p, 121, 43, 7, D)))
        : ''),
    'Cloud position',
  ),
  211: pic(
    'Still air',
    'Pollen volume',
    'Add pollen and compare the specks against the still trees. Different apparent sizes suggest depth without covering the view in uniform haze.',
    (b, p) =>
      ruins() +
      (b
        ? loop(Math.floor(85 * p), (i) =>
            dot(10 + noise(i) * 220, 12 + noise(i + 68) * 112, 0.5 + noise(i + 9) * 1.6, O),
          )
        : ''),
    'Particle count',
    (p) => String(Math.floor(85 * p)),
  ),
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
    'Uniform fog',
    'Density with altitude',
    'Read the horizontal bars from the ground up. Each equal climb multiplies density by the same fraction. The tower emerges at the top even while the base stays buried.',
    (b, p) => {
      const density = (i: number) => (b ? Math.exp(-i * 0.26 * p) : 1)
      return (
        hill(104, D) +
        rect(47, 30, 34, 85, S) +
        solid('M38 31L64 10 90 31Z', V) +
        loop(4, (i) => rect(60, 40 + 18 * i, 8, 11, O)) +
        loop(
          11,
          (i) =>
            alpha(0.82 * density(i), rect(0, 105 - i * 10, 118, 10.3, C, 0)) +
            rect(132, 106 - i * 10, 91 * density(i), 6, C, 1),
        ) +
        text(63, 131, 'Fog layer', W, 10) +
        text(177, 131, 'Density →', C, 10)
      )
    },
    'Falloff',
    (p) => Math.round(100 * Math.exp(-10 * 0.26 * p)) + '% at the top',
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
  216: pic(
    'Short air path',
    'Light left in the beam',
    'Blue scatters out of the direct beam more readily than red. Lengthen the path and compare the surviving channels. The numbers are illustrative, not measured spectra.',
    (b, p) => {
      const t = b ? p : 0,
        end = 98 + t * 107
      const values = [0.12, 0.4, 2.4].map((k) => Math.exp(-k * t))
      return (
        lamp(23, 47) +
        loop(3, (i) => alpha(values[i], line(38, 40 + 7 * i, end, 40 + 7 * i, [P, G, '#649fff'][i], 4))) +
        loop(Math.round(t * 5), (i) => arrow(55 + i * 26, 54, 67 + i * 26, i % 2 ? 18 : 78, '#649fff')) +
        dot(end + 8, 47, 14, 'rgb(' + values.map((v) => Math.round(255 * v)).join(',') + ')') +
        loop(
          3,
          (i) =>
            text(19, 95 + 16 * i, 'RGB'[i]) +
            rect(35, 87 + 16 * i, 143, 8, D) +
            rect(35, 87 + 16 * i, 143 * values[i], 8, [P, G, '#649fff'][i]) +
            text(204, 95 + 16 * i, Math.round(100 * values[i]) + '%', W, 10),
        )
      )
    },
    'Extra path length',
  ),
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
                (i * 35 - 35) +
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
  220: pic(
    'Circular aperture',
    'Straight aperture blades',
    'Compare the opening with the bright spots. Each out-of-focus lamp takes the outline of that opening. Count its corners as you add blades. The blur approaches a disk.',
    (b, p) => {
      const sides = b ? blades(p) : 48
      return (
        dot(49, 60, 37, S) +
        dot(49, 60, 34, D) +
        poly(49, 60, 26, sides, W) +
        text(49, 119, 'Aperture', W, 11) +
        arrow(93, 60, 113, 60, C) +
        alpha(0.75, poly(146, 41, 20, sides, C) + poly(193, 66, 29, sides, O) + poly(141, 84, 15, sides, V)) +
        text(175, 119, 'Blurred lamps', W, 11)
      )
    },
    'Blade count',
    (p) => String(blades(p)),
  ),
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
    'Fixed crosshair',
    'Damped impulse',
    'Scrub through one second after impact. The crosshair stays fixed as the target swings past it. The graph below tracks horizontal displacement, including the returns through zero.',
    (b, p) => {
      const delta = (t: number) => (b ? Math.cos(22 * t) * (1 - t) ** 2 : 0)
      return (
        rect(4, 4, 232, 82, B) +
        group(
          40 * delta(p),
          0,
          loop(5, (i) => rect(46 + 36 * i, 17, 3, 56, D)) +
            dot(120, 45, 24, O, 3) +
            dot(120, 45, 14, O, 2) +
            dot(120, 45, 5, O),
        ) +
        path('M107 45H133M120 32V58', W, 2) +
        line(14, 112, 226, 112, S, 1) +
        plot(107, (i) => [14 + 2 * i, 112 - 20 * delta(i / 106)], C, 2) +
        line(14 + 212 * p, 89, 14 + 212 * p, 135, O, 1) +
        dot(14 + 212 * p, 112 - 20 * delta(p), 4, W)
      )
    },
    'Time after hit',
    (p) => p.toFixed(2) + ' s',
  ),
  224: pic(
    'Snap to target',
    'Gradual follow',
    'The amber target jumps to its new position. The cyan view center closes a fraction of the remaining gap each moment. Compare how far it travels in the first and last quarter.',
    (b, p) => {
      const center = (t: number) => (b ? 189 - 145 * Math.exp(-3.2 * t) : 189)
      const x = center(p)
      return (
        line(44, 55, 189, 55, D, 2) +
        rect(x - 34, 20, 68, 70, '#56ded822') +
        dot(x, 55, 25, C, 2) +
        path('M' + (x - 10) + ' 55h20m-10 -10v20', C) +
        dot(189, 55, 8, O) +
        (b && 189 - x > 13 ? arrow(x + 4, 55, 180, 55, W) : '') +
        loop(5, (i) => line(44 + 36.25 * i, 99, 44 + 36.25 * i, 113, S, 1)) +
        line(44, 106, 189, 106, S, 1) +
        loop(5, (i) => dot(center(i / 4), 106, 4, C)) +
        text(120, 130, 'Center every 0.25 s', W, 10)
      )
    },
    'Elapsed time',
    (p) => p.toFixed(2) + ' s',
  ),
  225: pic(
    'Fixed 50° horizontal view',
    'Adjustable horizontal view',
    'Keep the camera in place. As the angle widens, more trees fit along the edges and the middle character shrinks. The frame stays the same size.',
    (b, p) => {
      const angle = b ? 50 + 50 * p : 50
      const scale = (1.5 * Math.tan((25 * pi) / 180)) / Math.tan((angle * pi) / 360)
      const row = loop(15, (i) => tree(-104 + i * 32, 110, 0.8, i % 2 ? S : V))
      return group(120, 70, group(-120, -70, row + actor(120, 111, 1.33, O)), scale)
    },
    'Field of view',
    (p) => Math.round(50 + 50 * p) + '°',
  ),
  226: pic(
    'Bright source',
    'Lens ghosts',
    'Move the source across the sky. Internal reflections can produce faint ghost images along the guide through the center of the frame. Watch the far ghost move in the opposite direction.',
    (b, p) => {
      const x = 38 + 143 * p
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
    'Encoded values',
    'Common scene value',
    'Set a midtone. The same patch has different log and linear readings. Input transforms bring them to one working value. This toy curve illustrates only the input stage of ACES.',
    (b, p) => {
      const log = Math.log10(1 + 9 * p)
      const linear = b ? (10 ** log - 1) / 9 : log
      return loop(2, (i) => {
        const v = i ? p : linear
        const y = 18 + 57 * i
        return (
          text(28, y + 20, i ? 'Linear' : 'Log', W, 13) +
          (b ? arrow(55, y + 15, 78, y + 15, O) : '') +
          rect(82, y, 140, 31, D) +
          rect(82, y, 140 * v, 31, i ? C : V) +
          text(152, y + 47, v.toFixed(2))
        )
      })
    },
    'Patch brightness',
  ),
  238: pic(
    'Linear clipping',
    'Filmic roll-off',
    'Follow increasing brightness from left to right. The straight response hits a flat ceiling. A filmic response bends gradually near black and white. This example uses a normalized sigmoid.',
    (b, p) => {
      const sigmoid = (x: number) => 1 / (1 + Math.exp(-(5 + 7 * p) * (x - 0.45)))
      const y = (x: number) =>
        112 - 91 * (b ? (sigmoid(x) - sigmoid(0)) / (sigmoid(1) - sigmoid(0)) : Math.min(1, 1.6 * x))
      return (
        path('M22 18V112H222', S, 1) +
        line(22, 21, 222, 21, S, 1) +
        text(48, 15, 'White', W, 10) +
        plot(101, (i) => [22 + i * 2, y(i / 100)], O, 3) +
        text(120, 130, 'Scene brightness →', W, 10) +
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
    'Just entered',
    'Adapted to darkness',
    'Step into a dark room. The camera gradually increases gain across the whole image. Watch the crate emerge and the bright tree wash out against the window.',
    (b, p) => {
      const gain = b ? 1 + 2.2 * (1 - Math.exp(-4 * p)) : 1
      return windowScene(gain, gain)
    },
    'Adaptation time',
    (p) => p.toFixed(2) + ' s',
  ),
  240: pic(
    'Global exposure',
    'Local exposure',
    'Raise the gain only inside the room. The box emerges while the tree keeps its original contrast. Here a fixed region stands in for a local brightness estimate.',
    (b, p) => windowScene(b ? 1 + 2 * p : 1, 1),
    'Interior gain',
    (p) => (1 + 2 * p).toFixed(2) + '×',
  ),
  242: pic(
    'Emissive rune',
    'Soft bloom',
    'Increase the blur radius. The bright rune feeds a soft glow into nearby dark pixels while its thin, sharp center stroke stays in place.',
    (b, p) => {
      const rune = (w: number) => path('M120 21L154 68 120 117 86 68Z M120 36V95', C, w)
      return (
        (b && p ? alpha(Math.min(1, 5 * p), soft(3 + 12 * p, rune(11)) + soft(4, rune(5))) : '') + rune(5)
      )
    },
    'Spread',
  ),
  243: pic(
    'Point light',
    'Star glare',
    'Increase glare. Light from a single source spreads along six streaks. Their directions stay fixed as they extend beyond the circular glow.',
    (b, p) =>
      glow(120, 70, 38) +
      (b
        ? loop(6, (i) =>
            group(120, 70, solid('M0 -1.6L' + 51 * p * (i % 3 === 0 ? 2 : 1) + ' 0L0 1.6Z', O), 1, i * 60),
          )
        : ''),
    'Streak length',
  ),
  245: pic(
    'Outside the display gamut',
    'Mapped toward white',
    'The triangle marks colors the display can reproduce. Pull the dots toward white until all their centers fit. This sketch uses uniform compression and omits luminance.',
    (b, p) => {
      const k = 1 - (b ? p * 0.68 : 0)
      let inside = 0
      const samples = loop(7, (i) => {
        const x = 112 + 95 * k * cos(i * 0.9),
          y = 68 + 49 * k * sin(i * 0.9)
        const height = (y - 8) / 95
        const fits = height <= 1 && x >= 112 - 82 * height && x <= 112 + 82 * height
        if (fits) inside++
        return dot(x, y, 5.5, hue(i * 51)) + (fits ? '' : dot(x, y, 7.5, W, 1.3))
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
