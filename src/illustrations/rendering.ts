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
    'Add local lights one by one. In this example each lamp reaches one object, which takes its light color during drawing.',
    (b, p) =>
      loop(3, (i) =>
        i < Math.round(p * 3) ? lamp(41 + 53 * i, 24, 5, [P, C, O][i]) : dot(41 + 53 * i, 24, 5, S, 1),
      ) +
      loop(
        3,
        (i) =>
          (b && i < Math.round(p * 3) ? arrow(41 + i * 53, 36, 87 + i * 34, 60, O) : '') +
          sphere(87 + i * 34, 91, 28, b && i < Math.round(p * 3) ? [P, C, O][i] : S),
      ),
    'Active lamps',
    (p) => Math.round(p * 3) + ' of 3',
  ),
  247: pic(
    'Write surface data',
    'Light the visible pixels',
    'Vary the light after recording color, normals and depth. The lit sphere changes while the same surface buffers feed the lighting pass.',
    (b, p) =>
      b
        ? layers(3) +
          arrow(123, 70, 158, 70) +
          lamp(193, 20, 3 + p * 8) +
          '<g style="filter:brightness(' +
          (0.18 + p * 1.1) +
          ')">' +
          sphere(193, 71, 29, V) +
          '</g>'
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
    'Ray query',
    'Closest intersection',
    'Slide the sphere across the ray. The white hit marker switches from the box to the sphere as soon as the nearer surface blocks the path.',
    (b, p) => {
      const dy = 38 - 47 * p
      const hit = Math.abs(dy) <= 27 ? 107 - Math.sqrt(27 ** 2 - dy ** 2) : 180 - 21 * 1.2
      return (
        dot(107, 70 - dy, 27, V) +
        box(180, 70, 1.2, C) +
        arrow(20, 70, b ? hit : 222, 70, O, 3) +
        (b ? dot(hit, 70, 5, W) : '')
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
    'Overlapping objects',
    'Depth first',
    'Stack the four rectangles. Brighter means nearer in this depth sketch. The larger the overlap, the more hidden shading a prepass can avoid.',
    (b, p) =>
      loop(4, (i) =>
        rect(
          15 + 42 * i * (1 - p),
          10 + i * 15 * (1 - p),
          95,
          72,
          b ? color(0.3 + i * 0.2) : [P, C, O, V][i],
        ),
      ) + (b ? text(62 + 126 * (1 - p), 50 + 45 * (1 - p), 'Nearest', B) : ''),
    'Stack alignment',
  ),
  253: pic(
    'Color buffer',
    'Depth bands',
    'Move the crate in front of the tree. Its brighter depth replaces the trunk only at the pixels it covers. Each object has one depth band here.',
    (b, p) => {
      const pine = tree(92, 105, 1.68, G)
      const crate = box(190 - 121 * p, 88, 1.6, O)
      const band = (shape: string, value: number) =>
        '<g style="filter:brightness(0) invert(' + value + ')">' + shape + '</g>'
      return b ? hill(42, '#444') + band(pine, 0.57) + band(crate, 0.95) : hill(42, V) + pine + crate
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
    'Previous position',
    'Screen displacement',
    'A motion vector connects corresponding surface points, including the movement of the camera.',
    (b, p) =>
      alpha(0.4, box(56, 74, 1.4)) +
      (b ? box(56 + 136 * p, 74 - 24 * p, 1.4) + arrow(56, 74, 56 + 136 * p, 74 - 24 * p, O, 3) : ''),
    'Motion',
  ),
  256: pic(
    'Cyan drawn last',
    'Equal layer weights',
    'Raise both opacities. Ordered blending favors cyan, while this equal-weight approximation keeps both colors visible in the overlap. Compare them near full opacity.',
    (b, p) => {
      const red = rect(42, 19, 89, 80, R, 0),
        cyan = rect(97, 46, 99, 75, C, 0)
      if (!b) return alpha(p, red) + alpha(p, cyan)
      return (
        alpha(p, solid('M42 19H131V46H97V99H42Z', R) + solid('M131 46H196V121H97V99H131Z', C)) +
        alpha(1 - (1 - p) ** 2, rect(97, 46, 34, 53, '#9ba295', 0))
      )
    },
    'Layer opacity',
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
    'Near silhouette',
    'Distant proxy',
    'The distant model drops internal detail and uses fewer sides. Check the outline at the smaller size.',
    (b, p) => (b ? poly(120, 70, 46 - 31 * p, Math.round(12 - 7 * p), V) : fine(120, 1)),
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
    'Widen the wall in this overhead view. A box fades only when its whole bounding rectangle lies inside the blocked wedge. Watch the two outer boxes at the widest setting.',
    (b, p) => {
      const half = 4 + 26 * p
      const slope = half / (92 - 21)
      const extent = 201 * slope
      return (
        poly(21, 70, 10, 3, W, 90) +
        solid(
          'M92 ' + (70 - half) + 'L222 ' + (70 - extent) + 'V' + (70 + extent) + 'L92 ' + (70 + half) + 'Z',
          D,
        ) +
        rect(92, 70 - half, 8, 2 * half, O, 0) +
        loop(5, (i) => {
          const y = 18 + i * 26
          const hidden = Math.abs(y - 70) + 11 <= (151 - 10 - 21) * slope
          return alpha(b && hidden ? 0.12 : 1, box(151, y, 0.45, C))
        })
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
