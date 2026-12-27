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
  solid,
  sphere,
  wall,
  tiles,
  floor,
  V,
  C,
  G,
  O,
  W,
  B,
  D,
  S,
  R,
  hue,
  type Plates,
} from './ink'
const grass = (x: number, y: number, d: number, c = G) =>
  group(x, y, solid('M-3 0Q-1 -22 ' + d + ' -51Q6 -21 3 0Z', c))
const terrain = (f: (i: number) => number, c = G) =>
  plot(52, (i) => (i === 0 ? [20, 126] : i === 51 ? [220, 126] : [16 + i * 4, f(i)]), c, 2, '#274751')
const bank = (w: number) =>
  solid('M0 140V76Q120 28 240 76V140', '#20617b') +
  loop(60, (i) => dot(i * 4, 76 - 48 * (i / 60) * (1 - i / 60), w * (0.2 + 0.8 * noise(i)), W))
const waves = (t: number, a = 8) =>
  loop(6, (i) =>
    plot(91, (j) => [12 + j * 2.4, 28 + i * 16 + sin(j * 0.21 + t + i * 0.8) * a], i % 2 ? C : '#439dc2', 2),
  )
const mountain = (i: number) => 96 - 64 * Math.exp(-((i - 24) ** 2) / 73)
const plank = (x: number, y: number) => rect(x, y, 42, 29, V) + rect(x + 5, y + 5, 32, 19, D)
const winding = (v: number) => plot(80, (i) => [20 + i * 2.52, 69 + 29 * sin(i * 0.112 + v)], V, 22)
export const terrainPlates: Plates = {
  61: pic(
    'Reusable wall kit',
    'Snapped facade',
    'The window, panel and doorway span equal widths. Swap the entrance with any lower panel. Check that the joints still meet the same grid lines.',
    (b, p) => {
      const door = Math.round(3 * p)
      return (
        (b
          ? rect(20, 21, 200, 101, D, 1) +
            loop(4, (j) => rect(21 + j * 50, 16, 48, 7, V)) +
            line(12, 122, 228, 122, S, 3)
          : '') +
        loop(b ? 8 : 3, (i) => {
          const index = !b ? i : i < 4 ? (i % 2) * 2 : i - 4 === door ? 1 : 0
          const front =
            index === 0
              ? plank(3, 10) + path('M12 30L36 18', S, 3)
              : index === 1
                ? path('M9 49V24A15 15 0 0 1 39 24V49Z', O, 3, B) + dot(33, 34, 2.4, O)
                : rect(8, 8, 32, 28, D, 1) +
                  rect(11, 11, 26, 22, C, 1) +
                  path('M24 10V34M10 22H37', D, 2) +
                  rect(7, 35, 34, 4, V)
          return group(
            b ? 21 + (i % 4) * 50 : 25 + i * 71,
            b ? 23 + Math.floor(i / 4) * 50 : 45,
            rect(0, 0, 48, 48, S) +
              front +
              (b ? '' : path('M0 56V63M0 60H48M48 56V63', C, 1.7) + text(24, 74, '1 bay', W, 11)),
          )
        }) +
        (b ? arrow(46 + door * 50, 137, 46 + door * 50, 117, O, 2.7) : '')
      )
    },
    'Entrance position',
    (p) => 'Slot ' + (1 + Math.round(3 * p)),
  ),
  62: pic(
    'Painted vertices',
    'Interpolated weight',
    'The green influence spreads from one painted corner across the triangle.',
    (b, p) =>
      loop(51, (i) =>
        line(
          120 - 1.6 * i,
          19 + 1.9 * i,
          120 + 1.6 * i,
          19 + 1.9 * i,
          b ? hue(267 - 126 * (1 - i / 50) * p) : D,
          2.4,
        ),
      ) +
      dot(120, 19, 6, hue(267 - 126 * p)) +
      dot(40, 114, 6, hue(267)) +
      dot(200, 114, 6, hue(267)),
    'Paint weight',
  ),
  63: pic(
    'Moves with the block',
    'Locked to the world',
    'Follow the gold stripe. At left it rides with the bolts. At right it stays under the fixed pointer as the block slides past. Narrow stripes may enter or leave either side.',
    (b, p) => {
      const x = 26 + 84 * p,
        w = 104
      const ref = b ? 120 : x + 52
      return (
        loop(11, (i) => line(20 + i * 20, 24, 20 + i * 20, 120, '#464d6e', 1.25)) +
        rect(14, 101, 212, 15, D, 2) +
        path('M17 105H223', S, 2) +
        rect(x, 39, w, 64, '#3f5676', 3) +
        loop(11, (i) => {
          const center = ref + (i - 5) * 20
          const left = Math.max(x, center - 4),
            right = Math.min(x + w, center + 4)
          return right > left ? rect(left, 41, right - left, 60, i === 5 ? O : C, 0) : ''
        }) +
        loop(
          4,
          (i) =>
            dot(x + (i % 2 ? 96 : 8), i < 2 ? 48 : 95, 3.8, B) +
            dot(x + (i % 2 ? 96 : 8), i < 2 ? 48 : 95, 1.5, W),
        ) +
        arrow(120, 12, 120, 35, O, 3) +
        line(x + 51, 112, x + 51, 129, W, 2) +
        line(77, 124, 161, 124, S, 2) +
        dot(x + 51, 124, 4, W)
      )
    },
    'Block position',
  ),
  64: pic(
    'Uniform stamps',
    'Jittered stamps',
    'Each cell shifts, scales and rotates its patch independently to break repetition.',
    (b, p) =>
      grid(6, 3, (x, y, i) =>
        group(
          33 + 35 * x + (b ? 15 * p * (noise(i) - 0.5) : 0),
          35 + y * 35,
          oval(0, 0, 12, 6, G) + dot(7, 6, 4, C),
          b ? 1 + p * (0.54 * noise(4 * i) - 0.4) : 1,
          b ? p * noise(i + 2) * 360 : 0,
        ),
      ),
    'Jitter',
  ),
  65: pic(
    'Candidate points',
    'Path exclusion',
    'Only stones outside the protected strip survive. Widen it to clear a route.',
    (b, p) =>
      path('M12 109L228 31', D, 10 + p * 38) +
      loop(95, (i) => {
        const x = 18 + noise(i) * 204,
          y = 16 + noise(i + 99) * 108
        return b && Math.abs(y - 113 + x * 0.36) < 12 + p * 19 ? '' : poly(x, y, 2 + noise(i + 25) * 4, 5, S)
      }),
    'Path width',
  ),
  66: pic(
    'Pinned roots',
    'Wind gust',
    'Blade tips travel together while the base stays attached to the soil.',
    (b, p) =>
      floor +
      loop(14, (i) => grass(23 + i * 14, 115, b ? 38 * p * (0.8 + 0.4 * sin(i * 0.5)) : 0, i % 3 ? G : C)),
    'Wind',
  ),
  67: pic(
    'Undisturbed grass',
    'Local bending',
    'Only plants within reach of the moving character bend away.',
    (b, p) => {
      const x = 47 + p * 146
      return (
        floor +
        loop(16, (i) => {
          const dx = 21 + i * 13 - x
          return grass(x + dx, 115, b ? Math.sign(dx) * Math.max(0, 49 - Math.abs(dx)) : 0)
        }) +
        actor(x, 115, 1.3)
      )
    },
    'Walker position',
  ),
  68: pic(
    'Weights in RGB',
    'Grass, dirt and stone',
    'Red selects dirt, green selects grass and blue selects stone. The boundaries blend adjacent materials.',
    (b) =>
      tiles(
        24,
        13,
        (x, y) => {
          const a = Math.max(0, Math.min(1, (x + sin(y) * 2 - 7) / 3)),
            d = Math.max(0, Math.min(1, (x - 15 + cos(y) * 2) / 3))
          return (
            'rgb(' +
            (b
              ? [172 - 89 * a + 42 * d, 108 + 73 * a - 54 * d, 60 + 27 * a + 62 * d]
              : [255 * (1 - a), 255 * (a - d), 255 * d]
            ).join(',') +
            ')'
          )
        },
        0,
      ),
  ),
  69: pic(
    'Slope relative to level',
    'Snow on accepted faces',
    'Compare the turquoise and amber segments. As the cutoff rises, flatter areas qualify first. The same turquoise segments receive snow on the right.',
    (b, p) => {
      const limit = 3 + 55 * p
      const y = (i: number) => mountain(i) - 0.6
      return (
        terrain(mountain, S) +
        loop(49, (i) => {
          const x = 20 + i * 4
          const isFlat = (Math.atan(Math.abs(y(i + 2) - y(i + 1)) / 4) * 180) / pi <= limit
          return line(
            x,
            y(i + 1),
            x + 4,
            y(i + 2),
            b ? (isFlat ? W : S) : isFlat ? C : O,
            b && isFlat ? 6 : 3,
          )
        }) +
        (b
          ? loop(3, (i) => tree(30 + i * 12, 95, 0.29, G))
          : group(
              116,
              109,
              line(0, 0, 54, 0, S, 1.5) +
                line(0, 0, 50 * cos((limit * pi) / 180), -50 * sin((limit * pi) / 180), O, 2) +
                dot(0, 0, 3, W) +
                text(-21, 4, Math.round(limit) + '°', W, 13),
            ))
      )
    },
    'Slope limit',
    (p) => Math.round(3 + 55 * p) + '°',
  ),
  70: pic(
    'Brightness along the cut',
    'Height above the base',
    'Match the numbered samples between views. White stores a larger value. Raising the vertical scale lifts the summit farther than the dark foothills.',
    (b, p) => {
      const value = (i: number) => (108 - mountain(i)) / 76
      const y = (i: number) => 106 - 74 * p * value(i)
      const cut = b
        ? terrain(y, G) + line(20, 108, 220, 108, S, 1.4)
        : loop(50, (i) => rect(20 + i * 4, 29, 4.1, 74, color(value(i + 1)), 0)) +
          line(20, 68, 220, 68, O, 1.5)
      return (
        cut +
        loop(3, (j) => {
          const i = [8, 24, 37][j],
            x = 16 + 4 * i,
            yy = b ? y(i) : 68
          return (
            line(x, yy, x, 120, O, 1.5) +
            dot(x, yy, 4.2, O) +
            dot(x, yy, 1.7, B) +
            dot(x, 122, 9, B) +
            text(x, 126, j + 1, W, 12)
          )
        })
      )
    },
    'Vertical scale',
  ),
  71: pic(
    'Restart per tile',
    'Sample across joins',
    'Read each strip and the graph above it together. In local space, the pattern restarts at each divider. World coordinates preserve the value on both sides of the join.',
    (b, p) => {
      const sample = (j: number) =>
        0.5 + 0.32 * sin(j * (1 + 2 * p) * 0.045) + 0.13 * sin(j * (1 + 2 * p) * 0.105)
      return loop(3, (i) =>
        group(
          15 + i * 70,
          0,
          rect(0, 18, 70, 68, D, 0) +
            loop(35, (j) => rect(2 * j, 93, 2.25, 24, hue(185, 13 + 70 * sample((b ? 35 * i : 0) + j)), 0)) +
            plot(36, (j) => [j * 2, 83 - 64 * sample((b ? 35 * i : 0) + j)], C, 2.4) +
            line(0, 16, 0, 121, S, 1.3) +
            (i === 0
              ? ''
              : dot(0, 83 - 64 * sample(b ? 35 * i : 35), 4, O) +
                dot(0, 83 - 64 * sample(b ? 35 * i : 0), 3.7, W, 1.4)),
        ),
      )
    },
    'Noise frequency',
    (p) => (1 + 2 * p).toFixed(1) + '×',
  ),
  72: pic(
    'Repeated tile',
    'Stochastic sampling',
    'Vary the offsets and rotations of the repeated stone cluster. Watch the rows break up while the three stones remain recognizable.',
    (b, p) =>
      grid(6, 3, (x, y, i) =>
        group(
          x * 35 + 33 + (b ? p * (noise(37 + i) - 0.5) * 12 : 0),
          y * 35 + 35 + (b ? p * (noise(88 + i) - 0.5) * 12 : 0),
          oval(-5, 0, 8, 5, S) + oval(7, -7, 4, 3, W) + dot(6, 8, 3, V),
          1,
          b ? 360 * noise(i) * p : 0,
        ),
      ),
    'Patch variation',
  ),
  73: pic(
    'Repeated grass clump',
    'Large-scale tint field',
    'Watch the straw-colored patches cross several clumps. The small leaves still repeat at the same intervals. Color alone cannot hide every repeated shape.',
    (b, p) => {
      const tint = (i: number, j: number) => (b ? p * (0.5 + 0.5 * cos(0.7 * i + 0.94 * j)) : 0)
      return grid(10, 4, (i, j) => {
        const t = tint(i, j)
        const color = hue(145 - 109 * t, 36 + 21 * t)
        return group(
          21 + 22 * i,
          36 + 27 * j,
          rect(-11, -20, 22.3, 27, '#153f40', 0) +
            alpha(0.34, rect(-11, -20, 22.3, 27, color, 0)) +
            solid('M-3 5Q-4 -5 -10 -10Q-2 -8 0 1Q-1 -9 3 -18Q6 -8 2 3Q4 -6 10 -7Q6 -1 4 5Z', color) +
            path('M0 4L2 -7M-2 2L-5 -3', hue(130 - 90 * t, 74), 1.3),
        )
      })
    },
    'Variation',
  ),
  74: pic(
    'Corner seam',
    'Wrapped weld',
    'Extend the weld from the left face. Its supporting strip turns at the corner and carries the same spacing onto the right face.',
    (b, p) =>
      box(120, 68, 2.35) +
      (b ? loop(Math.round(19 * p), (i) => oval(75 + i * 5, 88 - Math.abs(9 - i) * 2.5, 4, 3, O)) : ''),
    'Weld length',
  ),
  75: pic(
    'Virtual pages',
    'Resident tiles',
    'Shift the requested pages. The same four cache slots now hold different virtual addresses. This sketch assumes every request has finished loading.',
    (b, p) => {
      const column = Math.round(5 * p)
      const pages = [0, 1, 3, 2].map((offset, i) => i * 6 + ((column + offset) % 6))
      return b
        ? grid(
            2,
            2,
            (x, y, i) =>
              rect(79 + x * 42, 29 + y * 42, 39, 39, V) + text(99 + x * 42, 52 + y * 42, pages[i], B),
          )
        : grid(
            6,
            4,
            (x, y, i) =>
              rect(30 + x * 30, 14 + y * 28, 28, 26, pages.includes(i) ? V : D) +
              text(44 + x * 30, 31 + y * 28, i),
          )
    },
    'Page selection',
  ),
  76: pic(
    'Before impact',
    'Updated ground and contact',
    'Follow the wheel down into the crater. The dashed line preserves the old height. A stale collision mesh would leave the wheel floating at that level.',
    (b, p) => {
      const f = (i: number) =>
        66 +
        (b
          ? p * (48 * Math.exp(-((i - 25) ** 2) / 132) - 13 * Math.exp(-((Math.abs(i - 25) - 17) ** 2) / 9))
          : 0)
      const y = f(25)
      return (
        terrain(f, O) +
        loop(50, (i) => line(20 + i * 4, f(i + 1) + 4, 24 + i * 4, f(i + 2) + 4, '#60463a', 4)) +
        loop(20, (i) => rect(20 + 10 * i, 65, 6, 2, S, 0)) +
        group(
          116,
          y - 19,
          dot(0, 0, 19, B) +
            dot(0, 0, 16, S, 3) +
            dot(0, 0, 10, C) +
            dot(0, 0, 5, D) +
            loop(6, (i) => dot(8 * cos((pi * i) / 3), 8 * sin((pi * i) / 3), 1.5, B)),
        ) +
        dot(116, y, 3.4, O) +
        (b && p > 0.12 ? arrow(141, 65, 141, y, O, 2.2) : '') +
        (b && p > 0.2 ? alpha(0.44, dot(116, 47, 19, W, 1.4)) : '')
      )
    },
    'Crater depth',
  ),
  77: pic(
    'Control points',
    'Road along spline',
    'The ribbon turns with the path. Short dashes follow the tangent instead of a fixed world axis.',
    (b, p) => {
      const y = (i: number) => 70 + 39 * p * sin(i * 0.08)
      return (
        (b
          ? plot(81, (i) => [20 + 2.5 * i, y(i)], S, 27) +
            loop(14, (i) => line(20 + i * 15, y(i * 6), 26 + i * 15, y(i * 6 + 2), W, 2))
          : plot(81, (i) => [20 + 2.5 * i, y(i)], V)) + loop(5, (i) => dot(20 + 50 * i, y(20 * i), 4, O))
      )
    },
    'Bend',
  ),
  78: pic(
    'Placement rules',
    'Generated clearing',
    'The seed changes where the trees grow. Their roots stay clear of the winding route.',
    (b, p) =>
      winding(0) +
      loop(49, (i) => {
        const x = 20 + noise(i + Math.round(p * 20)) * 199,
          y = 24 + noise(i + 92) * 100
        return Math.abs(y - 69 - 29 * sin((x - 20) * 0.044)) > 26
          ? b
            ? tree(x, y, 0.55)
            : dot(x, y, 3, G)
          : ''
      }) +
      gem(215, 86, 0.57, O),
    'Seed',
  ),
  79: pic(
    'Shared tree mesh',
    'Instance transforms',
    'One tree appears at many scales and positions with individual tints.',
    (b) =>
      b
        ? loop(21, (i) => tree(21 + noise(i) * 190, 60 + i * 3, 0.5 + 0.62 * noise(i + 6), i % 2 ? G : C))
        : tree(120, 125, 2.5),
  ),
  80: pic(
    'Branch geometry from above',
    'Flat substitute from above',
    'Orbit the camera at the bottom. The original crown stays fixed. The thin green card turns to keep its front perpendicular to the gold viewing ray.',
    (b, p) => {
      const a = (p - 0.5) * 1.95
      const target = b
        ? group(
            0,
            0,
            rect(-41, -4, 82, 8, G, 2) + rect(-41, 1, 82, 3, C, 1) + line(-27, -9, 27, -9, S, 1),
            1,
            (-a * 180) / pi,
          )
        : loop(7, (i) =>
            group(
              0,
              0,
              line(0, 0, 0, -29, O, 2) +
                oval(0, -27, 9, 16, i % 2 ? G : '#57ab80') +
                line(0, -16, 0, -38, '#1d6b62', 1.5),
              1,
              (i * 360) / 7,
            ),
          ) + dot(0, 0, 7, '#cd7745')
      return group(
        120,
        51,
        plot(61, (i) => [74 * sin((i - 30) * 0.0325), 74 * cos((i - 30) * 0.0325)], S, 1.2) +
          group(
            0,
            0,
            solid('M0 73L-38 0H38Z', '#f4bd5120') +
              arrow(0, 68, 0, 9, O, 2.3) +
              rect(-10, 68, 20, 12, C, 2) +
              solid('M-6 68L-9 61H9L6 68Z', S),
            1,
            (-a * 180) / pi,
          ) +
          target,
      )
    },
    'Camera orbit',
    (p) => Math.round(((p - 0.5) * 1.95 * 180) / pi) + '°',
  ),
  81: pic(
    'Four branch origins',
    'Rotate around each origin',
    'The dashed positions show the rest pose. Rotate the branches. Their tips sweep arcs while the gold sockets stay pinned to the trunk.',
    (b, p) => {
      const angle = b ? 38 * p : 0
      return (
        rect(113, 12, 14, 113, '#956147', 5) +
        rect(117, 15, 4, 106, O, 2) +
        loop(4, (i) =>
          group(
            120,
            25 + 23 * i,
            group(
              0,
              0,
              (b
                ? loop(7, (j) => rect(8 * j + 5, -1, 4, 2, S, 0)) +
                  plot(
                    12,
                    (j) => [55 * cos((angle * j * pi) / 1980), 55 * sin((angle * j * pi) / 1980)],
                    O,
                    1.4,
                  )
                : '') +
                group(
                  0,
                  0,
                  line(0, 0, 55, 0, '#52b69c', 4) +
                    loop(4, (j) => group(15 + j * 10, 0, oval(4, -5, 9, 4, G), 1, -25)) +
                    dot(55, 0, 3.5, W),
                  1,
                  angle,
                ) +
                dot(0, 0, 5, O) +
                dot(0, 0, 2, B),
              1,
              i % 2 ? 180 : 0,
            ),
          ),
        )
      )
    },
    'Branch rotation',
    (p) => Math.round(38 * p) + '°',
  ),
  82: pic(
    'Frames × vertices',
    'Decoded vertex motion',
    'The highlighted texture row stores one frame. Each column gives the offset of one vertex.',
    (b, p) => {
      const f = Math.floor(p * 7)
      return b
        ? loop(9, (i) =>
            gem(24 + 24 * i, 103 - 69 * Math.abs(sin(f * 0.47 + i * 0.3)), 0.49, hue(i * 25 + f * 10)),
          )
        : tiles(9, 8, (x, y) => hue(x * 25 + y * 10, y === f ? 67 : 26))
    },
    'Frame',
  ),
  84: pic(
    'Dry paving',
    'A mask reveals wet stone',
    'Increase Coverage. Look at the outlined tile while the blue wetness mask spreads outward. The tile changes only when the boundary reaches it. The joints never move.',
    (b, p) => {
      const radius = b ? p * 5.25 : 0
      const wet = (x: number, y: number) =>
        Math.min(1, Math.max(0, (radius - Math.hypot(x - 4, y - 2)) / 0.76))
      return (
        grid(9, 5, (x, y, i) => {
          const left = 21 + x * 22,
            top = 10 + y * 21,
            m = wet(x, y)
          return (
            rect(left, top, 20, 19, color(0.32 + 0.19 * noise(i)), 2) +
            alpha(
              m,
              rect(left, top, 20, 19, '#15677f', 2) + line(left + 4, top + 6, left + 13, top + 3, C, 1.4),
            )
          )
        }) +
        path('M174 51H196V72H174Z', O, 1.8) +
        text(120, 130, 'Selected tile · ' + Math.round(wet(7, 2) * 100) + '% wet', O, 10)
      )
    },
    'Coverage',
  ),
  85: pic(
    'Uniform color mix',
    'Height threshold',
    'Follow the numbered stones. Uniform mixing tints every stone at once. The rising sediment buries the lower crown before the taller one. Only the right panel uses the height of each stone.',
    (b, p) => {
      const top = 113 - p * 86
      const mineral = loop(7, (i) => {
        const x = 22 + 28 * i,
          y = [47, 79, 61, 72, 35, 48, 66][i]
        return (
          rect(x, y, 25, 113 - y, S, 4) +
          rect(x + 1, y + 1, 23, 5, '#b3c9df', 3) +
          line(x + 21, y + 9, x + 21, 109, '#56618b', 2)
        )
      })
      return (
        rect(18, 26, 204, 88, B, 3) +
        mineral +
        (b
          ? rect(18, top, 204, p * 86, '#ab6544', 0) + line(18, top, 222, top, O, 1.7)
          : alpha(p, rect(18, 26, 204, 88, '#ab6544'))) +
        text(62, 17, '1 · Low', W, 10) +
        text(147, 17, '2 · High', W, 10) +
        text(62, 103, '1', W, 11) +
        text(147, 103, '2', W, 11) +
        text(
          120,
          131,
          b
            ? top <= 35
              ? 'Both buried'
              : top <= 79
                ? 'Only 2 exposed'
                : 'Both exposed'
            : 'Same tint everywhere',
          b ? O : W,
          10,
        )
      )
    },
    'Mud level',
  ),
  86: pic(
    'Input coordinates',
    'Warped coordinates',
    'The sampling grid bends before the texture is read. More displacement stretches the cells.',
    (b, p) =>
      loop(
        11,
        (i) =>
          plot(33, (j) => [20 + 20 * i + (b ? 13 * p * sin(i * 0.7 + j * 0.26) : 0), 20 + j * 3], C, 1.5) +
          plot(
            33,
            (j) => [20 + j * 6.25, 20 + i * 9.6 + (b ? 14 * p * sin(j * 0.26 + i * 0.73) : 0)],
            V,
            1.5,
          ),
      ),
    'Displacement',
  ),
  87: pic(
    'Circular threshold',
    'Noisy threshold',
    'The irregularity is confined to the boundary. The inner area stays solid.',
    (b, p) =>
      plot(
        121,
        (i) => {
          const a = (i * pi) / 60,
            r = 43 + (b ? p * (7 * sin(13 * a) + 6 * cos(21 * a) + 4 * sin(33 * a)) : 0)
          return [120 + r * cos(a), 70 + r * sin(a)]
        },
        O,
        3,
        D,
      ),
    'Amplitude',
  ),
  88: pic(
    'Dry, rough stone',
    'Darkened, glossy patches',
    'Compare the reflections of the same pale sky. A wet tile is darker between highlights, but the strip of light is narrower and brighter. Increasing coverage changes which stones receive both effects.',
    (b, p) => {
      let wetCount = 0
      const ground = grid(5, 3, (x, y, i) => {
        const wet = b && noise(i) < p
        if (wet) wetCount++
        const left = 17 + x * 42,
          top = 11 + y * 33
        return (
          rect(left, top, 39, 30, wet ? '#273555' : color(0.35 + 0.14 * noise(i)), 4) +
          line(left + 3, top + 3, left + 36, top + 3, wet ? '#536581' : '#94a0bd', 1) +
          alpha(
            wet ? 0.93 : 0.22,
            soft(wet ? 0.35 : 3.1, line(left + 6, top + 20, left + 32, top + 12, wet ? C : W, wet ? 2.2 : 7)),
          ) +
          (wet ? line(left + 19, top + 16, left + 29, top + 13, W, 1.5) : '')
        )
      })
      return ground + text(120, 128, wetCount + ' / 15 stones wet', wetCount ? C : W, 11)
    },
    'Rain coverage',
  ),
  89: pic(
    'Projection volume',
    'Paint on receiver',
    'Slide the projector over the wall. The painted mark crosses the mortar joints while the brick positions stay fixed.',
    (b, p) => {
      const x = 72 + 96 * p
      return (
        wall(26, 14, 188, 112) +
        (b
          ? group(x, 70, poly(0, 0, 34, 8, R) + path('M-17 0H17', W, 9))
          : group(x, 70, path('M-44 -44H44V44H-44Z', R, 3) + arrow(-58, 38, 0, 0, O)))
      )
    },
    'Projector position',
  ),
  90: pic(
    'Facing the surface',
    'Tilt the ray',
    'The vertical line is the surface normal. Measure the incoming angle from it. At grazing angles a much larger fraction reflects above the surface. The percentages use a Fresnel approximation for water and assume no absorption.',
    (b, p) => {
      const degrees = b ? Math.round(p * 85) : 0,
        theta = (degrees * pi) / 180
      const reflect = 0.02 + 0.98 * (1 - cos(theta)) ** 5
      const share = Math.round(100 * reflect)
      const x = 54 * sin(theta),
        y = 54 * cos(theta)
      return (
        rect(12, 75, 216, 51, '#174559') +
        line(12, 75, 228, 75, C, 1.5) +
        line(120, 8, 120, 125, S, 1) +
        arrow(120 - x, 75 - y, 120, 75, O, 2) +
        arrow(120, 75, 120 + x, 75 - y, O, 1 + 5 * reflect) +
        arrow(120, 75, 120 + 37 * Math.tan(Math.asin(sin(theta) / 1.33)), 112, C, 1 + 4 * (1 - reflect)) +
        text(44, 23, degrees + '° in', W, 11) +
        text(189, 23, share + '% back', O, 10) +
        text(61, 106, 100 - share + '% enters', C, 10)
      )
    },
    'Incidence angle',
    (p) => Math.round(p * 85) + '°',
  ),
  91: pic(
    'Uniform finish',
    'Scuffed strip',
    'Increase roughness inside the scratched strip. The reflection broadens and loses intensity there while both ends stay sharp.',
    (b, p) =>
      rect(20, 25, 200, 90, S) +
      line(24, 70, 90, 70, W, 5) +
      line(150, 70, 216, 70, W, 5) +
      (b
        ? alpha(1 - 0.6 * p, soft(8 * p, rect(87, 67.5 - 18 * p, 66, 5 + 36 * p, W))) +
          alpha(
            p,
            loop(12, (i) => line(86 + 5 * i, 96, 98 + 5 * i, 46, D, 1)),
          )
        : line(90, 70, 150, 70, W, 5)),
    'Scuff roughness',
  ),
  92: pic(
    'Hard water edge',
    'Soft intersection',
    'At the shoreline the depth gap is zero. The marked column has a 10 cm gap. Increase the fade distance to 20 cm and that column contributes half the water color. At zero distance this model skips the fade.',
    (b, p) => {
      const dist = b ? Math.round(40 * p) : 0
      const opacity = (gap: number) => (dist ? Math.min(1, gap / dist) : 1)
      return (
        solid('M13 21L225 114H13Z', '#535f88') +
        loop(140, (i) => alpha(opacity((i * 40) / 139), rect(85 + i, 53, 1.1, (61 * i) / 139, C, 0))) +
        line(85, 53, 225, 53, C, 1.5) +
        line(120, 52, 120, 68, W, 2) +
        line(115, 52, 125, 52, W, 1.4) +
        line(115, 68, 125, 68, W, 1.4) +
        arrow(151, 33, 125, 52, W, 1.4) +
        text(172, 29, '10 cm', W, 11) +
        text(55, 97, 'Rock', W, 11) +
        text(120, 133, 'Water at marker · ' + Math.round(100 * opacity(10)) + '%', C, 10)
      )
    },
    'Fade distance',
    (p) => Math.round(40 * p) + ' cm',
  ),
  93: pic(
    'Red and green channels',
    'Decoded flow',
    'Raise the flow speed from still water. Red encodes the horizontal component and green the vertical. Longer arrows indicate faster flow.',
    (b, p) =>
      grid(10, 5, (i, j) => {
        const x = i - 4.5,
          y = j - 2
        return b
          ? dot(120 + x * 21, 70 + y * 22, 1.3, C) +
              arrow(120 + x * 21, 70 + y * 22, 120 + x * 21 - y * 5 * p, 70 + y * 22 + x * 2.7 * p, C, 1.5)
          : rect(
              17 + i * 21,
              16 + j * 22,
              20,
              21,
              'rgb(' + (128 - y * 58 * p) + ',' + (128 + x * 26 * p) + ',90)',
            )
      }),
    'Flow speed',
  ),
  94: pic(
    'Level surface',
    'Ripple normals',
    'Small lighting directions rock back and forth while every sample stays on the same flat waterline.',
    (b, p) =>
      line(16, 87, 224, 87, C) +
      loop(17, (i) => arrow(24 + 12 * i, 86, 24 + 12 * i + (b ? 18 * sin(i * 0.78 + p * 6) : 0), 53, W, 1.5)),
    'Wave phase',
  ),
  95: pic(
    'Same medium',
    'Higher index below',
    'Follow the turquoise ray to its floor mark. The dotted line keeps the original direction. Increase the refractive index below the surface. The transmitted ray turns toward the vertical normal and the two floor marks separate.',
    (b, p) => {
      const index = 1 + (b ? 1.2 * p : 0),
        angle = Math.asin(sin(pi / 4) / index)
      const x = 110 + 55 * Math.tan(angle)
      return (
        rect(12, 66, 216, 58, '#214762') +
        line(12, 66, 228, 66, C, 1.4) +
        line(110, 9, 110, 121, S, 1.3) +
        arrow(56, 12, 110, 66, O, 2.4) +
        loop(9, (i) => line(110 + 6 * i, 66 + 6 * i, 113 + 6 * i, 69 + 6 * i, W, 1.5)) +
        line(22, 121, 217, 121, S) +
        dot(165, 121, 3, W) +
        arrow(110, 66, x, 121, C, 2) +
        dot(x, 121, 3, C) +
        text(163, 25, 'Air · 45°', O, 11) +
        text(59, 95, 'n = ' + index.toFixed(2), W, 11) +
        text(59, 110, Math.round((angle * 180) / pi) + '° out', C, 10)
      )
    },
    'Index contrast',
    (p) => 'n ' + (1 + p * 1.2).toFixed(2),
  ),
  96: pic(
    'Object in view',
    'Missing screen data',
    'Pan the white frame down. As the tree leaves the view, its reflection loses the matching pixels even though the water stays in view.',
    (b, p) => {
      const top = 7 + (b ? 41 * p : 0)
      const visible = Math.max(0, 42 - top)
      return (
        rect(15, 54, 210, 82, '#21495e') +
        line(15, 54, 225, 54, C) +
        oval(120, 42, 44, 4, '#466463') +
        tree(120, 42, 0.66) +
        alpha(0.7, group(120, 66, tree(0, 0, 0.66), 1, 180)) +
        rect(80, 66 + visible, 80, 33, '#21495e', 0) +
        alpha(0.67, rect(15, 0, 210, top, B, 0) + rect(15, top + 88, 210, 140 - top - 88, B, 0)) +
        path('M25 ' + top + 'h190v88h-190Z', W, 1.5)
      )
    },
    'Pan',
  ),
  97: pic(
    'Broad slopes',
    'Added microstructure',
    'Each turquoise arrow starts on the same broad wave. The gold lines preserve the original normals for comparison. Add fine detail and watch the arrows tilt locally without moving their bases.',
    (b, p) => {
      const curve = (u: number) => 84 + 14 * sin(u * 0.057)
      return (
        plot(101, (i) => [20 + i * 2, curve(i * 2)], S, 2) +
        loop(14, (i) => {
          const u = i * 15,
            x = 20 + u,
            y = curve(u)
          const base = Math.atan(14 * 0.057 * cos(u * 0.057))
          const t = base + (b ? p * 0.46 * sin(2.4 * i) : 0)
          return (
            line(x, y, x + 25 * sin(base), y - 25 * cos(base), O, 1.8) +
            arrow(x, y, x + 19 * sin(t), y - 19 * cos(t), C, 1.8) +
            dot(x, y, 1.65, W)
          )
        }) +
        text(120, 16, b ? 'Fine tilt over the base' : 'Base normals', W, 10) +
        text(120, 126, 'Same surface profile', W, 10)
      )
    },
    'Detail',
  ),
  98: pic(
    'Capture time',
    'After the move',
    'The object moves but its cached reflection keeps the original position until a new capture.',
    (b, p) =>
      line(15, 77, 225, 77, S) +
      box(b ? 74 + 108 * p : 74, 51, 1.06, O) +
      alpha(0.4, '<g transform="translate(0 154) scale(1 -1)">' + box(74, 51, 1.06, O) + '</g>'),
    'Object travel',
  ),
  99: pic(
    'Probe volumes',
    'Blended reflection',
    'Follow the white marker across the two probe volumes. The sphere blends room colors only where the boxes overlap.',
    (b, p) => {
      const x = 50 + 140 * p
      const weight = Math.max(0, Math.min(1, (x - 90) / 60))
      const mix =
        'rgb(' + (255 - 169 * weight) + ', ' + (190 + 32 * weight) + ', ' + (102 + 114 * weight) + ')'
      return (
        rect(15, 17, 105, 106, '#623a2e', 0) +
        rect(120, 17, 105, 106, '#253f69', 0) +
        gem(39, 44, 0.64, O) +
        gem(199, 44, 0.64, C) +
        (b
          ? sphere(x, 86, 29, mix)
          : path('M20 24H150V111H20Z', O, 2) +
            path('M90 30H220V117H90Z', C, 2) +
            alpha(0.16, rect(90, 30, 60, 81, W, 0)) +
            line(50, 86, 190, 86, W, 1) +
            dot(x, 86, 6, W))
      )
    },
    'Object position',
  ),
  100: pic(
    'Six face images',
    'View from above',
    'Turn the ray along the horizon. Each time it passes a corner the lookup continues on the next face. Looking up or down would reach the other two faces.',
    (b, p) => {
      const yaw = p * 3
      const face = Math.round(yaw)
      const u = Math.tan(((yaw - face) * pi) / 2)
      const names = ['−X', '+Z', '+X', '−Z', '+Y', '−Y']
      if (b) {
        const x = 120 + [-1, u, 1, -u][face] * 47
        const y = 70 + [-u, -1, u, 1][face] * 47
        return (
          rect(73, 23, 94, 94, D, 0) +
          loop(
            4,
            (i) =>
              group(120, 70, line(-47, -47, -47, 47, face === i ? O : S, 4), 1, i * 90) +
              text([56, 120, 184, 120][i], [74, 14, 74, 134][i], names[i], i === face ? O : W),
          ) +
          arrow(120, 70, x, y, O) +
          dot(120, 70, 3, W)
        )
      }
      return loop(6, (i) => {
        const x = [33, 77, 121, 165, 77, 77][i],
          y = [49, 49, 49, 49, 5, 93][i]
        return (
          rect(x, y, 42, 42, i === face ? O : i % 2 ? V : C) +
          text(x + 21, y + 16, names[i], B) +
          (i === face ? dot(x + 21 + u * 20, y + 26, 3, B) : '')
        )
      })
    },
    'Horizon sweep',
    (p) => Math.round(p * 270) + '°',
  ),
  101: pic(
    'Original view',
    'Mirror plane',
    'Lift the figure above the waterline. The virtual figure moves down by the same amount while the tree stays put. This side view assumes a perfectly flat mirror.',
    (b, p) => {
      const scene = tree(89, 70, 1.3) + actor(154, 70 - 19 * p, 0.79, O)
      return (
        scene +
        rect(8, 70, 224, 68, '#21495e') +
        (b ? alpha(0.62, '<g transform="translate(0 140) scale(1 -1)">' + scene + '</g>') : '') +
        line(8, 70, 232, 70, C)
      )
    },
    'Jump height',
  ),
  102: pic(
    'Mirror direction',
    'Rough reflection',
    'Rays travel away from the floor into the scene. Roughness spreads their hit points.',
    (b, p) =>
      floor +
      arrow(34, 24, 109, 114, W) +
      loop(11, (i) => arrow(109, 114, 175 + (i - 5) * (b ? p * 9 : 0), 32, C, 1)) +
      line(126, 28, 223, 28, O, 6),
    'Roughness',
  ),
  103: pic(
    'After one meter',
    'After a longer path',
    'This example glass transmits 50% of red, 70% of green and 90% of blue per meter. Extend the path to 2 m. Red reaches one quarter of its starting value, while blue stays at 81%.',
    (b, p) => {
      const d = b ? 1 + 4 * p : 1
      return (
        text(120, 16, d.toFixed(2) + ' m of glass', W, 11) +
        loop(3, (i) => {
          const c = [R, G, '#76baff'][i],
            y = 38 + i * 36,
            amount = [0.5, 0.7, 0.9][i] ** d
          return (
            text(21, y + 4, ['R', 'G', 'B'][i], c, 12) +
            rect(35, y - 7, 141, 14, D, 2) +
            rect(35, y - 7, 141 * amount, 14, c, 2) +
            line(105.5, y - 10, 105.5, y + 10, '#ffffff8a', 1) +
            text(205, y + 4, Math.round(amount * 100) + '%', c, 11)
          )
        })
      )
    },
    'Path length',
    (p) => (1 + 4 * p).toFixed(2) + ' m',
  ),
  104: pic(
    'Unscattered beam',
    'Redirected light',
    'The amber beam heads toward the card. Turquoise arrows leave at the particles. As density increases, more light leaves the direct path and the spot on the card dims. This slice omits light scattered back into the beam.',
    (b, p) => {
      const count = b ? Math.round(p * 11) : 0
      const trans = 0.83 ** count
      return (
        rect(11, 26, 218, 87, '#143047', 5) +
        rect(213, 45, 8, 50, S, 1) +
        loop(count + 1, (i) =>
          alpha(0.83 ** i, line(i ? 21 + i * 15 : 17, 70, i === count ? 213 : 36 + i * 15, 70, O, 4)),
        ) +
        loop(count, (i) => {
          const x = 36 + i * 15,
            y = 70 + (i % 2 ? -1 : 1) * (19 + noise(i) * 20)
          return arrow(x, 70, x + 19, y, C, 1.4) + dot(x, 70, 2.7, W)
        }) +
        alpha(trans, glow(213, 70, 22, O) + rect(211, 64, 7, 12, W)) +
        text(53, 16, 'Lamp →', O, 10) +
        text(202, 16, 'Card', W, 10) +
        text(120, 130, Math.round(100 * trans) + '% direct light left', O, 10)
      )
    },
    'Density',
    (p) => Math.round(p * 11) + ' particles',
  ),
  105: pic(
    'Parallel light',
    'Focused caustics',
    'Steepen the waves and follow each bundle of rays. In this idealized lens model the light concentrates in smaller patches on the bottom.',
    (b, p) =>
      loop(18, (i) => {
        const x = 18 + i * 12,
          y = 36 + 7 * p * cos((i * pi) / 3 + pi / 6),
          target = 48 + 72 * Math.floor(i / 6)
        return line(x, 11, x, y, O, 1) + line(x, y, b ? x + p * (target - x) : x, 110, O, 1)
      }) +
      plot(80, (i) => [18 + 2.65 * i, 36 + 7 * p * cos((i * 2.65 * pi) / 36 + pi / 6)], C) +
      floor +
      (b
        ? alpha(
            p * p,
            loop(3, (i) => glow(48 + i * 72, 110, 20)),
          )
        : ''),
    'Wave steepness',
  ),
  106: pic(
    'Wave crests',
    'Foam threshold',
    'Only the highest parts of the waves turn white. Raising the threshold breaks the foam into smaller streaks.',
    (b, p) =>
      waves(1, 11) +
      (b
        ? grid(90, 6, (x, y) => {
            const d = sin(x * 0.21 + 1 + y * 0.8)
            return d < -0.15 - p * 0.83 ? dot(12 + 2.4 * x, 28 + 16 * y + 11 * d, 2, W) : ''
          })
        : ''),
    'Threshold',
  ),
  107: pic(
    'Hard shoreline',
    'Wet transition',
    'A narrow strip follows the waterline while the sand farther inland stays dry.',
    (b, p) =>
      rect(0, 0, 240, 140, '#d99b59') +
      (b ? path('M0 76Q120 28 240 76', '#825943', 6 + 45 * p) : '') +
      bank(b ? 4 : 0),
    'Wet sand',
  ),
  108: pic(
    'Vertical motion',
    'Gerstner displacement',
    'Horizontal displacement pushes samples toward each crest. Watch the dot spacing tighten.',
    (b, p) => {
      const point = (i: number) => [15 + i * 2.5 + (b ? p * 12 * cos(i * 0.18) : 0), 74 - 27 * sin(i * 0.18)]
      return (
        plot(85, point, C, 3) +
        loop(29, (i) => {
          const [x, y] = point(i * 3)
          return dot(x, y, 2.4, O)
        })
      )
    },
    'Steepness',
  ),
  109: pic(
    'Wave amplitudes',
    'Combined wave height',
    'The long and mid waves build the turquoise swell. Increasing the short-wave amplitude adds the gold chop around that baseline. This is a sum of three waves. The live study uses an inverse FFT.',
    (b, p) => {
      const swell = (i: number) => 70 + 22 * sin(i * 0.1) + 13 * sin(i * 0.25)
      return b
        ? plot(101, (i) => [20 + i * 2, swell(i)], C, 2.5) +
            plot(101, (i) => [20 + i * 2, swell(i) + 9 * p * sin(i * 0.92)], O, 1.6) +
            text(120, 16, 'Swell + chop', W, 10) +
            text(120, 131, 'Distance along the water', W, 10)
        : line(17, 108, 223, 108, S, 1.4) +
            loop(3, (i) => {
              const x = 54 + 66 * i,
                h = [22, 13, 9 * p][i],
                c = i === 2 ? O : C
              return (
                rect(x - 13, 108 - h * 3.1, 26, h * 3.1, c, 2) +
                text(x, 98 - h * 3.1, h.toFixed(1), c, 10) +
                text(x, 125, ['Long', 'Mid', 'Short'][i], W, 10)
              )
            })
    },
    'Short waves',
  ),
  110: pic(
    'Impact',
    'Propagating rings',
    'The disturbance spreads away from the impact point and loses amplitude over time.',
    (b, p) =>
      rect(9, 9, 222, 122, '#153e51', 9) +
      (b
        ? loop(5, (i) =>
            alpha(
              (1 - p * 0.65) * (1 - i * 0.14),
              oval(120, 70, 6 + 93 * p - i * 6, 3 + 47 * p - i * 3, C, 2),
            ),
          )
        : dot(120, 70, 7, W)),
    'Time',
  ),
}
