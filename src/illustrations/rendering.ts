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
  oval,
  text,
  arrow,
  poly,
  star,
  soft,
  box,
  tree,
  actor,
  hill,
  lamp,
  solid,
  sphere,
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
  R,
  hue,
  type Plates,
} from './ink'
const nodes = (list: string[]) =>
  loop(list.length, (i) =>
    group(
      41 + 79 * i,
      75,
      rect(-33, -23, 66, 46, i === 2 ? V : D, 6) +
        text(0, 4, list[i], i === 2 ? B : W, 10) +
        (i === 2 ? '' : arrow(34, 0, 45, 0, C)),
    ),
  )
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
const scaledRows = (p: number) => 5 + Math.round(p * 17)
export const rendering: Plates = {
  289: pic(
    'Triangle and alpha',
    'Surviving samples and resolve',
    'Follow the same four positions. The triangle misses the upper right dot. Alpha selects gold dots. Only shared positions turn green, leaving sky in the other samples. The model uses a fixed order.',
    (right, p) => {
      const positions = [
        [26, 22],
        [76, 17],
        [56, 76],
        [19, 61],
      ]
      const count = Math.round(p * 4)
      const hits = count - Number(count >= 2)
      const sky = '#ade5ff',
        leaf = '#15765d'
      const square = (x: number, kind: 'triangle' | 'alpha' | 'result') =>
        group(
          x,
          12,
          rect(0, 0, 96, 96, B, 7) +
          (kind === 'triangle' ? solid('M0 0H40L96 74V96H0Z', '#36467b') : '') +
            positions
              .map(([u, v], i) => {
                const on = (kind === 'alpha' || i !== 1) && (kind === 'triangle' || i < count)
                return dot(
                  u,
                  v,
                  10,
                  on ? (kind === 'alpha' ? O : kind === 'triangle' ? W : G) : S,
                  on ? 0 : 2,
                )
              })
              .join(''),
        )
      return right
        ? square(10, 'result') +
            arrow(110, 60, 130, 60) +
            rect(134, 12, 96, 96, sky, 7) +
            alpha(hits / 4, rect(134, 12, 96, 96, leaf, 7)) +
            text(58, 128, hits + ' of 4', G, 13) +
            text(182, 128, 'Pixel color', W, 13)
        : square(10, 'triangle') +
            text(120, 66, '∩', W, 20) +
            square(134, 'alpha') +
            text(58, 128, 'Triangle', W, 13) +
            text(182, 128, 'Alpha', O, 13)
    },
    'Filtered alpha',
    (p) => Math.round(p * 100) + '% · ' + (Math.round(p * 4) - Number(Math.round(p * 4) >= 2)) + '/4 kept',
  ),
  246: pic(
    'Local light assignment',
    'Shade each surface',
    'Each lamp reaches one sphere here. Switch the lamps on in sequence and follow the arrows. The draw for each object evaluates its lights and writes the shaded color.',
    (b, p) =>
      loop(3, (i) => {
        const x = 46 + i * 74,
          on = i < Math.round(3 * p),
          c = [P, C, O][i]
        return (
          (on ? lamp(x, 19, 6, c) + arrow(x, 31, x, 52, c) : dot(x, 19, 6, S, 1)) +
          sphere(x, 82, 27, b ? (on ? c : D) : S) +
          text(x, 128, b ? 'Draw ' + (i + 1) : on ? 'Light ' + (i + 1) : 'Off', on ? c : W)
        )
      }),
    'Active lamps',
    (p) => Math.round(p * 3) + ' of 3',
  ),
  247: pic(
    'Record visible surfaces',
    'Light from the buffers',
    'The three buffers at left survive a change in lighting. Follow their thumbnails into the lighting pass. Vary the intensity and compare the finished pixel colors with the unchanged inputs.',
    (b, p) => {
      const sample = (i: number, x: number, y: number, r: number) =>
        i === 1
          ? normalMap(x, y, r)
          : i === 0
            ? dot(x, y, r, V)
            : loop(12, (j) => dot(x, y, r * (1 - j / 12), color(0.42 + j * 0.04)))
      return b
        ? loop(3, (i) => sample(i, 32, 28 + i * 42, 17) + arrow(56, 28 + i * 42, 111, 70, [V, C, W][i])) +
            lamp(165, 15, 3 + 5 * p) +
            alpha(0.12 + 0.88 * p, sphere(165, 73, 40, V)) +
            text(165, 131, Math.round(p * 100) + '% light', O)
        : loop(
            3,
            (i) => sample(i, 46 + 74 * i, 64, 31) + text(46 + 74 * i, 118, ['Color', 'Normal', 'Depth'][i]),
          )
    },
    'Light intensity',
  ),
  248: pic(
    'All light volumes',
    'Local light list',
    'Only the circles intersecting the marked tile need to enter that cluster’s lighting calculation.',
    (b, p) => {
      const x = 20 + Math.floor(p * 7) * 25
      return (
        tiles(8, 4, () => D, 1) +
        loop(5, (i) => {
          const a = 35 + i * 42,
            y = 42 + (i % 2) * 34
          return alpha(
            !b || Math.hypot(Math.max(0, Math.abs(a - x - 12) - 12), Math.max(0, Math.abs(y - 80) - 14)) < 35
              ? 1
              : 0.14,
            dot(a, y, 35, i % 2 ? O : C, 2) + dot(a, y, 4, W),
          )
        }) +
        rect(x, 70, 24, 26, V)
      )
    },
    'Cluster position',
  ),
  249: pic(
    'Microfacet orientations',
    'Visible reflections',
    'The angled facets that reflect into the viewing direction contribute most strongly to the highlight.',
    (b) =>
      loop(11, (i) => {
        const aligned = i === 1 || i === 5 || i === 8
        return group(
          24 + i * 19,
          103,
          group(0, 0, line(-9, 0, 9, 0, V, 5) + line(0, 0, 0, -18, S), 1, aligned ? 0 : 32 * sin(i + 1)) +
            (aligned ? arrow(-32, -74, -1, -3, W) + (b ? arrow(1, -3, 32, -74, O) : '') : ''),
        )
      }),
  ),
  250: pic(
    'Candidate intersections',
    'Nearest opaque hit',
    'Move the sphere down through the ray and out again. The box is always a candidate, but the nearer intersection wins. Distance is measured from the gold origin.',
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
    'Depth increases downward. Tilt the sampled ray to find the first point behind the stored depth, shown in gold. A shallow ray can leave the view without a hit.',
    (b, p) => {
      let stopped = false
      return (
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
    'Back-to-front shading',
    'Prepass then depth test',
    'Each pane is 48 units wide. Align all four and compare the shading counts for one row. The prepass can reject hidden fragments before expensive shading, but it adds its own geometry and depth work.',
    (b, p) => {
      const stride = Math.round(48 * (1 - p)),
        width = 48 + 3 * stride,
        left = 120 - width / 2,
        shaded = b ? width : 192
      return (
        loop(4, (i) => rect(left + i * stride, 13, 48, 61, b ? color(0.32 + i * 0.21) : [P, C, O, V][i], 0)) +
        loop(4, (i) => rect(left + i * stride, 80 + 7 * i, b && i < 3 ? stride : 48, 5, [P, C, O, V][i], 0)) +
        text(120, 127, shaded + ' shaded per row', W)
      )
    },
    'Stack alignment',
    (p) => 48 + 3 * Math.round(48 * (1 - p)) + ' visible per row',
  ),
  253: pic(
    'Visible fragment',
    'Depth at the reticle',
    'Move the crate over the tree. At the reticle, the nearer fragment replaces the farther one. The diagram shows linear distances with near values in white. A hardware buffer can encode depth differently.',
    (b, p) => {
      const x = 189 - 117 * p,
        near = x - 28 <= 89
      const pine = tree(89, 101, 1.9, G)
      return (
        hill(72, b ? '#393944' : D) +
        (b ? '<g style="filter:brightness(0) invert(0.57)">' + pine + '</g>' : pine) +
        rect(x - 28, 48, 56, 55, b ? W : O, 0) +
        (b ? '' : path('M' + (x - 25) + ' 51l50 49m0 -49l-50 49', '#ad6433', 4)) +
        dot(89, 70, 10, B, 4) +
        dot(89, 70, 9, P, 2) +
        dot(89, 70, 2, B) +
        text(120, 125, b ? (near ? '3 m' : '8 m') + ' stored' : near ? 'Crate wins' : 'Tree wins', W)
      )
    },
    'Crate travel',
  ),
  254: pic(
    'Visible material',
    'Stored properties',
    'Move the ring across the sphere. The encoded normal changes under it while this material keeps the same base color and roughness.',
    (b, p) =>
      b
        ? loop(3, (i) =>
            group(
              51 + 69 * i,
              63,
              (i === 1 ? normalMap(0, 0, 30) : dot(0, 0, 30, i ? S : O)) +
                dot(44 * p - 22, -9, 4, W, 1.5) +
                text(0, 53, ['Albedo', 'Normal', 'Rough'][i]),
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
    'The two stacks reverse draw order. Compare their centers as opacity rises. The approximation on the right averages both colors with equal weights and combines opacity separately. It loses which layer is in front.',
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
    'The white sample belongs to the moving tile. Follow it to the new position. The striped region reveals background that was hidden last frame, so it needs fresh shading.',
    (b, p) => {
      const d = b ? Math.round(p * 118) : 0,
        w = Math.min(62, d)
      return (
        grid(12, 5, (i, j) => rect(12 + i * 18, 16 + j * 18, 17, 17, (i + j) % 2 ? D : '#242744', 0)) +
        rect(29, 29, w, 63, '#613c31', 0) +
        loop(Math.floor(w / 6), (i) => line(31 + 6 * i, 30, 31 + 6 * i, 91, O, 2)) +
        rect(29 + d, 29, 62, 63, V, 0) +
        dot(60, 61, 4, W) +
        (d > 0 ? arrow(60, 61, 60 + d, 61, C, 3) : '') +
        dot(60 + d, 61, 5, W) +
        text(120, 126, b ? w + ' px newly exposed' : 'Saved surface sample', b ? O : W)
      )
    },
    'Displacement',
  ),
  258: pic(
    'Noisy samples',
    'Edge-aware estimate',
    'This illustration fades simulated noise separately on each side of the edge. A filter must estimate which samples belong together.',
    (b, p) =>
      tiles(
        30,
        16,
        (x, y, i) =>
          color(
            (Math.hypot(x - 15, y - 8) < 6 ? 0.75 : 0.22) + (noise(i) - 0.5) * (b ? 0.74 * (1 - p) : 0.74),
          ),
        0,
      ),
    'Noise suppression',
  ),
  259: pic(
    'Isotropic footprint',
    'Anisotropic footprint',
    'At grazing angles the projected footprint stretches along one axis. Multiple taps preserve detail across the short axis.',
    (b, p) =>
      loop(12, (i) => line(25, 18 + i * 9, 215, 18 + i * 9, S, 1)) +
      oval(120, 70, b ? 21 + 64 * p : 21, 21, O, 3) +
      loop(b ? 7 : 1, (i) => dot(120 + (b ? (i - 3) * 24 * p : 0), 70, 4, C)),
    'Viewing angle',
  ),
  260: pic(
    'One center test',
    '4× MSAA',
    'Move one edge across a pixel. White dots are covered and dark dots are outside. The swatch shows the resolved color. All four coverage tests happen within the same frame.',
    (b, p) => {
      const v = 22 + 60 * p
      return coveragePixel(
        b
          ? [
              [39, 13],
              [91, 39],
              [13, 65],
              [65, 91],
            ]
          : [[52, 52]],
        v + 22,
        v - 22,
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
    'Collect one sample per frame at a static edge. The gold ring marks the latest sample. The swatch averages the history equally here. Motion and rejection are omitted.',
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
    'Low-resolution input',
    'Temporal reconstruction',
    'Lower the current sample count and watch the diagonal break up. The target stays fixed. History can help fill this finer grid, shown here as an ideal reference.',
    (b, p) => {
      const n = b ? 16 : 4 + Math.round(12 * p)
      return tiles(2 * n, n, (x, y) => {
        const distance = (x + 0.5) * 0.42 + n * 0.08 - y - 0.5
        return color(0.18 + 0.76 * (b ? Math.min(1, Math.max(0, distance + 0.5)) : Number(distance > 0)))
      })
    },
    'Current sample grid',
    (p) => 2 * (4 + Math.round(12 * p)) + ' × ' + (4 + Math.round(12 * p)),
  ),
  265: pic(
    'Low-res color + motion',
    'Neural reconstruction',
    'Try aligning the old amber antenna with the current cyan one using the supplied motion vector. The network receives this evidence. The blocks show data flow, not a DLSS prediction.',
    (b, p) => {
      const x = 42 + 156 * p
      return b
        ? nodes(['History', 'Network', 'Output']) +
            arrow(120, 25, 120, 49, C) +
            text(120, 18, 'Color + motion', C)
        : tiles(13, 7, () => D) +
            line(146, 28, 146, 118, C, 6) +
            line(124, 48, 168, 48, C, 6) +
            alpha(0.65, line(42, 28, 42, 118, S, 5) + line(20, 48, 64, 48, S, 5)) +
            alpha(0.75, line(x, 28, x, 118, O, 4) + line(x - 22, 48, x + 22, 48, O, 4)) +
            arrow(42, 86, x, 86, W, 2)
    },
    'Motion estimate',
    (p) => Math.round(((p * 156) / 16) * 10) / 10 + ' px',
  ),
  266: pic(
    'Spatial input',
    'Temporal variant',
    'Raise the reactive mask on a patch of changing smoke. In this temporal example the amber share of old data shrinks in favor of current cyan samples. The spatial path has no history.',
    (b, p) =>
      b
        ? nodes(['Motion', 'History', 'Resolve']) +
          rect(42, 23, 156, 14, C, 0) +
          rect(42, 23, 125 * (1 - p), 14, O, 0) +
          rect(87, 110, 66, 17, O) +
          text(120, 122, 'Reactive', B, 10) +
          arrow(119, 109, 119, 99)
        : nodes(['Color', 'Upscale', 'Sharpen']),
    'Reactive mask',
  ),
  267: pic(
    'Thin fence',
    'XeSS-SR inputs',
    'Shift the cyan frame relative to the amber one. Watch how different points land on the thin slats. This shows sampling offsets, before any XeSS reconstruction.',
    (b, p) =>
      loop(13, (i) => line(21 + 15 * i, 118, 39 + 15 * i, 22, S, 3)) +
      (b
        ? grid(
            10,
            4,
            (x, y) =>
              dot(26 + 20 * x, 32 + y * 24, 4, O, 1.8) + dot(26 + 20 * x + 15 * p, 32 + y * 24, 2.4, C),
          )
        : ''),
    'Subpixel jitter',
    (p) => (0.75 * p).toFixed(2) + ' px',
  ),
  268: pic(
    'Native sample grid',
    'Internal resolution',
    'Cut the width and height in half. The area falls to a quarter even though the image fills the same display. Pixel count alone does not predict total frame time.',
    (b, p) => {
      const n = b ? scaledRows(p) : 22
      return (
        group(
          24,
          0,
          tiles(2 * n, n, (x, y) => (Math.hypot((x + 0.5) / n - 1, (y + 0.5) / n - 0.5) < 0.37 ? V : D), 0.8),
          0.8,
        ) + text(120, 125, 2 * n + ' × ' + n + '   ·   ' + Math.round(100 * (n / 22) ** 2) + '% of pixels', W)
      )
    },
    'Render scale',
    (p) => Math.round((scaledRows(p) / 22) * 100) + '% per axis',
  ),
  270: pic(
    'Base texture',
    'Mip chain',
    'Make the checks smaller. Find the first level where every texel averages equal areas of light and dark. That level turns gray, and so do all smaller ones.',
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
    'As the camera approaches, a finer texture level enters memory. The mesh remains unchanged.',
    (b, p) =>
      group(76, 24, mipTexels(b ? 2 ** Math.round(4 * p) : 1, sign)) +
      loop(5, (i) => rect(69 + 22 * i, 122, 19, 6, i <= (b ? Math.round(p * 4) : 0) ? C : D)),
    'Proximity',
  ),
  272: pic(
    'Coarse geometry',
    'Detail streamed in',
    'The nearest buildings receive windows and roof geometry first. The district remains recognizable while data loads.',
    (b, p) =>
      loop(5, (i) =>
        group(
          18 + i * 41,
          0,
          rect(0, 34 + i * 6, 39, 86 - i * 6, S) +
            (b && i < 5 * p
              ? solid('M0 ' + (34 + i * 6) + 'l19 -18 20 18Z', O) +
                grid(2, 3, (x, y) => rect(6 + x * 17, 68 + y * 17, 10, 10, D))
              : ''),
        ),
      ),
    'Resident detail',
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
  ),
  274: pic(
    'Six separate meshes',
    'Distant proxies',
    'Combine neighboring buildings into larger proxies. Count the blocks that remain and notice which rooflines disappear in this simplified bake.',
    (b, p) => {
      const count = b ? buildingsPerProxy(p) : 1
      return loop(6 / count, (i) => {
        const h = count === 1 ? 56 + 13 * (i % 3) : count === 2 ? 64 + 10 * (i % 2) : 72
        return group(
          25 + i * 32 * count,
          114 - h,
          rect(0, 0, 32 * count - 3, h, b ? V : S) +
            grid(2 * count, 3, (x, y) => rect(4 + 16 * x, 6 + y * 16, 7, 10, b ? D : C)),
        )
      })
    },
    'Buildings per proxy',
    (p) => String(buildingsPerProxy(p)),
  ),
  275: pic(
    'All candidates',
    'Intersecting bounds',
    'Widen the camera cone. A tower stays in the list as long as part of its circular bound intersects the view. A center-only test would discard some towers too soon.',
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
    'Completely hidden bounds',
    'Widen the wall in plan view. A box can be skipped only when both of its near corners are inside the shadow of the wall. The two outer boxes remain partly exposed.',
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
    'One mesh feeds several transforms. Scale and color can still vary per instance.',
    (b) =>
      loop(
        5,
        (i) =>
          box(35 + i * 42, 98, (i + 4) * 0.1, i % 2 ? V : C) +
          arrow(b ? 120 : 35 + 42 * i, 39, 35 + 42 * i, 73, S) +
          (b ? '' : dot(35 + i * 42, 31, 6, O)),
      ) + (b ? box(120, 29, 0.57, O) : ''),
  ),
  278: pic(
    'Connected triangles',
    'Local meshlets',
    'Group more triangles together. Each connected patch of one color forms a meshlet here. Larger groups share more vertices but offer fewer opportunities for separate rejection.',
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
    'Expand the full-rate center. Four small cyan cells replace each large outer cell, allowing more distinct shades without changing the display grid.',
    (b, p) =>
      b
        ? grid(10, 5, (x, y) =>
            Math.abs(x - 4.5) < fullRateWidth(p) / 2
              ? group(
                  20 + x * 20,
                  20 + y * 20,
                  grid(2, 2, (i, j) => rect(10 * i, 10 * j, 9, 9, C)),
                )
              : rect(20 + x * 20, 20 + y * 20, 19, 19, S),
          )
        : grid(20, 10, (x, y) => rect(20 + 10 * x, 20 + 10 * y, 9, 9, C)),
    'Full-rate width',
    (p) => 10 * fullRateWidth(p) + '%',
  ),
  280: pic(
    'Two rendered frames',
    'Synthetic frame',
    'Choose a time between rendered poses. Assuming steady motion, the amber character moves along the path while the two game states remain fixed.',
    (b, p) =>
      floor +
      alpha(b ? 0.5 : 1, actor(36, 110, 1.23, V) + actor(204, 110, 1.23, V)) +
      arrow(36, 20, 204, 20, C) +
      (b ? actor(36 + 168 * p, 110, 1.23, O) + dot(36 + 168 * p, 20, 5, O) : ''),
    'Time between frames',
  ),
  281: pic(
    'Uniform clusters',
    'View-dependent detail',
    'Raise the detail demand. The near side at left refines first. This sketch shows a choice between scales, with a fixed reference mesh for comparison.',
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
    'Virtual shadow space',
    'Requested shadow pages',
    'Only tiles intersecting the needed region are populated. Move the receiver to change the requests.',
    (b, p) =>
      grid(10, 5, (x, y) => {
        const active = Math.hypot(x - 8 * p, y - 2) < 2
        return (
          rect(20 + 20 * x, 20 + y * 20, 19, 19, active ? (b ? V : C) : D) +
          (active && b ? solid('M' + (20 + 20 * x) + ' ' + (20 + 20 * y) + 'h19v19Z', B) : '')
        )
      }),
    'Receiver position',
  ),
  283: pic(
    'Trace on screen',
    'Scene fallback',
    'Shrink the camera view until the white trace loses the tree. The cyan continuation shows where a fallback scene representation could supply the missing hit.',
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
    'Two-emitter system',
    'A short particle burst and a slower plume run on separate lifetimes in the same system.',
    (b, p) =>
      (b ? loop(16, (i) => alpha(0.34, soft(4, dot(120 + 20 * sin(i), 110 - 6 * i * p, 8 + i, S)))) : '') +
      loop(24, (i) =>
        star(120 + 135 * (noise(i) - 0.5), 105 - 79 * noise(i + 9), 0.34 + noise(i + 2) * 0.4, O),
      ),
    'Smoke age',
  ),
  285: pic(
    'Write ground color',
    'Read at rock base',
    'Raise the blend height. The cached ground color reaches higher up the rock while the silhouette stays fixed. Look for the seam where the two materials meet.',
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
    'Per-material values',
    'Shared rain parameter',
    'One shared value drives wet highlights on a roof and a road, even though each uses a different material.',
    (b, p) =>
      solid('M21 86L66 48 110 86Z', R) +
      rect(137, 63, 78, 40, S) +
      dot(120, 21, 9, C) +
      (b
        ? arrow(111, 25, 76, 53, C) +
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
    'Cluster held together',
    'Constraint failure',
    'An impact above the breaking threshold releases separate bodies under gravity.',
    (b, p) =>
      floor +
      grid(4, 4, (x, y) => {
        const t = b ? Math.max(0, (p - 0.3) / 0.7) : 0
        const drift = (x - 1.5) * (37 - 8 * y) * t
        return group(
          79 + x * 27 + drift,
          26 + 24 * y + (44 - 14 * y + 3 * (x % 2)) * t * t,
          rect(-13, -10, 25, 20, x % 2 ? V : S) + (t > 0 ? path('M-13 -10H12V10H-13Z', B, 1) : ''),
          1,
          37 * t * (x - 1.5),
        )
      }),
    'Impact strength',
  ),
}
