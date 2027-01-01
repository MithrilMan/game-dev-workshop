import { bundle } from '../labs/light/waterLens'
import { billboardViews } from './billboardViews'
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
  group(x, y, solid('M-3 0Q-3 -22 ' + d + ' ' + -Math.sqrt(54 ** 2 - d ** 2) + 'Q4 -21 3 0Z', c))
const terrain = (f: (i: number) => number, c = G) =>
  plot(52, (i) => (i === 0 ? [20, 126] : i === 51 ? [220, 126] : [16 + i * 4, f(i)]), c, 2, '#274751')
const bank = (w: number) =>
  solid('M0 140V76Q120 28 240 76V140', '#20617b') +
  loop(60, (i) => dot(i * 4, 76 - 96 * (i / 60) * (1 - i / 60), w * (0.2 + 0.8 * noise(i)), W))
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
    'Weight at each vertex',
    'Weight across the face',
    'Paint the top corner green. The white ring marks a point halfway down the triangle. Its green weight is half the value at the top because the two bottom vertices stay at zero.',
    (b, p) => {
      const tint = (weight: number) =>
        'rgb(' + [172 - 109 * weight, 141 + 99 * weight, 255 - 135 * weight].join(',') + ')'
      return (
        loop(51, (i) =>
          line(
            120 - 1.6 * i,
            22 + 1.84 * i,
            120 + 1.6 * i,
            22 + 1.84 * i,
            b ? tint((1 - i / 50) * p) : D,
            2.4,
          ),
        ) +
        dot(120, 22, 6, tint(p)) +
        dot(40, 114, 6, V) +
        dot(200, 114, 6, V) +
        text(120, 12, Math.round(p * 100) + '%', W, 11) +
        text(40, 133, '0%', W, 11) +
        text(200, 133, '0%', W, 11) +
        (b
          ? dot(120, 68, 6, W, 2) +
            line(126, 68, 173, 68, W, 1.5) +
            text(196, 72, (p * 50).toFixed(1) + '%', W, 12)
          : '')
      )
    },
    'Top weight',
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
    'Each green patch is a copy of one texture stamp. Increase jitter and follow the turquoise spot. It turns with each stamp as random offsets and scales break up the rows.',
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
    'Candidate stones',
    'Protected path',
    'Widen the path. Amber stones touch the strip, so the placement rule drops them. All other stones stay where they were. The rule tests the radius of each stone as well as its center.',
    (b, p) => {
      const width = 10 + p * 38
      return (
        path('M0 113L240 29', D, width) +
        line(0, 113, 240, 29, S, 1) +
        loop(95, (i) => {
          const x = 18 + noise(i) * 204,
            y = 16 + noise(i + 99) * 108
          const radius = 2 + noise(i + 25) * 4
          const blocked = Math.abs(y - 113 + x * 0.35) / Math.hypot(1, 0.35) < width / 2 + radius
          return b && blocked ? '' : poly(x, y, radius, 5, blocked ? O : C)
        })
      )
    },
    'Path width',
    (p) => (10 + p * 38).toFixed(1) + ' units',
  ),
  66: pic(
    'Roots at rest',
    'Wind across the row',
    'Raise wind strength. Adjacent tips bend together while the gold root markers stay put. The varying bend along the row shows a single moment in a gust.',
    (b, p) =>
      floor +
      (b ? arrow(30, 34, 30 + 150 * p, 34, C, 2.4) : '') +
      loop(14, (i) => {
        const x = 22 + i * 13
        return grass(x, 115, b ? 34 * p * (0.8 + 0.4 * sin(i * 0.5)) : 0, i % 3 ? G : C) + dot(x, 115, 2.2, O)
      }),
    'Wind strength',
  ),
  67: pic(
    'Undisturbed grass',
    'Local bending',
    'Move the walker. Grass bends away from the contact area, then returns upright as the walker passes. Distant blades stay still even at the ends of the path.',
    (b, p) => {
      const x = 47 + p * 146
      return (
        floor +
        loop(16, (i) => {
          const dx = 21 + i * 13 - x
          return grass(x + dx, 115, b ? Math.tanh(dx / 6) * Math.max(0, 46 - Math.abs(dx)) : 0)
        }) +
        actor(x, 115, 1.3)
      )
    },
    'Walker position',
  ),
  68: pic(
    'Weights in RGB',
    'Dirt, grass and stone',
    'Slide the white box across the map. Red controls dirt, green controls grass and blue controls stone. Stop at column 6 to mix 60% dirt with 40% grass. The weights always add up to 100%.',
    (b, p) => {
      const probe = Math.round(18 * p)
      const weights = (x: number, y: number) => {
        const shift = 1.5 * sin(y - 3)
        const dirt = Math.round(100 * Math.max(0, Math.min(1, (8 - x + shift) / 5)))
        const stone = Math.round(100 * Math.max(0, Math.min(1, (x - 10 + shift) / 5)))
        return [dirt, 100 - dirt - stone, stone]
      }
      const cells = grid(19, 7, (i, j) => {
        const [r, g, s] = weights(i, j)
        const values = b
          ? [172 * r + 83 * g + 125 * s, 108 * r + 181 * g + 127 * s, 60 * r + 87 * g + 149 * s]
          : [255 * r, 255 * g, 255 * s]
        return rect(
          15.5 + i * 11,
          14 + j * 12,
          11,
          12,
          'rgb(' + values.map((v) => v / 100).join(',') + ')',
          0,
        )
      })
      const marker = 'M' + (15.5 + probe * 11) + ' 50h11v12h-11Z'
      const names = b ? ['Dirt', 'Grass', 'Stone'] : ['Red', 'Green', 'Blue']
      return (
        cells +
        path(marker, B, 5) +
        path(marker, W, 2.4) +
        weights(probe, 3)
          .map(
            (w, i) =>
              text(43 + i * 77, 115, names[i], W, 11) + text(43 + i * 77, 131, w + '%', w ? O : S, 12),
          )
          .join('')
      )
    },
    'Sample column',
    (p) => String(Math.round(p * 18) + 1),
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
    'Look at each tile seam. The gold dot ends one strip and the white ring starts the next. Local coordinates restart the pattern. With world coordinates the marks coincide even when the frequency changes.',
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
    'One repeating tile',
    'Blended texture samples',
    'Follow a bright vein across the stone. Each tile samples the same pattern at a different offset. Increase variation to break the repeated rows. The offsets overlap and blend near tile boundaries.',
    (b, p) => {
      // Four bilinear weights blend the same wrapped stone texture with independent offsets.
      const shades = Array.from({ length: 10 }, () => '')
      grid(48, 24, (x, y) => {
        const u = (x + 0.5) / 12,
          v = (y + 0.5) / 12
        const baseX = Math.floor(u),
          baseY = Math.floor(v)
        let value = 0
        for (let i = baseX; i <= baseX + 1; i++)
          for (let j = baseY; j <= baseY + 1; j++) {
            const cell = i + 7 * j,
              strength = b ? p : 0
            const a = 2 * pi * (u + strength * noise(cell)),
              d = 2 * pi * (v + strength * noise(cell + 44))
            const vein = Math.cos(a + 1.6 * sin(d) + 0.8 * cos(2 * a + d))
            const sample = 0.14 + 0.25 * (0.5 + 0.5 * cos(a + d)) + 0.61 * ((1 + vein) / 2) ** 5
            value += sample * (1 - Math.abs(i - u)) * (1 - Math.abs(j - v))
          }
        shades[Math.round(value * 9)] += 'M' + (12 + x * 4.5) + ' ' + (16 + y * 4.5) + 'h4.6v4.6h-4.6Z'
        return ''
      })
      return shades.map((d, i) => (d ? solid(d, hue(190 + 4 * (9 - i), 16 + 8 * i)) : '')).join('')
    },
    'Offset variation',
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
    'Match each highlighted page number to a cache slot. Changing the request replaces the four resident pages without expanding the cache. This view skips loading delays.',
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
              text(44 + x * 30, 31 + y * 28, i, pages.includes(i) ? B : W),
          )
    },
    'Page selection',
    (p) => 'Set ' + (1 + Math.round(5 * p)),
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
    'Bend the path through the gold points. Each short center stripe turns with the local road direction. The wide ribbon shows where a road mesh would sit along the curve.',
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
    'Green dots mark sites accepted by a rule that keeps roots clear of the road. Change the seed and return to it. The same trees reappear while the road and goal stay fixed.',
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
    (p) => String(Math.round(20 * p)),
  ),
  79: pic(
    'One stored tree mesh',
    'Placed instances',
    'Add trees and compare their three tiers of branches. Each instance has its own position, size and tint. The number of placed trees increases while the same mesh supplies all their shapes.',
    (b, p) => {
      if (!b) return tree(120, 119, 2.35) + text(120, 135, '1 mesh', W, 11)
      const count = 1 + Math.round(14 * p)
      return (
        loop(count, (i) => {
          const slot = (i * 7) % 15
          return tree(
            32 + (slot % 5) * 44,
            47 + Math.floor(slot / 5) * 35,
            0.46 + 0.38 * noise(i + 6),
            i % 2 ? G : C,
          )
        }) + text(120, 135, count + (count === 1 ? ' instance' : ' instances'), W, 11)
      )
    },
    'Tree count',
    (p) => String(1 + Math.round(14 * p)),
  ),
  80: billboardViews,
  81: pic(
    'Four branch origins',
    'Rotate around each origin',
    'The gold sockets represent pivots stored for the shader. Turn the branches away from their dashed rest positions. Each white tip sweeps an arc around its own socket.',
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
    'One row per frame',
    'One column per vertex',
    'Scrub the frames. A bright texel lifts its vertex farther above the baseline. Follow column 5 in gold. Its marker rises and falls as the shader reads different rows of this height texture.',
    (b, p) => {
      const row = Math.min(7, Math.floor(p * 8))
      const weight = (x: number, y: number) => 0.5 + 0.5 * sin((y * pi) / 4 + x * 0.64)
      const left = (x: number) => 24 + x * 21
      const shade = (x: number, y: number) => color(0.12 + 0.86 * weight(x, y))
      if (!b)
        return (
          grid(9, 8, (x, y) => rect(left(x), 14 + 14 * y, 20, 13, shade(x, y), 1)) +
          rect(left(4) + 8, 6, 4, 6, O) +
          path('M22 ' + (13 + 14 * row) + 'h192v15h-192Z', C, 2) +
          dot(left(4) + 10, 20.5 + 14 * row, 5, O, 2) +
          text(118, 138, '5', O, 11)
        )
      const height = (i: number) => 111 - 88 * weight(i, row)
      return (
        line(20, 111, 218, 111, S, 1) +
        plot(9, (i) => [left(i) + 10, height(i)], C, 2) +
        loop(
          9,
          (i) =>
            line(left(i) + 10, 111, left(i) + 10, height(i), i === 4 ? O : S, 1.5) +
            dot(left(i) + 10, height(i), 6, i === 4 ? O : C) +
            dot(left(i) + 10, height(i), 4, shade(i, row)),
        ) +
        text(118, 134, '5', O, 11)
      )
    },
    'Frame',
    (p) => Math.min(7, Math.floor(p * 8)) + 1 + ' / 8',
  ),
  83: pic(
    'Solid disc · radius 50',
    'After cutting a hole · radius 20',
    'Move the white point outwards. Gold measures the shortest trip to an edge. A negative reading means solid material. At the centre of the hole the point is in empty space, even though it started inside the disc.',
    (cut, p) => {
      const r = Math.round(p * 100)
      const distance = cut ? Math.max(r - 50, 20 - r) : r - 50
      const edge = cut && r < 35 ? 20 : 50
      return (
        dot(59, 66, 50, '#186769') +
        oval(59, 66, 50, 50, C, 2) +
        (cut ? dot(59, 66, 20, B) + oval(59, 66, 20, 20, C, 2) : '') +
        line(59, 66, 159, 66, S, 1) +
        line(59 + r, 66, 59 + edge, 66, O, 4) +
        line(59 + edge, 60, 59 + edge, 72, O, 2) +
        dot(59 + r, 66, 5, B) +
        dot(59 + r, 66, 3.5, W) +
        text(178, 30, 'Distance', W, 13) +
        text(178, 52, (distance > 0 ? '+' : '') + distance, O, 19) +
        text(178, 102, distance === 0 ? 'On edge' : distance < 0 ? 'Inside' : 'Outside', W, 14)
      )
    },
    'From centre',
    (p) => Math.round(p * 100) + ' units',
    10,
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
    'Where to read the color',
    'Where to paint it',
    'Set the offset to zero, then move it to 40 pixels. The ring on the left looks farther down the straight pattern. The ring on the right stays put and takes the color it finds.',
    (result, p) => {
      const amount = Math.round(p * 40)
      const sampleY = 44 + (result ? 0 : amount)
      const vein = (offset: number, tint: string, w: number) =>
        plot(
          81,
          (i) => {
            const u = (i - 40) / 40
            const rise = result ? amount * 0.5 * (1 + cos(pi * u)) : 0
            return [120 + 2.55 * (i - 40), 84 + offset - rise]
          },
          tint,
          w,
        )
      return (
        rect(9, 8, 222, 102, '#095355', 7) +
        vein(-14, O, 2) +
        vein(14, O, 2) +
        vein(0, '#023538', 18) +
        vein(0, W, 12) +
        (!result && amount > 12 ? arrow(120, 41, 120, sampleY - 11, W, 2) : '') +
        dot(120, sampleY, 8, B, 6) +
        dot(120, sampleY, 8, '#ff7468', 3) +
        text(120, 131, (result ? 'Vein rises ' : 'Read down ') + amount + ' px', W, 14)
      )
    },
    'Offset',
    (p) => Math.round(p * 40) + ' px',
    100,
  ),
  87: pic(
    'The original hole',
    'Where the edge could move',
    'Look straight down at the map. Black is always inside the hole. Only points in the orange ring can switch between paper and air. The white circle marks the original edge.',
    (adjust, p) => {
      const room = adjust ? Math.round(p * 100) * 0.04 : 0
      const inner = 10 - room,
        outer = 10 + room
      const label = (n: number) => Number(n.toFixed(2)) + ' cm'
      return (
        rect(4, 6, 128, 128, '#ffe2a6', 3) +
        dot(68, 70, outer * 4.4, '#df622c') +
        dot(68, 70, inner * 4.4, '#141423') +
        dot(68, 70, 44, W, 1.5) +
        line(68, 70, 112, 70, W, 1.6) +
        dot(68, 70, 2.5, W) +
        (room === 0
          ? text(185, 61, 'Radius', W, 12) + text(185, 83, '10 cm', W, 16)
          : text(185, 31, 'Inner limit', W, 12) +
            text(185, 52, label(inner), O, 14) +
            text(185, 94, 'Outer limit', W, 12) +
            text(185, 115, label(outer), O, 14))
      )
    },
    'Offset strength',
    (p) => Math.round(p * 100) + '%',
    25,
  ),
  88: pic(
    'Raised stone',
    'Bottom of the hollow',
    'Start the clock when the rain stops. The white dots mark how wet each surface still is. Follow them to 18 seconds. The two drying times are examples.',
    (hollow, p) => {
      const t = Math.round(p * 60)
      const dry = hollow ? 60 : 18
      const wet = Math.max(0, 1 - t / dry)
      const x = (n: number) => 46 + 2.92 * n
      const y = 106 - 64 * wet
      const end = x(dry)
      return (
        text(126, 21, Math.round(100 * wet) + '% wetness', W, 15) +
        text(21, 46, 'Wet', C, 11) +
        text(21, 110, 'Dry', W, 11) +
        rect(46, 42, 175.2, 64, '#27324e', 0) +
        solid('M46 42L' + end + ' 106H46Z', '#296270') +
        line(46, 42, end, 106, C, 2) +
        line(end, 106, x(60), 106, C, 2) +
        [0, 18, 60]
          .map((n) => line(x(n), 108, x(n), 113, S, 1.5) + text(x(n), 129, n + ' s', W, 12))
          .join('') +
        line(x(t), 34, x(t), 111, W, 1.3) +
        dot(x(t), y, 6, B) +
        dot(x(t), y, 4, W)
      )
    },
    'After rain',
    (p) => Math.round(p * 60) + ' s',
    30,
  ),
  89: pic(
    'Projector footprint',
    'Paint on receiver',
    'The red square bounds the projected image. Slide it and follow the white bar across the bricks. It paints different parts of the existing wall without changing its shape.',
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
    'Measure the angle from the vertical normal. At zero the reflected ray retraces the incoming ray. Tilt toward grazing and more light bounces back. These shares approximate the air to water interface without absorption.',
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
        arrow(120 - x, 75 - y, 120, 75, W, 2.4) +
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
    'Looking straight down',
    'Looking across the water',
    'The post top is 24 cm underwater in both drawings. Follow the white line from the surface to the wood. Move Fade distance to 48 cm. Which view keeps more of the water tint?',
    (oblique, p) => {
      const gap = oblique ? 48 : 24,
        distance = Math.max(1, Math.round(96 * p)),
        weight = Math.min(1, gap / distance)
      const x = oblique ? 142 - 45 * Math.sqrt(3) : 142
      return (
        rect(0, 0, 240, 116, '#202d4d') +
        rect(0, 34, 240, 80, '#185071') +
        line(0, 34, 240, 34, C, 2) +
        text(200, 24, 'Surface', C, 11) +
        line(x, 34, 142, 79, W, 2.4) +
        dot(x, 34, 3, W) +
        dot(142, 79, 3, W) +
        line(x, 34, x - (142 - x) * 0.48, 12, S, 1.4) +
        line(203, 35, 203, 79, O, 1.5) +
        line(197, 35, 209, 35, O) +
        line(197, 79, 209, 79, O) +
        text(204, 91, '24 cm', O, 11) +
        rect(114, 79, 56, 35, '#82442b') +
        rect(114, 79, 56, 10, '#ffc365') +
        alpha(0.86 * weight, rect(114, 79, 56, 10, '#1dbcd7')) +
        text(142, 104, 'Post', W, 11) +
        text(50, 66, gap + ' cm', W, 13) +
        arrow(76, 62, (x + 142) / 2 - 3, 56, W, 1.2) +
        rect(0, 114, 240, 26, B, 0) +
        text(120, 132, Math.round(weight * 100) + '% of tint kept', W, 13)
      )
    },
    'Fade distance',
    (p) => Math.max(1, Math.round(p * 96)) + ' cm',
    50,
  ),
  93: pic(
    'Red and green channels',
    'Decoded flow',
    'At rest both channels sit at their midpoint. Red above halfway pushes right, green above halfway pushes down. Raise the speed and find the yellow corner where both pushes combine.',
    (b, p) =>
      grid(10, 5, (i, j) => {
        const x = i - 4.5,
          y = j - 2
        return b
          ? dot(120 + x * 21, 70 + y * 22, 1.3, C) +
              arrow(120 + x * 21, 70 + y * 22, 120 + x * 21 - y * 5.8 * p, 70 + y * 22 + x * 2.6 * p, C, 1.5)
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
    'Flat shading normals',
    'Traveling ripple',
    'Slide the wave across the water. White arrows show the normals used for shading. The band below shows which patches face the gold light. The waterline stays flat. The changing light comes from the tilt alone.',
    (b, p) => {
      const tilt = (i: number) => (b ? 0.55 * sin(i * 0.58 - p * 1.5 * pi) : 0)
      return (
        arrow(37, 13, 64, 33, O, 2.4) +
        text(91, 23, 'Light', O, 11) +
        line(16, 87, 224, 87, C) +
        loop(13, (i) => {
          const angle = tilt(i),
            x = 24 + 16 * i
          return (
            arrow(x, 86, x + 31 * sin(angle), 86 - 31 * cos(angle), W, 1.7) +
            rect(x - 8, 96, 16.3, 17, hue(191, 12 + 72 * Math.max(0, cos(angle + 0.93))), 0)
          )
        }) +
        text(120, 131, 'Light on each patch', C, 11)
      )
    },
    'Wave phase',
    (p) => Math.round(p * 270) + '°',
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
    'Lower medium index',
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
        (visible > 0 ? alpha(0.7, group(120, 66, tree(0, 0, 0.66), 1, 180)) : '') +
        rect(80, 66 + visible, 80, 33, '#21495e', 0) +
        alpha(0.67, rect(15, 0, 210, top, B, 0) + rect(15, top + 88, 210, 140 - top - 88, B, 0)) +
        path('M25 ' + top + 'h190v88h-190Z', W, 1.5)
      )
    },
    'Pan',
  ),
  97: pic(
    'The broad wave',
    'With one small ripple',
    'Follow a ray of sunlight as it bounces off the white dot. The blue arrow is the normal used for lighting. Tilt it a few degrees and watch where the gold ray goes relative to the eye.',
    (detail, p) => {
      const tilt = detail ? Math.round(15 * p) : 0
      const t = (tilt * pi) / 180
      const r = Math.atan2(82, 64) + 2 * t
      const hit = 96 - 82 / Math.tan(r)
      return (
        solid('M0 113 Q85 96 120 96 T240 113 V140 H0Z', '#193c5f') +
        path('M0 113 Q85 96 120 96 T240 113', '#72bcca', 2) +
        line(120, 96, 120, 31, S, 1.4) +
        text(38, 15, 'Sun', O) +
        text(202, 15, 'Eye', W) +
        dot(38, 32, 12, '#713c22') +
        dot(38, 32, 9, O) +
        path('M188 32Q202 15 216 32Q202 49 188 32Z', W, 1.5, W) +
        dot(202, 32, 6, B) +
        text(120, 15, 'Normal', C) +
        arrow(120, 96, 120 + 66 * sin(t), 96 - 66 * cos(t), C, 2.4) +
        arrow(38, 32, 100, 96 - (64 * 20) / 82, O, 2) +
        line(100, 96 - (64 * 20) / 82, 120, 96, O, 2) +
        arrow(120, 96, 177, 96 - 57 / Math.tan(r), O, 2) +
        line(177, 96 - 57 / Math.tan(r), 202, hit, O, 2) +
        dot(202, hit, 2.6, O) +
        dot(120, 96, 3.8, W) +
        text(120, 125, tilt ? 'Ray turns by ' + tilt * 2 + '°' : 'Ray reaches the eye', W, 12)
      )
    },
    'Normal tilt',
    (p) => Math.round(p * 15) + '°',
    68,
  ),
  98: pic(
    'Capture time',
    'After the move',
    'Slide the cube. Its reflection stays where it was when the scene was captured. A cached view can lag behind a moving object until the next capture.',
    (b, p) =>
      line(15, 77, 225, 77, S) +
      box(b ? 74 + 108 * p : 74, 51, 1.06, O) +
      alpha(0.4, '<g transform="translate(0 154) scale(1 -1)">' + box(74, 51, 1.06, O) + '</g>'),
    'Object travel',
  ),
  99: pic(
    'Probe volumes',
    'Blended reflection',
    'Follow the white marker across the two probe volumes. The sphere blends room colors only in the overlap. At the middle both probes contribute equally.',
    (b, p) => {
      const x = 70 + 100 * p
      const weight = Math.max(0, Math.min(1, (x - 90) / 60))
      const mix =
        'rgb(' + (255 - 169 * weight) + ', ' + (190 + 32 * weight) + ', ' + (102 + 114 * weight) + ')'
      return (
        rect(15, 17, 105, 106, '#623a2e', 0) +
        rect(120, 17, 105, 106, '#253f69', 0) +
        gem(39, 44, 0.64, O) +
        gem(199, 44, 0.64, C) +
        (b
          ? sphere(x, 86, 29, mix) +
            text(
              120,
              135,
              Math.round(100 * (1 - weight)) + '% warm · ' + Math.round(100 * weight) + '% cool',
              W,
              11,
            )
          : path('M20 24H150V111H20Z', O, 2) +
            path('M90 30H220V117H90Z', C, 2) +
            alpha(0.16, rect(90, 30, 60, 81, W, 0)) +
            line(70, 86, 170, 86, W, 1) +
            dot(x, 86, 6, W))
      )
    },
    'Object position',
  ),
  100: pic(
    'Unfolded cube',
    'Looking down on the viewer',
    'Follow the white dot as you turn. At 45° you look straight at the lighthouse on the corner. Keep turning and the dot moves onto the next face. A level gaze can never reach the floor or ceiling.',
    (plan, p) => {
      const sweep = p * 3
      const face = Math.round(sweep)
      const u = Math.tan(((sweep - face) * pi) / 2)
      const names = ['−X', '+Z', '+X', '−Z', '+Y', '−Y']
      const tower = (x: number, y: number) =>
        group(
          x,
          y,
          solid('M-7 0L-4 -21H4L7 0Z', W) +
            rect(-5, -13, 10, 5, '#ee5244', 0) +
            rect(-5, -22, 10, 5, O, 0) +
            solid('M-8 -22L0 -29L8 -22Z', '#ef4841') +
            rect(-2, -6, 4, 6, B),
          0.84,
        )
      const mark = (x: number, y: number) => dot(x, y, 4.7, B) + dot(x, y, 3.2, W)
      if (plan) {
        const x = 120 + [-1, u, 1, -u][face] * 43,
          y = 70 + [-u, -1, u, 1][face] * 43
        return (
          rect(77, 27, 86, 86, D, 0) +
          loop(
            4,
            (i) =>
              group(120, 70, line(-43, -43, -43, 43, face === i ? O : S, 4), 1, i * 90) +
              text([54, 120, 186, 120][i], [75, 17, 75, 134][i], names[i], i === face ? O : W, 15),
          ) +
          tower(163, 26) +
          arrow(120, 70, x, y, O, 2.7) +
          dot(120, 70, 3, W) +
          mark(x, y)
        )
      }
      return (
        loop(6, (i) => {
          const x = [32, 76, 120, 164, 76, 76][i],
            y = [49, 49, 49, 49, 5, 93][i]
          const sky = i === 4 ? '#744475' : i === 5 ? '#184976' : '#c5635f'
          return (
            rect(x, y, 42, 42, sky, 1) +
            (i < 4 ? rect(x, y + 21, 42, 21, '#234370', 0) : '') +
            (face === i ? path('M' + x + ' ' + y + 'h42v42h-42Z', O, 3) : '') +
            text(x + 21, y + (i < 4 ? 36 : 26), names[i], W, 13)
          )
        }) +
        tower(119, 70) +
        mark(53 + face * 44 + u * 21, 70)
      )
    },
    'Azimuth',
    (p) => Number((270 * p - 90).toFixed(1)) + '°',
    46,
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
    'One mirror ray',
    'Several roughness samples',
    'Follow the white camera ray to the floor. A smooth reflection samples just the gold panel. Raise roughness until some rays hit turquoise panels too. Their colors mix in the reflected pixel.',
    (b, p) => {
      const spread = b ? p : 0
      let warm = 0
      const rays = loop(11, (i) => {
        const hit = 160 + (i - 5) * spread * 10
        const c = Math.abs(hit - 160) <= 18 ? O : C
        if (c === O) warm++
        return arrow(93, 104, hit, 30, c, 1.6) + dot(hit, 24, 2.7, W)
      })
      return (
        rect(101, 14, 118, 12, C, 1) +
        rect(142, 14, 36, 12, O, 1) +
        line(12, 104, 227, 104, S, 2) +
        arrow(26, 30, 93, 104, W, 2) +
        text(32, 19, 'Camera', W, 11) +
        rays +
        rect(
          82,
          100,
          22,
          9,
          'rgb(' + [86 + (169 * warm) / 11, 222 - (32 * warm) / 11, 216 - (114 * warm) / 11].join(',') + ')',
        ) +
        text(120, 128, spread ? warm + ' of 11 hit gold' : 'Gold only', W, 11)
      )
    },
    'Roughness',
  ),
  103: pic(
    'At the lamp',
    'At the camera',
    'Start with 100 units of each color. For each meter, 50% of the remaining red, 70% of the green and 90% of the blue pass through. Follow the lamp as you lengthen the path.',
    (adjusted, p) => {
      const meters = adjusted ? 5 * p : 0
      const light = [0.5, 0.7, 0.9].map((v) => v ** meters)
      const lamp =
        'rgb(' +
        light
          .map((v) => Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055)))
          .join(',') +
        ')'
      return (
        rect(0, 0, 240, 140, '#101929', 0) +
        dot(26, 22, 15, '#566778') +
        dot(26, 22, 12, lamp) +
        text(135, 26, meters === 0 ? 'Before the water' : Number(meters.toFixed(2)) + ' m of water', W, 13) +
        loop(3, (i) => {
          const tint = ['#ff8282', '#74d99c', '#82c4ff'][i],
            y = 56 + i * 32
          return (
            text(27, y + 4, ['Red', 'Green', 'Blue'][i], tint, 12) +
            rect(52, y - 7, 133, 14, '#2c3c50', 3) +
            rect(52, y - 7, 133 * light[i], 14, tint, 2) +
            text(212, y + 4, Math.round(100 * light[i]) + '%', W, 12)
          )
        })
      )
    },
    'Lamp distance',
    (p) => Number((5 * p).toFixed(2)) + ' m',
    40,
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
    'Shallow water',
    'Move the floor',
    'Count the rays that reach the gold strip. It covers the middle four centimeters of the floor. The drawing exaggerates the wave and stretches the width so you can see the rays cross. Both waves stay at 83% strength.',
    (moving, p) => {
      const depth = moving ? Math.round(25 + 155 * p) : 25
      const { rays, count } = bundle(83, depth)
      const y = 38 + depth * 0.34
      const x = (v: number) => 120 + 520 * v
      return (
        text(120, 14, depth + ' cm deep', W, 12) +
        rect(10, y, 220, 10, '#486584', 0) +
        rect(x(-0.02), y, 20.8, 10, O, 0) +
        loop(9, (i) => {
          const ray = rays[i],
            top = 38 - ray.height * 100
          return (
            line(x(ray.x), 20, x(ray.x), top, W, 1.3) +
            line(x(ray.x), top, x(ray.end), y, W, 1.3) +
            dot(x(ray.end), y + 5, 2.1, Math.abs(ray.end) <= 0.02 ? B : W)
          )
        }) +
        plot(81, (i) => [x((i - 40) / 200), 38 - 8.3 * cos((2 * pi * (i - 40)) / 200)], C, 2) +
        text(120, 130, count + ' of 9 on the strip', O, 12)
      )
    },
    'Pool depth',
    (p) => Math.round(25 + 155 * p) + ' cm',
    60,
  ),
  106: pic(
    'Where foam can form',
    'Foam on the water',
    'Move the gold line up through the waves. The white marks on the strip pick out water above that line. Watch which crest loses its foam first.',
    (result, p) => {
      const height = (i: number) =>
        98 - (1 - cos((i * pi) / 35)) * [22, 36, 28][Math.min(2, Math.floor(i / 70))]
      const cutoff = 102 - 80 * p
      const water = solid(
        'M15 100 ' + loop(211, (i) => 'L' + (15 + i) + ' ' + height(i) + ' ') + 'V103H15Z',
        '#245887',
      )
      return (
        text(120, 14, result ? 'White = foam' : 'Gold = cutoff', result ? W : O, 11) +
        water +
        plot(211, (i) => [15 + i, height(i)], C, 2) +
        (result ? '' : line(10, cutoff, 230, cutoff, O, 2) + rect(15, 111, 211, 12, '#080e20', 0)) +
        loop(211, (i) =>
          height(i) < cutoff
            ? result
              ? dot(15 + i, height(i), 3, W)
              : rect(15 + i, 111, 1.1, 12, W, 0)
            : '',
        ) +
        text(120, 136, result ? 'Same three waves' : 'Foam mask', W, 10)
      )
    },
    'Threshold',
    (p) => Math.round(p * 100) + '%',
    62,
  ),
  107: pic(
    'Hard shoreline',
    'Wet transition',
    'Increase the wet band. Sand darkens most at the white waterline, then gradually returns to dry sand farther inland. The coastline itself stays fixed.',
    (b, p) =>
      rect(0, 0, 240, 140, '#d99b59') +
      (b && p ? loop(12, (i) => alpha(0.12, path('M0 76Q120 28 240 76', '#734733', 5 * (i + 1) * p))) : '') +
      bank(4),
    'Wet sand',
  ),
  108: pic(
    'Vertical motion',
    'Gerstner displacement',
    'The white line marks where the circled dot started. Follow it sideways, then compare the spacing between dots at the top and the bottom of each wave. Their heights stay the same.',
    (b, p) => {
      const point = (i: number) => [15 + i * 2.5 + (b ? p * 12 * cos(i * 0.18) : 0), 74 - 27 * sin(i * 0.18)]
      return (
        line(60, 33, 60, 114, W, 1) +
        text(60, 23, 'Start', W, 11) +
        plot(85, point, C, 3) +
        loop(29, (i) => {
          const [x, y] = point(i * 3)
          return dot(x, y, 2.4, O) + (i === 6 ? dot(x, y, 5, W, 1.5) : '')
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
    'Impact point',
    'Traveling rings',
    'Scrub forward. Each ring leaves the same white point and expands across the water. Fainter strokes stand for smaller wave heights as the disturbance loses energy.',
    (b, p) =>
      rect(9, 9, 222, 122, '#153e51', 9) +
      dot(120, 70, b ? 7 - 5 * p : 7, W) +
      (b
        ? loop(5, (i) => {
            const radius = 99 * p - i * 9
            return radius > 0
              ? alpha((1 - p * 0.55) * (1 - i * 0.1), oval(120, 70, radius, radius / 2, C, 2.4))
              : ''
          })
        : ''),
    'Time after impact',
  ),
}
