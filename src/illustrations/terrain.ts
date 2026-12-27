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
    'Three kit pieces',
    'Snapped corridor',
    'Move the entrance along the bottom row. A wall and a doorway swap slots without changing the width of the corridor.',
    (b, p) => {
      const door = Math.round(3 * p)
      const pieces = [plank(0, 6), rect(11, 10, 20, 32, B), rect(9, 8, 24, 18, C)]
      return loop(b ? 8 : 3, (i) => {
        const index = !b ? i : i < 4 ? (i % 2) * 2 : i - 4 === door ? 1 : 0
        return group(
          b ? 33 + (i % 4) * 44 : 33 + i * 66,
          b ? 26 + Math.floor(i / 4) * 44 : 49,
          rect(0, 0, 42, 42, S) + pieces[index],
        )
      })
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
    'Object coordinates',
    'World coordinates',
    'Move the block. The world stripes stay aligned with the grid as the object slides through them.',
    (b, p) => {
      const x = 20 + 105 * p
      return (
        loop(14, (i) => line(15 + i * 16, 14, 15 + i * 16, 126, D)) +
        rect(x, 33, 94, 74, S) +
        loop(5, (i) => rect(x + (b ? (31 - (x % 16)) % 16 : 5) + i * 16, 33, 6, 74, G))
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
    'Surface slope',
    'Snow mask',
    'Snow collects on the summit and low plain. Raising the slope limit also covers steeper flanks.',
    (b, p) =>
      terrain(mountain, S) +
      (b
        ? loop(49, (i) =>
            Math.abs(mountain(i + 2) - mountain(i)) / 2 < 0.4 + p * 6.1
              ? line(20 + i * 4, mountain(i + 1), 24 + i * 4, mountain(i + 2), W, 5)
              : '',
          )
        : ''),
    'Slope limit',
  ),
  70: pic(
    'Height samples',
    'Elevation profile',
    'The bright center of this grayscale strip becomes the highest point in the cross-section.',
    (b, p) =>
      b
        ? terrain((i) => 108 - p * (108 - mountain(i)))
        : loop(50, (i) => rect(20 + i * 4, 40, 4.2, 60, color((108 - mountain(i)) / 76), 0)),
    'Vertical scale',
  ),
  71: pic(
    'Local coordinates',
    'Continuous world noise',
    'Change the frequency of this example signal. Local samples restart at every divider while the world sample continues across all three tiles.',
    (b, p) =>
      loop(3, (i) =>
        group(
          20 + i * 67,
          0,
          plot(
            45,
            (j) => {
              const x = (b ? i * 44 + j : j) * (0.35 + 1.5 * p)
              return [(67 * j) / 44, 69 + 20 * sin(x * 0.12) + 7 * sin(x * 0.31)]
            },
            C,
          ) + line(0, 25, 0, 116, S, 1),
        ),
      ),
    'Noise frequency',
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
    'Uniform repeats',
    'Broad color variation',
    'The blade pattern stays identical. A much larger color pattern crosses tile boundaries.',
    (b, p) =>
      grid(15, 6, (x, y) =>
        group(
          20 + 14 * x,
          28 + 17 * y,
          grass(0, 0, 13, b ? hue(114 + 38 * p * sin(x * 0.45 + y * 0.6)) : G),
          0.28,
        ),
      ),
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
    'Intact ground',
    'Deformed collision surface',
    'The outline drops into the crater and rises at its lip. Collision must follow the new height.',
    (b, p) =>
      terrain(
        (i) =>
          67 +
          (b
            ? p * (52 * Math.exp(-((i - 25) ** 2) / 34) - 10 * Math.exp(-((Math.abs(i - 25) - 11) ** 2) / 8))
            : 0),
        O,
      ),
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
    'Crossed branches',
    'Camera-facing card',
    'The distant substitute keeps a flat rectangular support facing the viewer as the camera moves.',
    (b, p) => {
      const a = (p - 0.5) * 2
      return (
        arrow(120 + 99 * sin(a), 75 + 56 * cos(a), 120, 65, O) +
        group(
          120,
          60,
          b ? rect(-36, -3, 72, 6, G) : loop(5, (i) => group(0, 0, oval(0, 0, 33, 5, G), 1, i * 36)),
          1,
          b ? (-a * 180) / pi : 0,
        )
      )
    },
    'Camera orbit',
  ),
  81: pic(
    'Pivot positions',
    'Local rotations',
    'Each branch turns about its own orange attachment point on the trunk.',
    (b, p) =>
      line(120, 118, 120, 23, S, 8) +
      loop(4, (i) =>
        group(
          120,
          32 + 20 * i,
          group(
            0,
            0,
            line(0, 0, 42, 0, G, 5) + oval(41, 0, 15, 7, G),
            1,
            (i % 2 ? 180 : 0) + (b ? 48 * p : 0),
          ) + dot(0, 0, 4, O),
        ),
      ),
    'Branch rotation',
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
    'Dry surface',
    'Growing blend mask',
    'The blue material replaces the original one as the mask expands across the ground.',
    (b, p) => brighter(b ? p : 0),
    'Coverage',
  ),
  85: pic(
    'Uniform blend',
    'Relief-aware blend',
    'Mud fills low joints first. The tall stones remain visible longer.',
    (b, p) =>
      loop(8, (i) => rect(24 + 24 * i, 46 + 14 * sin(i), 22, 64 - 14 * sin(i), S, 6)) +
      (b ? rect(21, 113 - p * 81, 198, p * 81, '#a76540') : alpha(p, rect(21, 32, 198, 81, '#a76540'))),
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
    'Dry paving',
    'Wet patches',
    'The dark areas gain narrow bright reflections while the dry stone remains rough.',
    (b, p) =>
      grid(
        5,
        3,
        (x, y, i) =>
          rect(18 + x * 41, 18 + y * 35, 39, 33, S, 4) +
          (b && noise(i) < p
            ? rect(18 + x * 41, 18 + y * 35, 39, 33, '#354362', 4) +
              path('M' + (22 + x * 41) + ' ' + (26 + y * 35) + 'l27 -4', C, 2)
            : ''),
      ),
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
    'Near normal',
    'Grazing reflection',
    'The reflected share grows toward a grazing angle while less light enters the water.',
    (b, p) => {
      const a = b ? p * 1.49 : 0.17,
        x = 92 * sin(a),
        y = 55 * cos(a),
        f = 0.04 + 0.96 * (1 - cos(a)) ** 5
      return (
        rect(12, 70, 216, 58, '#21495e') +
        arrow(120 - x, 70 - y, 120, 70, O, 3) +
        arrow(120, 70, 120 + x, 70 - y, O, 1 + 6 * f) +
        arrow(120, 70, 120 + 40 * sin(a), 115, C, 4 * (1 - f))
      )
    },
    'Incidence angle',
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
    'Hard intersection',
    'Depth fade',
    'The cyan water layer fades where the visible depth gap closes at the shore.',
    (b, p) =>
      solid('M15 31L225 118H15Z', S) +
      loop(100, (i) =>
        alpha(b ? Math.min(1, i / (1 + p * 80)) : 1, rect(88 + i * 1.36, 61, 1.42, i * 0.55, C, 0)),
      ),
    'Fade distance',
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
    'Straight sightline',
    'Bent ray',
    'Entering a denser medium turns the ray toward the vertical normal. The apparent bottom position moves.',
    (b, p) =>
      rect(12, 66, 216, 60, '#235073') +
      line(111, 12, 111, 125, S, 1) +
      arrow(46, 19, 111, 66, O) +
      arrow(111, 66, 111 + 68 * (b ? 1 / (1 + 2 * p) : 1), 116, C),
    'Index contrast',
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
    'Large waves',
    'Microstructure',
    'Fine normals add a second scale of variation on top of the broad wave direction.',
    (b, p) =>
      loop(36, (i) => {
        const x = 15 + 6 * i,
          y = 81 + 16 * sin(i * 0.26)
        return line(x, y, x + 12 * cos(i * 0.26) + (b ? p * 11 * sin(i * 2.4) : 0), y - 23, C, 2)
      }),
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
    'Shallow path',
    'Adjustable path',
    'The red channel loses energy faster along this path. More blue survives at depth.',
    (b, p) =>
      rect(10, 8, 220, 124, '#163a53') +
      loop(3, (i) =>
        loop(40, (j) =>
          alpha(
            Math.exp(-j * (b ? 0.1 + 0.9 * p : 0.1) * [0.12, 0.052, 0.02][i]),
            rect(19 + j * 5, 30 + i * 32, 5.1, 13, [R, G, '#76baff'][i], 0),
          ),
        ),
      ),
    'Path length',
  ),
  104: pic(
    'Clear medium',
    'Scattering particles',
    'Small particles redirect part of the central beam into new directions.',
    (b, p) =>
      line(15, 70, 225, 70, O, 4) +
      (b
        ? loop(
            Math.round(14 * p),
            (i) =>
              arrow(28 + i * 13, 70, 55 + i * 13, 70 + (i % 2 ? -1 : 1) * (14 + noise(i) * 40), C, 1.4) +
              dot(28 + i * 13, 70, 3, W),
          )
        : ''),
    'Density',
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
    'Frequency amplitudes',
    'Reconstructed surface',
    'Several wave components add to one profile. Changing the short-wave component adds small crests.',
    (b, p) =>
      b
        ? plot(
            101,
            (i) => [20 + i * 2, 69 + 22 * sin(i * 0.1) + 13 * sin(i * 0.25) + 9 * p * sin(i * 0.92)],
            C,
            3,
          )
        : floor +
          loop(3, (i) =>
            rect(43 + 59 * i, 116 - [87, 51, 36 * p][i], 24, [87, 51, 36 * p][i], i === 2 ? O : V),
          ),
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
function brighter(k: number) {
  return wall(22, 16, 196, 110, S) + alpha(0.8, oval(120, 71, k * 98, k * 53, C))
}
