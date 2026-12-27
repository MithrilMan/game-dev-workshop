import { poses } from './motion-poses'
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
  star,
  soft,
  glow,
  gem,
  actor,
  lamp,
  solid,
  tiles,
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
  type Plates,
} from './ink'
const target = (x: number, y: number) => dot(x, y, 11, O, 2) + dot(x, y, 4, O)
const arc = (a: number, r: number) => [67 + r * cos(a), 109 - r * sin(a)]
const rock = (x: number, y: number, k = 1) =>
  group(
    x,
    y,
    poly(0, 0, 14, 5, S) + solid('M0 -14L13 -4 0 2 -13 -4Z', V) + solid('M0 2L13 -4 8 11 -7 11Z', D),
    k,
  )
const spark = (x: number, y: number) => star(x, y, 0.75, O) + glow(x, y, 9)
export const motion: Plates = {
  ...poses,
  152: pic(
    'Tracked markers',
    'Reconstructed joints',
    'Scrub a simulated arm raise. Only the elbow and wrist markers move. The fitted pose connects those observations into a chain.',
    (b, p) => {
      const a = 1 - 1.94 * p
      const elbowX = 129 + 24 * cos(a),
        elbowY = 62 + 24 * sin(a)
      const wristX = elbowX + 22 * cos(a - 0.39),
        wristY = elbowY + 22 * sin(a - 0.39)
      return (
        (b
          ? dot(120, 42, 10, S) +
            path('M99 117L120 89 141 117M120 89V50M86 96L111 62H129', S, 7) +
            line(129, 62, elbowX, elbowY, S, 7) +
            line(elbowX, elbowY, wristX, wristY, S, 7)
          : '') +
        [
          [120, 42],
          [111, 62],
          [129, 62],
          [120, 89],
          [86, 96],
          [elbowX, elbowY],
          [wristX, wristY],
          [99, 117],
          [141, 117],
        ]
          .map(([x, y]) => dot(x, y, 4, C))
          .join('')
      )
    },
    'Capture time',
    (p) => p.toFixed(2) + ' s',
  ),
  153: pic(
    'Candidate trajectories',
    'Closest continuation',
    'The highlighted clip bends toward the intended future positions marked in amber.',
    (b, p) => {
      const aim = Math.round(p * 4)
      return (
        actor(32, 101, 0.94) +
        loop(5, (i) =>
          path('M49 73Q117 73 207 ' + (19 + 25 * i), b && i === aim ? C : D, b && i === aim ? 4 : 2),
        ) +
        loop(4, (i) => dot(115 + 31 * i, 73 + ((i + 2) / 5) ** 2 * (25 * aim - 54), 3, O))
      )
    },
    'Desired turn',
  ),
  156: pic(
    'Unadjusted stride',
    'Ground-corrected pose',
    'Raise the step under the right foot. A ground probe locates the tread, then the knee bends to keep the sole on top.',
    (b, p) => {
      const tread = 113 - 45 * p
      const ankle = b ? tread - 5 : 108
      // Intersect two circles at the knee, keeping both bone lengths fixed.
      const dx = 43,
        dy = ankle - 41,
        span = Math.hypot(dx, dy)
      const along = (37.5 ** 2 - 45.5 ** 2 + span ** 2) / (2 * span)
      const lift = Math.sqrt(37.5 ** 2 - along ** 2)
      const kx = 115 + (dx * along + dy * lift) / span
      const ky = 41 + (dy * along - dx * lift) / span
      return (
        path('M18 113H117V' + tread + 'H220', S, 4) +
        path('M81 108L92 69 115 41', V, 8) +
        line(115, 41, kx, ky, V, 8) +
        line(kx, ky, 158, ankle, V, 8) +
        dot(kx, ky, 4, O) +
        line(157, ankle, 175, ankle, b ? C : P, 6) +
        arrow(183, 28, 183, tread - 2, O)
      )
    },
    'Step height',
    (p) => Math.round(45 * p) + ' cm',
  ),
  160: pic(
    'Pinned fabric',
    'Gravity and wind',
    'Two anchors remain fixed. Unsupported cloth sags and the lower rows drift with the wind.',
    (b, p) => {
      const pos = (x: number, y: number) => [
        53 + 16 * x + (b ? y * y * p : 0),
        23 + 12 * y + (b ? 18 * sin((x * pi) / 8) + (4 * cos(y + x) * y) / 7 : 0),
      ]
      return (
        loop(7, (j) => plot(9, (i) => pos(i, j), V)) +
        loop(9, (i) => plot(7, (j) => pos(i, j), C, 1)) +
        dot(53, 23, 5, O) +
        dot(181, 23, 5, O)
      )
    },
    'Wind',
  ),
  161: pic(
    'Guide curves',
    'Generated strands',
    'Interpolated hairs follow the three main curves. Increasing variation breaks up the locks.',
    (b, p) =>
      loop(b ? 46 : 3, (i) => {
        const x = b ? i / 45 : i / 2
        return path(
          'M' + (56 + 118 * x) + ' 24q-31 50 ' + (32 * x + (b ? p * 30 * noise(i) : 0)) + ' 89',
          i % 3 ? V : O,
          b ? 1.2 : 3,
        )
      }),
    'Frizz',
  ),
  162: pic(
    'Curved strips',
    'Textured hair cards',
    'Paint more strands on each card. The number of curved strips stays at five, even as the gaps between hairs close.',
    (b, p) => {
      const strands = 2 + Math.round(10 * p)
      return loop(5, (i) =>
        group(
          46 + 29 * i,
          25,
          b
            ? loop(strands, (j) => {
                const x = (20 * j) / (strands - 1) - 10
                return solid(
                  'M' +
                    x +
                    ' 0q-25 43 18 ' +
                    (81 + 11 * noise(j)) +
                    'Q' +
                    (x - 21) +
                    ' 43 ' +
                    (x + 2.7) +
                    ' 0Z',
                  j % 2 ? V : P,
                )
              })
            : path('M0 0Q-25 43 18 90', S, 24),
          1,
          i * 5 - 11,
        ),
      )
    },
    'Strands per card',
    (p) => String(2 + Math.round(10 * p)),
  ),
  163: pic(
    'Wind-up',
    'Release',
    'The arm draws behind the shoulder before swinging forward. Scrub the release to check the silhouette.',
    (b, p) =>
      dot(108, 47, 13, V) +
      rect(108, 43, 13, 6, B) +
      rect(96, 61, 25, 32, V, 7) +
      path('M101 68L83 84 92 95M104 88L87 117M115 88L132 117', V, 9) +
      group(115, 70, line(0, 0, 59, 0, O, 8) + dot(59, 0, 7, C), 1, b ? 193 + 164 * p : 193),
    'Release phase',
  ),
  164: pic(
    'Warning begins',
    'Approaching impact',
    'The inner fill grows until it matches the fixed damage radius. A character outside remains safe.',
    (b, p) =>
      oval(98, 86, 68, 32, R, 2) +
      (b ? alpha(0.4, oval(98, 86, 68 * p, 32 * p, P)) : '') +
      actor(188, 89, 0.94, C),
    'Countdown',
  ),
  165: pic(
    'Approach',
    'Contact frame',
    'Follow both sword tips to the centre. On contact the blades turn to silhouettes and a burst replaces the gap. This single frame is held still for inspection.',
    (contact, p) => {
      const blade = (sign: number, tint: string) =>
        group(
          120 + (contact ? 0 : 10 * sign),
          62,
          rect(-107, -4, 30, 8, contact ? B : S) +
            rect(-87, -18, 7, 36, contact ? B : O, 3) +
            dot(-108, 0, 6, contact ? B : O) +
            solid('M-80 -8H-16L0 0 -16 8H-80Z', contact ? B : tint) +
            (contact ? '' : solid('M-80 -8H-16L0 0H-80Z', W)) +
            dot(-83, 0, 5, contact ? W : D),
          1,
          sign < 0 ? -31 : 211,
        )
      const burst =
        loop(12, (i) =>
          group(120, 62, solid('M-7 0L0 -54 7 0Z', B), (0.44 + 0.56 * p) * (i % 2 ? 0.61 : 1), i * 30),
        ) +
        star(120, 62, 1.1 + p * 1.6, O) +
        star(120, 62, 0.6 + p, W)
      return (contact ? rect(4, 4, 232, 132, W) : '') + blade(-1, V) + blade(1, C) + (contact ? burst : '')
    },
    'Burst size',
  ),
  166: pic(
    'Source and target',
    'Connected beam',
    'Raise the gold target along the rail. The muzzle pivots around its fixed pin, keeping the bright core on the target centre.',
    (firing, p) => {
      const y = 114 - p * 88
      const angle = (Math.atan2(y - 78, 156) * 180) / pi
      const length = Math.hypot(y - 78, 156)
      return (
        rect(189, 15, 12, 110, D) +
        loop(11, (i) => line(202, 20 + i * 10, 210 + (i % 5 === 0 ? 8 : 0), 20 + i * 10, S, 2)) +
        path('M17 117H62M25 117L39 78 53 117', S, 7) +
        group(
          39,
          78,
          rect(-12, -13, 36, 26, V, 5) +
            rect(18, -10, 17, 20, S, 3) +
            rect(29, -12, 7, 24, C, 2) +
            dot(0, 0, 9, D) +
            dot(0, 0, 4, W),
          1,
          angle,
        ) +
        (firing
          ? group(
              39,
              78,
              soft(4, line(35, 0, length, 0, C, 10)) +
                line(35, 0, length, 0, C, 6) +
                line(35, 0, length, 0, W, 2),
              1,
              angle,
            )
          : loop(12, (i) => dot(39 + ((i + 4) * 156) / 16, 78 + ((i + 4) * (y - 78)) / 16, 1.5, S))) +
        target(195, y) +
        (firing ? glow(195, y, 24, O) + star(195, y, 1.5, W) : '')
      )
    },
    'Target height',
  ),
  167: pic(
    'Sparse samples',
    'Ribbon strip',
    'The sampled sword tip and base define two arcs. More samples follow the slash more closely.',
    (b, p) => {
      const n = b ? 2 + Math.floor(p * 18) : 2
      return (
        loop(n + 1, (i) => {
          const a = 0.06 + (i * 1.55) / n,
            [x, y] = arc(a, 91),
            [u, v] = arc(a, 47)
          return line(x, y, u, v, C, 1.6) + dot(x, y, 3, O)
        }) +
        plot(n + 1, (i) => arc(0.06 + (i * 1.55) / n, 91), V, 4) +
        plot(n + 1, (i) => arc(0.06 + (i * 1.55) / n, 47), V, 4)
      )
    },
    'Samples',
    (p) => String(3 + Math.floor(p * 18)),
  ),
  168: pic(
    'Flat sprites',
    'Mesh fragments',
    'The same spawn points carry shaded, rotating solids instead of flat quads.',
    (b) =>
      loop(15, (i) =>
        group(
          29 + noise(i) * 177,
          20 + noise(i + 12) * 91,
          b ? rock(0, 0) : rect(-9, -9, 18, 18, V),
          0.5 + noise(i + 7) * 0.4,
          noise(i) * 180,
        ),
      ),
  ),
  169: pic(
    'Animation atlas',
    'Selected frame',
    'Age picks one cell from the sprite sheet. The ring expands and thins as the central spark shrinks.',
    (b, p) => {
      const n = Math.min(7, Math.floor(p * 8)),
        frame = (f: number) =>
          rect(-21, -21, 42, 42, n === f ? V : D) +
          dot(0, 0, 3 + f * 2, O, 5 - f * 0.55) +
          star(0, 0, 1.3 - f * 0.14, W)
      return b
        ? group(120, 70, frame(n), 2.52)
        : grid(4, 2, (x, y, i) => group(49 + 47 * x, 47 + y * 47, frame(i)))
    },
    'Particle age',
  ),
  171: pic(
    'Two bright objects',
    'Bloom selection',
    'Only the masked crystal gets a halo. The lamp on the right keeps its original sharp edge.',
    (b, p) => (b ? soft(10, alpha(p, dot(68, 70, 38, C))) : '') + gem(68, 70, 1.7, C) + dot(175, 70, 18, W),
    'Halo strength',
  ),
  173: pic(
    'Particle state',
    'CPU update',
    'Each tick advances position and age in the same readable per-particle records.',
    (b, p) =>
      loop(3, (i) => {
        const x = 33 + (b ? p * (i + 1) * 42 : 0),
          y = 32 + i * 38
        return (
          line(22, y, 171, y, D, 3) +
          spark(x, y) +
          text(202, y - 2, Math.round((x - 33) * 10) / 10 + ' px', W, 11) +
          text(202, y + 11, (b ? p : 0).toFixed(2) + ' s', C, 10)
        )
      }),
    'Elapsed time',
  ),
  174: pic(
    'Incoming velocity',
    'Outgoing velocity',
    'On this frictionless floor the horizontal speed stays fixed. The cyan arrow gains height as restitution returns more of the incoming vertical speed.',
    (after, p) => {
      const y = 106 - 79 * p
      return (
        rect(12, 110, 216, 17, D) +
        loop(15, (i) => line(15 + i * 14, 123, 24 + i * 14, 114, S, 1.8)) +
        line(11, 110, 229, 110, W, 2) +
        loop(12, (i) => dot(116, 12 + i * 8, 1.6, S)) +
        alpha(
          after ? 0.33 : 1,
          solid('M49 27V106H116Z', '#644739') +
            path('M49 27V106H116', O, 1.8) +
            line(49, 27, 116, 106, O, 4) +
            group(114, 104, solid('M0 0L-14 -7V7Z', O), 1, (Math.atan2(79, 67) * 180) / pi),
        ) +
        (after
          ? solid('M116 106H183V' + y + 'Z', '#16536a') +
            path('M116 106H183V' + y, C, 1.8) +
            line(116, 106, 183, y, C, 4) +
            group(183, y, solid('M0 0L-14 -7V7Z', C), 1, (Math.atan2(y - 106, 67) * 180) / pi) +
            dot(183, 106, 2.4, W)
          : '') +
        dot(116, 106, 5, W)
      )
    },
    'Restitution',
  ),
  175: pic(
    'One sample',
    'Vector field',
    'Sample the center row. The same particle would feel different accelerations along that row even though the field never changes.',
    (b, p) =>
      grid(10, 5, (i, j) => {
        const x = 25 + i * 21,
          y = 24 + j * 23,
          a = j * 0.5 + i * 0.38 - 2.2,
          selected = i === Math.round(9 * p) && j === 2
        return b || selected
          ? arrow(x, y, x + 14 * cos(a), y - 13 * sin(a), selected ? O : C, selected ? 3 : 1.6)
          : dot(x, y, 1.8, D)
      }),
    'Sample column',
    (p) => String(1 + Math.round(9 * p)),
  ),
  176: pic(
    'Scalar potential',
    'Curl field',
    'Shift this regular test pattern. The flow follows contours around each bright peak and turns the opposite way around each dark hollow.',
    (b, p) =>
      grid(14, 7, (i, j) => {
        const x = 20 + i * 15,
          y = 22 + j * 16,
          a = (i * pi) / 6 - p * pi,
          d = (j * pi) / 6
        return b
          ? arrow(x, y, x + 11.25 * sin(a) * cos(d), y - 12 * cos(a) * sin(d), C, 1.4)
          : rect(x - 6, y - 7, 14, 15, color(0.5 + 0.48 * sin(a) * sin(d)))
      }),
    'Potential phase',
    (p) => Math.round(180 * p) + '°',
  ),
  177: pic(
    'One octave',
    'Layered gradient noise',
    'Add two shorter wavelengths to the same hill profile. The dotted white trace preserves the original slopes so you can pick out the new ridges.',
    (layered, p) => {
      const height = (j: number, t: number) =>
        74 - 43 * (perlin(j / 50) + t * (0.55 * perlin(j / 20) + 0.28 * perlin(j / 8)))
      const t = layered ? p : 0
      return (
        loop(3, (i) =>
          plot(
            153,
            (j) =>
              j === 0
                ? [15, 126]
                : j === 152
                  ? [225, 126]
                  : [15 + 1.4 * (j - 1), height(j - 1, t) + (126 - height(j - 1, t)) * 0.31 * i],
            [G, '#44aeab', '#5e6da3'][i],
            2,
            ['#247c75', '#245375', '#383860'][i],
          ),
        ) +
        plot(151, (j) => [15 + 1.4 * j, height(j, t)], G, 3) +
        (layered ? loop(31, (i) => dot(15 + 7 * i, height(i * 5, 0), 1.6, W)) : '')
      )
    },
    'Fine detail',
  ),
  178: pic(
    'Seed distances',
    'Nearest cells',
    'Each point takes the color of its closest seed. Moving the amber seed shifts the local borders.',
    (b, p) => {
      const pts = [
        [30 + 58 * p, 38],
        [139, 36],
        [44, 102],
        [111, 83],
        [198, 76],
        [168, 117],
      ]
      const colors = [O, C, P, V, G, S]
      return (
        (b
          ? tiles(
              42,
              22,
              (x, y) => {
                const u = 16 + ((x + 0.5) * 208) / 42,
                  v = 14 + ((y + 0.5) * 112) / 22,
                  ds = pts.map(([a, d]) => Math.hypot(u - a, v - d))
                return colors[ds.indexOf(Math.min(...ds))]
              },
              0,
            )
          : '') + pts.map(([x, y], i) => dot(x, y, 5, b ? B : colors[i])).join('')
      )
    },
    'Seed position',
  ),
  179: pic(
    'White noise',
    'Minimum spacing',
    'Increase the minimum gap between samples. Both panels keep 88 points, but rejecting close neighbors breaks up clusters.',
    (b, p) => dots(b ? p * 11 : 0),
    'Minimum gap',
    (p) => (11 * p).toFixed(1) + ' units',
  ),
  181: pic(
    'Cartesian grid',
    'Radius and angle',
    'Choose a column to highlight its matching spoke. The last column wraps back beside the first, and rows become concentric rings.',
    (b, p) => {
      const selected = Math.round(p * 13)
      return b
        ? loop(7, (i) => dot(120, 70, 7 + i * 8, V, 1.2)) +
            loop(14, (i) =>
              group(
                120,
                70,
                line(0, 0, 0, -56, i === selected ? C : S, i === selected ? 3 : 1.4),
                1,
                (i * 360) / 14,
              ),
            )
        : grid(14, 7, (i, j) => rect(20 + i * 14, 22 + j * 14, 12, 12, i === selected ? C : V))
    },
    'Column',
    (p) => String(1 + Math.round(p * 13)) + ' · ' + Math.round((Math.round(p * 13) * 360) / 14) + '°',
  ),
  182: pic(
    'Hard floor cut',
    'Depth-based fade',
    'Reduce opacity where the dust sprite meets the floor to hide the intersection.',
    (b, p) =>
      line(16, 93, 224, 93, S, 3) +
      loop(69, (i) =>
        alpha(
          b ? Math.min(1, (69 - i) / (65 * p + 1)) : 1,
          line(
            120 - Math.sqrt(48 ** 2 - (i - 48) ** 2),
            24 + i,
            120 + Math.sqrt(48 ** 2 - (i - 48) ** 2),
            24 + i,
            V,
            1.5,
          ),
        ),
      ),
    'Fade width',
  ),
  183: pic(
    'Starting coordinates',
    'Moving with flow',
    'Follow the gold marks that start in one column. The middle of the current carries them farther than the slow water along both banks.',
    (moving, p) => {
      const shift = (i: number) => (moving ? p * (7 + 92 * sin((i * pi) / 6)) : 0)
      const bank = (y: number) =>
        loop(12, (i) => rock(14 + i * 19.2, y + noise(i + y) * 2 - 1, 0.64 + 0.21 * noise(i)))
      return (
        rect(9, 15, 222, 110, '#183b57') +
        rect(9, 38, 222, 64, '#174965') +
        rect(9, 56, 222, 27, '#155776') +
        grid(8, 7, (i, j) => {
          const x = 12 + ((i * 26 + shift(j) + 14 * noise(j)) % 202)
          return alpha(0.65, line(x, 31 + j * 13, x + 9 + 7 * sin((j * pi) / 6), 31 + j * 13, C, 2))
        }) +
        bank(13) +
        bank(127) +
        (moving ? loop(14, (i) => dot(72, 28 + i * 6.5, 1.4, W)) : '') +
        plot(7, (i) => [72 + shift(i), 31 + i * 13], O, 2) +
        loop(
          7,
          (i) =>
            line(66 + shift(i), 31 + i * 13, 78 + shift(i), 31 + i * 13, B, 7) +
            line(66 + shift(i), 31 + i * 13, 78 + shift(i), 31 + i * 13, O, 4),
        )
      )
    },
    'Advection time',
  ),
  184: pic(
    'Cool air',
    'Rising heat',
    'Watch the vertical rails over the grille. Heat shifts the sampled background sideways in a narrow plume, leaving the outer rails and their supports still.',
    (heated, p) => {
      const k = heated ? p : 0
      return (
        rect(13, 15, 214, 99, D) +
        rect(13, 51, 214, 12, '#405176') +
        loop(11, (i) => {
          const x = 20 + i * 20
          const amp = Math.exp(-((i - 5) ** 2) / 4) * k * 13
          const rail = (j: number) => [x + amp * sin((j * pi) / 48) * sin(j * 0.37 + i * 0.67), 17 + 2 * j]
          return plot(49, rail, B, 9) + plot(49, rail, i % 2 ? C : W, 3)
        }) +
        rect(9, 10, 222, 9, S) +
        rect(9, 109, 222, 9, S) +
        (k ? alpha(k, soft(8, rect(84, 90, 72, 29, O))) : '') +
        rect(74, 108, 92, 21, B) +
        loop(8, (i) => rect(78 + i * 11, 112, 7, 13, S) + alpha(k, rect(78 + i * 11, 112, 7, 13, O)))
      )
    },
    'Heat strength',
  ),
  185: pic(
    'Undisturbed grid',
    'Expanding front',
    'Only the annulus around the shock front pushes samples outward. Everything behind it settles back.',
    (b, p) =>
      grid(19, 11, (i, j) => {
        const x = i * 12 - 108,
          y = j * 11 - 55,
          d = Math.hypot(x, y),
          k = b ? 1 + 0.36 * Math.exp(-((d - 67 * p) ** 2) / 39) : 1
        return dot(120 + x * k, 70 + y * k, 2, k > 1.12 ? O : V)
      }) + (b ? dot(120, 70, 67 * p, O, 1) : ''),
    'Wave time',
  ),
  186: pic(
    'Unmasked lamp',
    'Grating cookie',
    'Add dark bars to the light texture. Each one suppresses a wider stripe on the floor as the beam spreads.',
    (b, p) => {
      const bars = 1 + Math.round(p * 8),
        period = 166 / bars
      return (
        lamp(120, 19) +
        solid('M120 27L37 115H203Z', '#ffb65138') +
        rect(37, 115, 166, 8, O) +
        (b
          ? rect(78.5, 67, 83, 8, O, 0) +
            loop(bars, (i) => {
              const x = 37 + (i + 0.25) * period,
                mask = 120 + (x - 120) / 2
              return (
                solid(
                  'M' + mask + ' 71L' + x + ' 115h' + period / 2 + 'L' + (mask + period / 4) + ' 71Z',
                  B,
                ) +
                rect(x, 115, period / 2, 8, B, 0) +
                rect(mask, 67, period / 4, 8, B, 0)
              )
            })
          : '')
      )
    },
    'Dark bars',
    (p) => String(1 + Math.round(8 * p)),
  ),
  187: pic(
    'Emissive specks',
    'Local particle lights',
    'A few bright embers also light the nearby wall. The other specks remain emissive only.',
    (b, p) =>
      rect(16, 20, 208, 100, D) +
      loop(19, (i) => {
        const x = 27 + noise(i) * 186,
          y = 30 + noise(i + 77) * 80
        return (b && i < 4 ? alpha(p, soft(11, dot(x, y, 19, O))) : '') + star(x, y, i < 4 ? 0.75 : 0.29, W)
      }),
    'Light power',
  ),
  188: pic(
    'Density field',
    'Advected smoke',
    'A rotating velocity field carries a concentration of smoke around the center without changing the source.',
    (b, p) =>
      loop(130, (i) => {
        const a = noise(i) * 6.28,
          r = noise(i + 4) * 20,
          x = 38 + r * cos(a),
          y = r * sin(a)
        return group(120, 70, alpha(0.34, dot(x, y, 5, C)), 1, b ? p * (x * 4 + y) : 0)
      }) + dot(120, 70, 4, O),
    'Advection time',
  ),
  189: pic(
    'Density slices',
    'Volume lookup',
    'Each layer stores a different cross-section. The highlighted index selects the depth to sample.',
    (b, p) => {
      const n = Math.round(5 * p)
      const slice = (i: number) =>
        solid('M-55 0L0 -24 55 0 0 24Z', i === n ? V : D) + oval(0, 0, 14 + 15 * sin(i * 0.6), 9, C)
      return b
        ? group(120, 70, slice(n), 1.75)
        : loop(6, (i) => group(82 + 14 * i, 95 - i * 11, alpha(i === n ? 1 : 0.32, slice(i))))
    },
    'Slice index',
  ),
}
function perlin(x: number) {
  const i = Math.floor(x),
    u = x - i,
    f = u ** 3 * (u * (6 * u - 15) + 10)
  return 2 * ((1 - f) * u * (noise(i) * 2 - 1) + f * (u - 1) * (noise(i + 1) * 2 - 1))
}
function dots(gap: number) {
  const pts: number[][] = []
  let s = ''
  for (let i = 0; pts.length < 88 && i < 600; i++) {
    const x = 20 + 200 * noise(i),
      y = 14 + 112 * noise(i + 701)
    if (gap && pts.some(([a, b]) => Math.hypot(a - x, b - y) < gap)) continue
    pts.push([x, y])
    s += dot(x, y, 2.4, C)
  }
  return s
}
