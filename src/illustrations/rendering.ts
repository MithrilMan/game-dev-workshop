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
const layers = (n: number) =>
  loop(n, (i) => group(36 + i * 35, 70, solid('M-16 -32L12 -46V30L-16 45Z', [V, C, O, S][i])))
const lightSet = loop(4, (i) => lamp(41 + 53 * i, 24, 5, [P, C, O, V][i]))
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
const stairs = (b: boolean, n: number) =>
  tiles(17, 9, (x, y) => {
    const a = y - x * 0.4 - 0.85
    return b
      ? color(Math.min(0.88, 0.16 + (0.72 * Math.round(n * Math.min(1, Math.max(0, a + 0.5)))) / n))
      : a > 0
        ? W
        : D
  })
const checker = (x: number, y: number, k: number, n: number) =>
  group(
    x,
    y,
    grid(n, n, (i, j) =>
      rect((90 * i) / n, (90 * j) / n, 90 / n + 0.1, 90 / n + 0.1, (i + j) % 2 ? V : D, 0),
    ),
    k,
  )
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
const checks = (x: number, y: number) => (Math.floor(x / 4) + Math.floor(y / 4)) % 2
const sign = (x: number, y: number) => {
  if (y === 1 || y === 14) return 1
  if (y < 4 || y > 11) return 0
  if (x < 4) return Number(x === 2 || ((x === 1 || x === 3) && (y === 4 || y === 11)))
  const col = x - (x >= 11 ? 11 : 5)
  return Number(col === 0 || col === 4 || col === Math.round(((y - 4) * 4) / 7))
}
const city = (b: boolean) =>
  loop(b ? 1 : 6, (i) => {
    const h = 56 + (i % 3) * 13
    return b
      ? rect(25, 36, 190, 78, V) + grid(12, 4, (x, y) => rect(34 + 15 * x, 44 + y * 17, 8, 11, D))
      : rect(25 + i * 32, 114 - h, 30, h, S) +
          grid(2, 3, (x, y) => rect(30 + i * 32 + 11 * x, 121 - h + y * 16, 8, 10, C))
  })
const fine = (x: number, k: number) =>
  group(
    x,
    70,
    poly(0, 0, 46, 16, V) + loop(16, (i) => group(0, 0, path('M0 0L0 -46 13 -25Z', D, 1), 1, i * 22.5)),
    k,
  )
const scaledRows = (p: number) => 5 + Math.round(p * 17)
export const rendering: Plates = {
  246: pic(
    'Per-object inputs',
    'Shade while drawing',
    'Each visible object receives the lights it needs as it draws, even where surfaces overlap.',
    (b) =>
      lightSet +
      loop(
        3,
        (i) =>
          (b ? arrow(41 + i * 53, 36, 87 + i * 34, 71, O) : '') +
          sphere(87 + i * 34, 91, 28, b ? [P, C, O][i] : S),
      ),
  ),
  247: pic(
    'Write surface data',
    'Light the visible pixels',
    'The first pass stores attributes in several buffers. The lighting pass reads those buffers to produce color.',
    (b) =>
      b
        ? layers(3) + arrow(123, 70, 158, 70) + sphere(193, 71, 29, V)
        : loop(
            3,
            (i) =>
              (i === 1
                ? normalMap(121, 67, 29)
                : i === 0
                  ? dot(51, 67, 29, V)
                  : loop(12, (j) => dot(191, 67, 29 - j * 2.4, color(0.42 + j * 0.04)))) +
              text(51 + i * 70, 123, ['Color', 'Normal', 'Depth'][i]),
          ),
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
    'Ray query',
    'Closest intersection',
    'The first surface hit along the ray determines the visible point. The second intersection stays hidden.',
    (b) =>
      dot(107, 70, 30, V) +
      box(180, 70, 1.2, C) +
      arrow(20, 70, b ? 77 : 222, 70, O, 3) +
      (b ? dot(77, 70, 6, W) : ''),
  ),
  251: pic(
    'Projected steps',
    'Depth crossing',
    'Samples march along the projected ray until its depth passes behind the stored surface.',
    (b) =>
      path('M18 105H87V85H149V54H222', S, 5) +
      loop(b ? 8 : 11, (i) => dot(25 + i * 18, 23 + i * 7, 4, b && i === 7 ? O : C)),
  ),
  252: pic(
    'Overlapping objects',
    'Depth first',
    'At each sample the depth pass finds the nearest rectangle. Bright regions are closer. The hidden layers can skip expensive shading.',
    (b) =>
      loop(4, (i) => rect(30 + 27 * i, 15 + 12 * i, 100, 72, b ? color(0.3 + i * 0.2) : [P, C, O, V][i])) +
      (b ? text(161, 91, 'Nearest', B) : ''),
  ),
  253: pic(
    'Color buffer',
    'Depth bands',
    'Near objects appear bright in this display convention. Each pixel retains only the nearest opaque depth.',
    (b) => {
      const pine = tree(92, 105, 1.68, G)
      const crate = box(134, 88, 1.6, O)
      const band = (shape: string, value: number) =>
        '<g style="filter:brightness(0) invert(' + value + ')">' + shape + '</g>'
      return b ? hill(42, '#444') + band(pine, 0.57) + band(crate, 0.95) : hill(42, V) + pine + crate
    },
  ),
  254: pic(
    'Visible material',
    'Stored properties',
    'The same pixel is represented by several attributes. Read the corresponding location across maps.',
    (b) =>
      b
        ? loop(3, (i) =>
            group(
              51 + 69 * i,
              63,
              (i === 1 ? normalMap(0, 0, 30) : dot(0, 0, 30, i ? S : O)) +
                dot(-8, -9, 4, W, 1.5) +
                text(0, 53, ['Albedo', 'Normal', 'Rough'][i]),
            ),
          )
        : sphere(120, 70, 51, O, 0.62) + dot(106.4, 54.7, 6.8, W, 2),
  ),
  255: pic(
    'Previous position',
    'Screen displacement',
    'A motion vector connects corresponding surface points, including the movement of the camera.',
    (b, p) =>
      alpha(0.4, box(56, 74, 1.4)) +
      (b ? box(56 + 136 * p, 74 - 24 * p, 1.4) + arrow(56, 74, 56 + 136 * p, 74 - 24 * p, O, 3) : ''),
    'Motion',
  ),
  256: pic(
    'Crossing layers',
    'Weighted combination',
    'Red and cyan contribute together in the overlap. Weighted blending approximates the result of depth ordering.',
    (b) =>
      alpha(0.7, rect(42, 19, 89, 80, R)) +
      alpha(0.7, rect(97, 46, 99, 75, C)) +
      (b ? rect(97, 46, 34, 53, '#a29997', 0) : ''),
  ),
  257: pic(
    'Previous sample',
    'Reprojected history',
    'The old sample follows the moving cube. Newly uncovered pixels need fresh data.',
    (b, p) => {
      const d = 96 * p
      return (
        rect(24, 22, 191, 96, D) +
        (b && d > 0 ? alpha(0.55, box(70, 74, 1.45, O)) : '') +
        box(70 + (b ? d : 0), 74, 1.45) +
        (b ? arrow(73, 72, 73 + d, 72, O) : '') +
        dot(73 + (b ? d : 0), 72, 4, W)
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
    'Center sample',
    'Four coverage tests',
    'The diagonal crosses one pixel. Counting covered sample positions gives intermediate coverage at the edge.',
    (b, p) =>
      rect(60, 12, 120, 116, D) +
      solid('M60 ' + (26 + 83 * p) + 'L180 ' + (16 + 24 * p) + 'V128H60Z', V) +
      (b ? grid(2, 2, (i, j) => dot(90 + 60 * i, 41 + 58 * j, 5, W)) : dot(120, 70, 5, W)),
    'Edge position',
  ),
  261: pic(
    'Final-image edge',
    'Contrast smoothing',
    'The high-contrast step triggers local blending, including a little detail alongside the edge.',
    (b) => stairs(b, 4) + line(124, 29, 152, 29, b ? S : C, b ? 2 : 4),
  ),
  262: pic(
    'Stair pattern',
    'Matched edge weights',
    'The marked horizontal run and its two corners determine where this example smooths the edge.',
    (b) => stairs(b, 8) + (b ? path('M98 64H128V77H150', O, 3) : path('M98 64H128V77', P, 2)),
  ),
  263: pic(
    'Single pixel sample',
    'Jitter across frames',
    'The sample location changes every frame. History supplies subpixel coverage that one center sample misses.',
    (b, p) =>
      rect(64, 15, 112, 110, D) +
      solid('M64 49L176 107V125H64Z', V) +
      loop(b ? 2 + Math.floor(23 * p) : 1, (i) =>
        dot(i ? 72 + noise(i) * 96 : 120, i ? 23 + noise(68 + i) * 94 : 70, 3, O),
      ),
    'History length',
  ),
  264: pic(
    'Low-resolution input',
    'Temporal reconstruction',
    'Current pixels and reprojected samples support a finer output grid. The grid illustrates sample density.',
    (b) =>
      b
        ? tiles(32, 16, (x, y) => color(0.16 + Math.min(0.75, Math.max(0, (x * 0.42 - y + 2) * 0.7))), 1)
        : tiles(12, 6, (x, y) => (y > x * 0.42 ? D : W)),
  ),
  265: pic(
    'Low-res color + motion',
    'Neural reconstruction',
    'DLSS Super Resolution uses lower-resolution input and temporal data to infer an output. The blocks show data flow.',
    (b) =>
      b
        ? nodes(['History', 'Network', 'Output'])
        : checker(26, 26, 1, 6) + loop(3, (i) => arrow(144, 43 + i * 27, 192, 34 + i * 27, O)),
  ),
  266: pic(
    'Spatial input',
    'Temporal variant',
    'A temporal FSR integration adds history and motion information. A reactive mask can reduce reuse on changing pixels.',
    (b) =>
      b
        ? nodes(['Motion', 'History', 'Resolve']) +
          rect(87, 110, 66, 17, O) +
          text(120, 122, 'Reactive', B, 10) +
          arrow(119, 109, 119, 99)
        : nodes(['Color', 'Upscale', 'Sharpen']),
  ),
  267: pic(
    'Thin fence',
    'XeSS-SR inputs',
    'Thin geometry is a useful stress test. The colored samples illustrate different frame positions supplied to reconstruction.',
    (b) =>
      loop(13, (i) => line(21 + 15 * i, 118, 39 + 15 * i, 22, S, 3)) +
      (b ? grid(10, 4, (x, y) => dot(30 + 20 * x + y, 32 + y * 24, 3, y % 2 ? C : O)) : ''),
  ),
  268: pic(
    'Native pixel count',
    'Scaled rendering',
    'Reduce the number of internal samples when a frame is over budget. The display rectangle keeps the same size.',
    (b, p) => {
      const n = b ? scaledRows(p) : 22
      return tiles(
        2 * n,
        n,
        (x, y) => (Math.hypot((x + 0.5) / n - 1, (y + 0.5) / n - 0.5) < 0.37 ? V : D),
        0.8,
      )
    },
    'Render scale',
    (p) => 2 * scaledRows(p) + ' × ' + scaledRows(p),
  ),
  270: pic(
    'Base texture',
    'Mip chain',
    'Each level halves both dimensions. Once each texel averages equal areas of light and dark checks, the pattern turns gray.',
    (b) =>
      group(18, 26, mipTexels(16, checks)) +
      (b
        ? group(120, 26, mipTexels(8, checks), 0.5) +
          group(174, 26, mipTexels(4, checks), 0.25) +
          group(207, 26, mipTexels(2, checks), 0.125) +
          text(142, 91, '½') +
          text(185, 91, '¼') +
          text(213, 91, '⅛')
        : ''),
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
    'Near silhouette',
    'Distant proxy',
    'The distant model drops internal detail and uses fewer sides. Check the outline at the smaller size.',
    (b, p) => (b ? poly(120, 70, 46 - 31 * p, Math.round(12 - 7 * p), V) : fine(120, 1)),
    'Distance',
  ),
  274: pic(
    'Six separate meshes',
    'Single block proxy',
    'A single proxy combines the distant buildings so they can be submitted as a group.',
    city,
  ),
  275: pic(
    'Camera frustum',
    'Outside bounds rejected',
    'The angled lines bound the camera view from above. Objects touching the boundary must stay visible.',
    (b, p) => {
      const slope = 0.22 + p * 0.5
      return (
        solid('M20 70L211 ' + (70 - 191 * slope) + 'V' + (70 + 191 * slope) + 'Z', D) +
        grid(5, 4, (i, j) => {
          const x = 43 + i * 39,
            y = 18 + j * 35
          return alpha(
            b && Math.abs(y - 70) > (x - 20) * slope + 7 * Math.hypot(1, slope) ? 0.09 : 1,
            dot(x, y, 7, V),
          )
        }) +
        poly(18, 70, 10, 3, W, 90)
      )
    },
    'View angle',
  ),
  276: pic(
    'Inside the view',
    'Behind the wall',
    'The central boxes are completely hidden from the camera at left. The two outside the shadow of the wall remain visible.',
    (b) =>
      poly(21, 70, 10, 3, W, 90) +
      solid('M96 48L222 11V129L96 92Z', D) +
      rect(92, 48, 8, 44, O) +
      loop(5, (i) => alpha(b && i > 0 && i < 4 ? 0.1 : 1, box(151, 17 + i * 26, 0.45, C))),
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
    'Neighboring triangles form bounded clusters that can be rejected independently.',
    (b) =>
      grid(8, 4, (x, y) =>
        group(
          24 + x * 24,
          22 + y * 24,
          rect(0, 0, 23, 23, b ? [C, O, V, G][Math.floor(x / 4) + 2 * Math.floor(y / 2)] : S) +
            line(0, 0, 23, 23, D, 1),
        ),
      ),
  ),
  279: pic(
    'Uniform shading',
    'Variable shading rate',
    'The center keeps one shade per pixel. Larger peripheral tiles share shading work.',
    (b) =>
      b
        ? grid(10, 5, (x, y) =>
            x > 2 && x < 7
              ? group(
                  20 + x * 20,
                  20 + y * 20,
                  grid(2, 2, (i, j) => rect(10 * i, 10 * j, 9, 9, C)),
                )
              : rect(20 + x * 20, 20 + y * 20, 19, 19, S),
          )
        : grid(20, 10, (x, y) => rect(20 + 10 * x, 20 + 10 * y, 9, 9, C)),
  ),
  280: pic(
    'Two rendered frames',
    'Synthetic midpoint',
    'The amber position falls between two simulation states. The simulation still advances only at the two original times.',
    (b) =>
      floor +
      actor(44, 110, 1.23, V) +
      actor(195, 110, 1.23, V) +
      (b ? actor(120, 110, 1.23, O) : '') +
      arrow(71, 35, 166, 35, C),
  ),
  281: pic(
    'Uniform clusters',
    'View-dependent detail',
    'The near surface uses smaller triangle groups. Distant regions use coarser clusters according to projected detail.',
    (b) =>
      grid(5, 3, (x, y) => {
        const n = b ? 5 - x : 3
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
    'The screen trace reaches the edge. Lumen can continue using a representation of geometry beyond the view.',
    (b) =>
      rect(18, 14, 140, 110, D) +
      tree(202, 102, 1.75, b ? G : S) +
      path('M27 29L98 113 158 77', W, 2) +
      (b ? arrow(158, 77, 202, 51, C, 3) : dot(158, 77, 5, P)),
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
    'The rock reads a cached patch of the ground color and uses it to soften the boundary.',
    (b) =>
      hill(93, G) +
      box(123, 77, 1.62, S) +
      (b
        ? alpha(0.83, soft(5, oval(123, 104, 34, 11, G)))
        : rect(22, 24, 40, 40, G) + arrow(48, 99, 43, 67, C)),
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
    'Write footprints',
    'Sample on ground',
    'An offscreen texture records each step. The terrain reads the accumulated pattern as a mask.',
    (b, p) =>
      rect(29, 14, 182, 112, b ? G : D) +
      (b ? loop(16, (i) => line(30 + 11 * i, 15, 30 + 11 * i, 125, '#153f2833', 1)) : '') +
      loop(Math.round(p * 9), (i) => oval(48 + 17 * i, 46 + (i % 2) * 21 + i * 4, 5, 11, b ? '#30544c' : W)),
    'Steps',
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
