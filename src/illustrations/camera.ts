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
const sky = (b: boolean) =>
  rect(0, 0, 240, 140, b ? '#754d80' : '#4878ae', 0) + lamp(169, b ? 84 : 34, 16, O) + hill(100, D)
const marks = (offset = 0) => loop(7, (i) => tree(26 + i * 32 - offset, 110, 0.8, i % 2 ? S : V))
const windowScene = (gain: number, light: number) =>
  rect(12, 13, 216, 114, color(0.14 * gain)) +
  rect(83, 22, 74, 74, color(light)) +
  tree(116, 91, 1.4, color(light * 0.56)) +
  box(47, 97, 0.88, color(0.27 * gain))
const crack =
  path('M74 22L124 55 162 16M124 55L97 82 114 119M97 82L58 75M124 55L183 80', B, 3) +
  path('M103 41L139 40 146 64 113 66Z', B, 2)
const blades = (p: number) => 3 + Math.round(6 * p)
export const camera: Plates = {
  190: pic(
    'Intact stone',
    'Prepared fracture lines',
    'The fracture network is authored before impact. Follow the seams that meet at the marked impact point.',
    (b) => rect(58, 18, 125, 102, S, 4) + (b ? crack + dot(124, 55, 7, O, 2) : ''),
  ),
  191: pic(
    'Individual pieces',
    'Cluster hierarchy',
    'Bricks become two groups under one parent. Breaking the parent can release entire blocks.',
    (b) =>
      grid(6, 3, (i, j) => rect(25 + i * 32, 71 + j * 18, 30, 16, b ? (i < 3 ? V : C) : S)) +
      (b
        ? path('M120 16V35H70V63M120 35H167V63', W, 1.5) +
          dot(120, 16, 6, O) +
          dot(70, 43, 6, V) +
          dot(167, 43, 6, C)
        : ''),
  ),
  192: pic(
    'Before impact',
    'Rigid rotation',
    'An off-center hit moves the box and changes its orientation while preserving its shape.',
    (b, p) =>
      floor +
      group(
        95 + (b ? 72 * p : 0),
        84 - (b ? 34 * sin(p * pi) : 0),
        rect(-32, -32, 64, 64, V) + dot(16, -15, 6, B),
        1,
        b ? 90 * p : 0,
      ) +
      arrow(18, 65, 58, 65, O, 4),
    'Time after impact',
  ),
  193: pic(
    'Large fragments',
    'Fine debris',
    'Large chunks follow short arcs. A wider fan of small fragments extends the impact visually.',
    (b, p) =>
      floor +
      loop(b ? 49 : 5, (i) => {
        const t = p
        return poly(
          118 + t * (noise(i) - 0.5) * (i < 5 ? 116 : 202),
          107 - t * (1 - t) * 346 * noise(i + 9),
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
    'Broken replacement',
    'Both models share the highlighted hinge. The broken mesh changes the opening and collision shape.',
    (b) =>
      floor +
      rect(65, 18, 11, 101, S) +
      (b
        ? solid('M76 22H165V41L127 57 142 83 92 64 115 115H76Z', V)
        : rect(76, 22, 89, 93, V) + dot(154, 75, 5, O)) +
      dot(72, 113, 5, C),
  ),
  195: pic(
    'Original bounds',
    'Vertex shader offset',
    'The line of rendered vertices rises above the original bounds. Physics can stay on the flat surface.',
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
    'The dark radial stain remains after the blast fades, but the ground profile below stays flat.',
    (b) =>
      oval(120, 72, 103, 43, S) +
      (b
        ? oval(120, 71, 41, 20, D) +
          loop(16, (i) => group(120, 71, line(6, 0, 28 + noise(i) * 20, 0, B, 2), 1, i * 22.5))
        : glow(120, 70, 43, O)) +
      floor,
  ),
  198: pic(
    'Unobstructed ray',
    'First hit blocks sight',
    'The wall intercepts the eye-to-target segment. The far segment is excluded from visibility.',
    (b) =>
      actor(38, 111, 1.23, C) +
      actor(201, 111, 1.23, O) +
      (b
        ? rect(112, 29, 17, 89, S) + line(43, 49, 112, 49, C) + dot(112, 49, 6, P)
        : arrow(43, 49, 189, 49, C)),
  ),
  199: pic(
    'Solo vision',
    'Union with ally',
    'The second circle reveals additional terrain. The overlap belongs to both observers and is counted once.',
    (b, p) =>
      alpha(0.35, dot(79, 70, 56, C)) +
      dot(79, 70, 7, C) +
      (b ? alpha(0.38, dot(79 + p * 98, 70, 56, V)) + dot(79 + p * 98, 70, 7, V) : ''),
    'Ally distance',
  ),
  200: pic(
    'Wall in the way',
    'Faded obstruction',
    'Reducing opacity only on the intervening wall keeps the character readable without altering the background.',
    (b, p) => ruins() + actor(120, 114, 1.55, O) + alpha(b ? 1 - p : 1, wall(71, 15, 99, 107, S)),
    'Fade',
  ),
  201: pic(
    'Solid screen',
    'Dithered coverage',
    'A changing fraction of the foreground fragments is discarded. Every surviving fragment is still opaque.',
    (b, p) =>
      actor(120, 122, 1.7, O) +
      '<g shape-rendering="crispEdges">' +
      grid(24, 16, (x, y, i) => (b && noise(i) < p ? '' : rect(36 + x * 7, 14 + y * 7, 7, 7, V, 0))) +
      '</g>',
    'Discard fraction',
  ),
  202: pic(
    'Scene depth',
    'Custom depth',
    'Raise the wall until it hides the figure in scene depth. Only the figure writes to this custom pass, so its silhouette remains complete.',
    (b, p) => actor(120, 116, 1.5, S) + (b ? '' : rect(36, 117 - p * 101, 162, p * 101, W)),
    'Wall height',
  ),
  203: pic(
    'Stencil ID 1',
    'Pixels that pass',
    'Slide the arch across a stationary landscape. The second scene appears only at pixels carrying stencil value 1.',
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
          : rect(0, 0, 240, 140, D) + solid(opening, V) + text(x, 84, '1', B, 24)) + path(opening, V, 3)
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
          (b && i !== Math.round(2 * p) ? '' : poly(0, 0, 33, 4, O)) +
            poly(0, 0, 28, 4, B) +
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
    'Raising the fog line covers the bases of trees before their crowns.',
    (b, p) => ruins() + (b ? alpha(0.59, soft(12, rect(0, 129 - 91 * p, 240, 119, C))) : ''),
    'Fog height',
  ),
  207: pic(
    'Empty clearing',
    'Local mist',
    'Mist gathers around the crate. As the bank widens it reaches the trees, leaving the sky clear.',
    (b, p) => ruins() + (b ? alpha(0.67, soft(11, oval(120, 89, p * 88, 34, W))) : ''),
    'Volume radius',
  ),
  208: pic(
    'Clear air',
    'Scattering toward the eye',
    'Keep the ground illumination fixed. In hazy air, some light changes direction before reaching the floor. Follow the cyan path from the marked point to the observer.',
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
    'Sky gaps',
    'Radial streaks',
    'Streaks follow lines from the sun through the gaps between branches.',
    (b, p) =>
      lamp(120, 14) +
      (b
        ? alpha(
            p,
            loop(5, (i) => solid('M120 14L' + (i * 55 + 2) + ' 133h16Z', '#ffdb8166')),
          )
        : '') +
      loop(6, (i) => tree(20 + i * 40, 108, 1 + (i % 2) * 0.25, S)),
    'Shaft intensity',
  ),
  210: pic(
    'Sunlit hillside',
    'Projected shadow',
    'Move the cloud and follow its offset shadow on the ground below.',
    (b, p) =>
      hill(93, G) +
      tree(54, 121, 1.08) +
      clouds(43 + 113 * p, 42, 1) +
      (b ? alpha(0.52, soft(4, oval(69 + 113 * p, 121, 43, 7, D))) : ''),
    'Cloud position',
  ),
  211: pic(
    'Still air',
    'Pollen volume',
    'Particles of different apparent sizes make the air between camera and trees visible.',
    (b, p) =>
      ruins() +
      (b
        ? loop(Math.floor(85 * p), (i) =>
            dot(10 + noise(i) * 220, 12 + noise(i + 68) * 112, 0.5 + noise(i + 9) * 1.6, O),
          )
        : ''),
    'Particle count',
  ),
  212: pic(
    'High sun',
    'Near the horizon',
    'As the sun drops, the light travels through more atmosphere. The horizon warms before the zenith.',
    (b, p) =>
      loop(31, (i) =>
        rect(0, i * 4, 240, 4.2, hue(b ? 212 + 184 * Math.min(1, (p * i) / 18) : 212, 36 + i * 1.35), 0),
      ) +
      lamp(163, 22 + (b ? 72 * p : 0), 14, W) +
      hill(109, D),
    'Sunset progress',
  ),
  213: pic(
    'Uniform density',
    'Fog with shadows',
    'A solid blocker removes part of the scattered light inside the fog itself.',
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
    'Cloud outline',
    'Lit density layers',
    'The bright upper layers face the sun. Denser portions shade the cloud below.',
    (b, p) =>
      sky(false) +
      clouds(119, 78, 1.85, b ? S : W) +
      (b
        ? loop(29, (i) => {
            const y = noise(i) * 26
            return dot(65 + noise(90 + i) * 108, 52 + y, 9 + noise(i + 29) * 14, color(0.98 - (y * p) / 52))
          })
        : ''),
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
    'Longer rays indicate a stronger response. The lobe concentrates in the original direction of travel.',
    (b, p) =>
      arrow(15, 70, 98, 70, O) +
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
    'Opening gaps in the cloud deck lets several columns of sunlight cross the valley.',
    (b, p) =>
      lamp(120, 21) +
      (b && p > 0
        ? loop(3, (i) =>
            solid(
              'M' +
                (63 + 53 * i) +
                ' 42l' +
                (i * 35 - 35) +
                ' 98h' +
                32 * p +
                'L' +
                (63 + 53 * i + 9 * p) +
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
    'Round aperture',
    'Polygonal bokeh',
    'Bright points out of focus inherit the shape of the aperture. Count the corners as you change the blade count.',
    (b, p) =>
      loop(12, (i) =>
        alpha(
          0.55,
          poly(
            24 + noise(i) * 192,
            23 + noise(i + 55) * 96,
            8 + 14 * noise(i + 12),
            b ? blades(p) : 36,
            [O, C, V][i % 3],
          ),
        ),
      ),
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
    'Frozen object',
    'Object motion',
    'The trees stay sharp. Only the fast ball accumulates a trail.',
    (b, p) =>
      marks() +
      (b ? loop(18, (i) => alpha(0.13, dot(165 - i * 6 * p, 59, 14, O))) : '') +
      dot(165, 59, 14, O),
    'Object speed',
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
      const center = (t: number) => (b ? 189 - 145 * Math.exp(-4 * t) : 189)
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
    'Narrow view',
    'Wider view',
    'At fixed camera position, a wider angle fits more trees and makes the same character appear smaller.',
    (b, p) => group(120, 70, group(-120, -70, marks() + actor(120, 115, 1.33, O)), b ? 1.38 - p * 0.7 : 1.55),
    'Field of view',
  ),
  226: pic(
    'Bright source',
    'Lens ghosts',
    'Move the light. The ghost images follow the axis through the center of the lens.',
    (b, p) => {
      const x = 38 + 143 * p
      return (
        lamp(x, 28, 14) +
        (b
          ? loop(5, (i) =>
              alpha(
                0.32,
                poly(120 + (120 - x) * (i - 1) * 0.37, 70 + 14 * (i - 1), 6 + i * 4, 7, i % 2 ? C : V),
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
    'Grid lines bow away from the center. Strong distortion compresses the corners.',
    (b, p) => {
      const pt = (x: number, y: number) => {
        const k = b ? 1 - 0.19 * p * (x * x + y * y) : 1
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
    'Spots become visible near the intense source. Move it away and the same patches fade.',
    (b, p) => {
      const x = 39 + p * 160
      return (
        glow(x, 63, 45) +
        (b
          ? loop(70, (i) => {
              const u = noise(i) * 215 + 15
              return alpha(
                0.57 - Math.abs(x - u) / 115,
                dot(u, 12 + noise(i + 7) * 111, 2 + noise(i + 3) * 5, O, 1),
              )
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
    'Each cell on the right is the output for the corresponding input. One table grades the whole palette.',
    (b, p) =>
      tiles(12, 6, (x, y) => hue(x * 30 + (b ? 52 * p * sin(x / 2) : 0), 25 + y * 10 + (b ? 7 * p : 0)), 2),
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
    'Change the brightness of one patch. Its log and linear readings differ, then agree after decoding. This toy curve illustrates the input step of ACES.',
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
    'The whole room brightens as the eye adapts. The bright window can lose detail.',
    (b, p) => windowScene(b ? 1 + 2.2 * (1 - Math.exp(-4 * p)) : 1, b ? 1 + 1.3 * p : 1),
    'Adaptation time',
  ),
  240: pic(
    'Global exposure',
    'Local exposure',
    'The room brightens independently of the view through the window.',
    (b, p) => windowScene(b ? 1 + 2 * p : 1, 1),
    'Interior gain',
  ),
  242: pic(
    'Emissive rune',
    'Soft bloom',
    'A blurred copy spreads beyond the bright strokes, leaving the original rune sharp.',
    (b, p) => {
      const rune = path('M120 21L154 68 120 117 86 68Z M120 36V95', C, 5)
      return (b ? soft(4 + 10 * p, rune + rune + rune) + soft(4, rune) : '') + rune
    },
    'Spread',
  ),
  243: pic(
    'Point light',
    'Star glare',
    'Lengthen six directional streaks around the point light. Compare their narrow tips with the unchanged circular glow.',
    (b, p) =>
      glow(120, 70, 38) +
      (b
        ? loop(6, (i) => group(120, 70, line(0, 0, 51 * p * (i % 3 === 0 ? 2 : 1), 0, O, 2), 1, i * 60))
        : ''),
    'Streak length',
  ),
  245: pic(
    'Outside gamut',
    'Compressed gamut',
    'Pull the samples toward neutral until they fit inside the triangle. This chromaticity sketch omits luminance and uses a uniform inward scale.',
    (b, p) =>
      path('M30 118L111 17 194 118Z', W, 1.5, D) +
      loop(7, (i) => {
        const k = 1 - (b ? p * 0.68 : 0)
        return dot(112 + 95 * k * cos(i * 0.9), 81 + 53 * k * sin(i * 0.9), 6, hue(i * 51))
      }),
    'Gamut compression',
  ),
}
