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
  arrow,
  plot,
  poly,
  star,
  soft,
  glow,
  box,
  gem,
  tree,
  actor,
  hill,
  solid,
  sphere,
  wall,
  floor,
  V,
  C,
  O,
  P,
  W,
  B,
  D,
  S,
  hue,
  type Plates,
} from './ink'
const guard = (open: boolean, c = V) =>
  actor(108, 119, 1.58, c) +
  poly(86, 83, 21, 6, c) +
  group(open ? 151 : 119, 71, rect(-2, -30, 4, 74, c) + solid('M-7 -26L0 -47 7 -26Z', c), 1, open ? 11 : 0) +
  line(119, 79, open ? 151 : 120, 73, c, 8)
const gate = (x: number, y: number, c: string) => group(x, y, path('M-18 0V-35A18 18 0 0 1 18 -35V0', c, 8))
const scene = (t: number) =>
  rect(0, 0, 240, 140, hue(t, 35)) +
  dot(161, 49, 22, hue(t + 30, 83)) +
  hill(80, hue(t, 26)) +
  hill(108, hue(t, 17), 2) +
  tree(50, 129, 1.9, hue(t, 12)) +
  tree(80, 113, 1, hue(t, 18))
const crate = (c: string) =>
  rect(67, 21, 106, 98, c, 5) + path('M73 28H167V112H73ZM76 31L165 110M165 31L76 110', D, 6)
const ball = (flat: boolean) =>
  flat
    ? dot(120, 70, 53, '#432d74') + oval(111, 61, 44, 43, V) + oval(96, 42, 19, 12, '#dac8ff')
    : sphere(120, 70, 53, V, 0.8)
const mesh = (n: number, teeth = false) => {
  const radius = (i: number) => (teeth && i % 4 < 2 ? 44 : 55)
  const angle = (2 * pi) / n
  return loop(n, (i) => {
    const r = radius(i + 1)
    return group(
      120,
      70,
      solid(`M0 0L0 ${-radius(i)} ${r * sin(angle)} ${-r * cos(angle)}Z`, i % 2 ? V : '#8667dc') +
        line(0, 0, 0, -radius(i), D, 1),
      1,
      (i * 360) / n,
    )
  })
}
const bevel = (w: number) =>
  solid('M38 115V45H' + (185 - w) + 'L185 ' + (45 + w) + 'V115Z', '#7460bf') +
  path('M38 45H' + (185 - w) + 'L185 ' + (45 + w) + 'V115', V, 4) +
  line(185 - w, 45, 185, 45 + w, O, 4)
const hull = (x: number) => group(x, 72, poly(0, 0, 44, 6, V) + poly(0, 0, 36, 6, D) + dot(0, 0, 18, C))
export const art: Plates = {
  1: pic(
    'Guardian • stable',
    'Scout • agile',
    'Broad shoulders give way to sharp angles. Both designs use the same head height.',
    (b) =>
      floor +
      dot(120, 33, 12, O) +
      (b
        ? solid('M120 46L152 82 110 67 85 81Z', C) + path('M117 65L91 112M127 63L153 110', C, 9)
        : rect(78, 47, 84, 46, V, 6) + rect(86, 87, 27, 27, V) + rect(127, 87, 27, 27, V)) +
      rect(111, 30, 18, 5, B),
  ),
  2: pic(
    'Merged weapon',
    'Readable silhouette',
    'Move the lance away from the torso to recover its outline.',
    (b) => floor + guard(b),
  ),
  4: pic(
    'Cold passage',
    'Warm release',
    'The horizon and tree line stay fixed. A change of palette turns the same view into a new story beat.',
    (b, p) => scene(b ? 224 + 170 * p : 224),
    'Palette shift',
  ),
  5: pic(
    'Three competing doors',
    'A clear destination',
    'The brightest contrast moves to the usable arch, drawing the eye even at thumbnail size.',
    (b, p) =>
      floor +
      loop(3, (i) =>
        alpha(!b ? 1 : i === 1 ? 1 : 1 - 0.88 * p, gate(54 + i * 66, 110, i === 1 && b ? O : V)),
      ) +
      (b ? alpha(p, glow(120, 88, 28, O) + gem(120, 88, 0.43, O)) : ''),
    'Emphasis',
  ),
  6: pic(
    'Tangent edges',
    'Open sky',
    'The opening between the towers frames the distant beacon. Closing the gap hides its shape.',
    (b, p) =>
      hill(100, D) +
      glow(120, 66, 21) +
      gem(120, 65, 0.7, O) +
      loop(2, (i) =>
        group(
          (i ? 120 : 35) + (i ? 1 : -1) * (b ? p * 40 : 0),
          0,
          rect(0, 24, 85, 116, S) + rect(-3, 19, 91, 14, V) + rect(31, 52, 21, 37, D),
        ),
      ),
    'Gap',
  ),
  7: pic(
    'Smooth surface',
    'Ink hatching',
    'Ink strokes get closer together on the dark side of the sphere.',
    (b) =>
      b
        ? dot(120, 70, 54, '#efe5c8') +
          loop(31, (i) => {
            const x = -49 + Math.sqrt(i / 31) * 102,
              y = Math.sqrt(54 ** 2 - x * x)
            return group(120, 70, line(x, -y, x, y, B, 1.5), 1, 34)
          }) +
          dot(120, 70, 54, V, 3)
        : ball(false),
  ),
  8: pic(
    'Continuous light',
    'Three tone bands',
    'Flat steps replace a continuous falloff across the sphere.',
    ball,
  ),
  9: pic(
    'Round shading',
    'Cartoon face',
    'A graphic shadow and painted eye glints keep the expression readable.',
    (b) =>
      (b ? ball(true) : sphere(120, 70, 53, V)) +
      loop(2, (i) => oval(100 + 40 * i, 67, 6, 11, B) + (b ? dot(102 + 40 * i, 62, 3, W) : '')) +
      path('M105 87Q120 98 135 87', B, 4),
  ),
  10: pic(
    'Light input',
    'Color lookup',
    'Each shade below the strip comes from the same horizontal position in the ramp.',
    (b, p) =>
      loop(80, (i) => {
        const c = b ? (i < 65 * p ? V : i < 70 ? P : O) : color(i / 79)
        return rect(20 + 2.5 * i, 20, 2.7, 18, c, 0) + rect(20 + 2.5 * i, 55, 2.7, 62, c, 0)
      }) + arrow(20 + 162 * p, 40, 20 + 162 * p, 55, W),
    'First threshold',
  ),
  11: pic(
    'Flat wood',
    'Painted wear',
    'Broken strokes follow the grain. Paint chips collect on the raised edges.',
    (b) =>
      crate('#bd7645') +
      (b
        ? loop(33, (i) => {
            const x = 76 + 87 * noise(i),
              y = 30 + i * 2.35
            return path('M' + x + ' ' + y + 'q-7 -3 -12 0', i % 3 ? '#744631' : O, 1.3)
          }) + path('M68 45V23H105M156 23H171V61M69 94V117H88', O, 3)
        : ''),
  ),
  12: pic(
    'Soft catchlight',
    'Graphic glint',
    'A sharp star replaces the soft circular highlight on the iris.',
    (b, p) =>
      solid('M35 72Q120 -15 205 72Q120 157 35 72', W) +
      dot(120, 72, 39, V) +
      dot(120, 72, 24, B) +
      (b ? star(102, 53, 0.8 + p, W) : soft(5, dot(102, 53, 10, W))),
    'Glint size',
  ),
  13: pic(
    'Sphere in cross-section',
    'Grazing rim',
    'Gold sight lines meet the surface. Where the cyan normals turn away from the viewer, the rim brightens.',
    (b, p) =>
      b
        ? sphere(120, 70, 51, D, 0.1) +
          loop(12, (i) => alpha((12 - i) / 12, dot(120, 70, 51 - i * (1.9 - 1.6 * p), C, 2)))
        : dot(145, 70, 44, D) +
          loop(3, (i) => {
            const a = (i - 1) * 1.23
            const x = 145 - 44 * cos(a),
              y = 70 + 44 * sin(a)
            return (
              line(145, 70, x, y, S, 1) +
              arrow(24, y, x, y, O) +
              arrow(x, y, x - 24 * cos(a), y + 24 * sin(a), C) +
              dot(x, y, 2.5, W)
            )
          }),
    'Rim tightness',
  ),
  14: pic(
    'Original mesh',
    'Expanded back faces',
    'Only the part of the larger dark shell extending past the front mesh is visible.',
    (b, p) =>
      rect(31, 8, 178, 124, S, 8) +
      (b ? group(120, 70, poly(0, 0, 41 + 12 * p, 6, B), 1) : '') +
      poly(120, 70, 41, 6, C) +
      gem(120, 70, 1.4, V),
    'Extrusion',
  ),
  15: pic(
    'Surface colors',
    'Detected transitions',
    'The filter picks up both the outer edge and the inner painted shapes.',
    (b) =>
      b
        ? alpha(0.9, hull(120)) +
          poly(120, 72, 43, 6, B) +
          poly(120, 72, 39, 6, C) +
          poly(120, 72, 37, 6, B) +
          dot(120, 72, 18, C, 2)
        : hull(120),
  ),
  16: pic(
    'Different depths',
    'Depth jump only',
    'The emblem and the door share a depth. Only the boundary against the background survives.',
    (b) =>
      b
        ? path('M73 117V26H167V117Z', C, 4)
        : rect(26, 12, 188, 116, D) + rect(73, 26, 94, 91, S) + gem(120, 72, 1.3, O),
  ),
  17: pic(
    'Ally behind cover',
    'Occluded fragments',
    'The hidden part of the ally is tinted while the visible head keeps its original color.',
    (b) =>
      actor(120, 121, 1.8) +
      wall(50, 49, 140, 75) +
      (b ? alpha(0.85, actor(120, 121, 1.8, C)) + dot(120, 29, 16.2, V) + rect(111, 23.8, 23.4, 9, B) : ''),
  ),
  18: pic(
    'Matching uniforms',
    'Squad insignia',
    'Colored shoulder plates and different emblems identify the two teams independently of body color.',
    (b) =>
      loop(2, (i) =>
        group(
          77 + 86 * i,
          113,
          actor(0, 0, 1.45, S) +
            (b ? rect(-22, -55, 44, 13, i ? O : C, 5) + poly(0, -37, 7, i ? 4 : 3, i ? O : C) : ''),
        ),
      ),
  ),
  19: pic(
    'Hue alone',
    'Symbols and contrast',
    'A ring and a cross carry the distinction even when the hues are hard to tell apart.',
    (b) =>
      dot(76, 70, 34, b ? C : '#bd874d') +
      dot(164, 70, 34, b ? '#754ea7' : '#9b8b49') +
      (b ? dot(76, 70, 17, B, 6) + path('M152 58L176 82M176 58L152 82', W, 6) : ''),
  ),
  20: pic(
    'World position',
    'Clamped marker',
    'When the objective leaves the viewport, the indicator stays at the safe edge and points toward it.',
    (b, p) => {
      const dx = 42 + 77 * p
      const scale = b ? Math.min(1, 77 / dx) : 1
      const x = 110 + dx * scale,
        y = 68 - 26 * scale
      return (
        rect(34, 22, 166, 96, D, 6) +
        actor(110, 106, 0.96) +
        line(110, 68, x, y, S, 1) +
        (scale < 1 ? poly(x, y, 10, 3, O, 90 - (Math.atan2(26, dx) * 180) / pi) : gem(x, y, 0.53, O))
      )
    },
    'Target position',
  ),
  21: pic(
    'Base topology',
    'Dense source',
    'Closely spaced triangles hold the small cuts along the outside edge.',
    (b) => mesh(b ? 48 : 10, b),
  ),
  22: pic(
    'Detailed outline',
    'Reduced mesh',
    'Straight edges become visible first around the silhouette as triangles are removed.',
    (b, p) => mesh(b ? Math.round(4 + 16 * p) : 42),
    'Side count',
  ),
  23: pic(
    'Clay block',
    'Brush impression',
    'The brush pulls a ridge out of the surface. The falloff sets how far the surrounding clay follows.',
    (b, p) =>
      loop(9, (i) =>
        plot(
          70,
          (j) => [
            15 + 3 * j,
            50 + i * 7 - (b ? (35 - 2 * Math.abs(i - 4)) * Math.exp(-((j - 34) ** 2) / (10 + 110 * p)) : 0),
          ],
          i === 5 ? O : V,
          1.5,
        ),
      ),
    'Brush radius',
  ),
  24: pic(
    'Grid across an eye',
    'Loops around an eye',
    'The new loops follow the eyelid. An animator can now close the opening by moving the upper and lower arcs together.',
    (b) =>
      b
        ? loop(6, (i) => oval(120, 70, 36 + 11 * i, 9 + 8 * i, i ? V : C, 1.4)) +
          loop(16, (i) =>
            line(
              120 + 36 * cos((i * pi) / 8),
              70 + 9 * sin((i * pi) / 8),
              120 + 91 * cos((i * pi) / 8),
              70 + 49 * sin((i * pi) / 8),
              V,
              1,
            ),
          )
        : grid(8, 4, (i, j) => group(30 + i * 23, 26 + j * 28, path('M0 0L23 28H0V0H23', S, 1))) +
          oval(120, 70, 36, 9, C, 2),
  ),
  25: pic(
    'Control cage',
    'Rounded limit shape',
    'Bring the cyan support edges closer to the corners of the cage. The smoothed outline holds a tighter curve.',
    (b, p) => {
      const d = 43 - 34 * p
      return (
        rect(49, 23, 142, 94, V, b ? d : 1) +
        rect(54, 28, 132, 84, B, b ? d - 5 : 1) +
        (b
          ? ''
          : loop(2, (i) => {
              const x = i ? 191 - d : 49 + d,
                y = i ? 117 - d : 23 + d
              return line(x, 23, x, 117, C, 1.5) + line(49, y, 191, y, C, 1.5)
            })) +
        loop(4, (i) => dot(i % 2 ? 191 : 49, i < 2 ? 23 : 117, 4, O))
      )
    },
    'Edge support',
  ),
  26: pic(
    'Sharp corner',
    'Beveled edge',
    'A new face catches a strip of light along the corner.',
    (b, p) => bevel(b ? 3 + p * 47 : 0),
    'Bevel width',
  ),
  27: pic(
    'Averaged normals',
    'Face-weighted normals',
    'At the left end of the bevel the normal leans toward the large top face, keeping the panel reflection flat.',
    (b) =>
      bevel(25) +
      arrow(96, 45, 96, 12) +
      arrow(160, 45, b ? 163 : 176, 12) +
      arrow(185, 70, 219, b ? 68 : 54),
  ),
  28: pic(
    'Solid casing',
    'Panel cuts and vents',
    'Inset seams separate the rigid cover from the frame. Narrow vents cut across the center panel.',
    (b) =>
      rect(35, 21, 170, 98, S, 13) +
      (b
        ? rect(45, 28, 150, 84, B, 10) +
          rect(49, 31, 142, 78, V, 9) +
          loop(6, (i) => rect(72 + 18 * i, 48, 8, 44, D, 4)) +
          loop(4, (i) => dot(i % 2 ? 182 : 57, i < 2 ? 40 : 100, 3, D))
        : ''),
  ),
  29: pic(
    'Overlapping views',
    'Triangulated feature',
    'Two camera rays meet at the same distinctive corner. Their intersection locates it in space.',
    (b, p) =>
      box(120, 55, 1.12) +
      loop(2, (i) => {
        const x = 120 + (i ? 1 : -1) * (22 + 75 * p)
        return (
          solid('M' + x + ' 114L87 20 153 20Z', '#79deec22') +
          rect(x - 9, 108, 18, 12, C) +
          (b ? line(x, 109, 120, 31, O) : '')
        )
      }) +
      dot(120, 31, 4, O),
    'Camera baseline',
  ),
  30: pic(
    'Loose components',
    'Assembled ship',
    'Watch the yellow pods. Spreading them along the wing rails opens a cargo gap without changing either engine.',
    (built, p) => {
      const rail = built ? 31 + p * 48 : 91
      const engine =
        rect(-10, 22, 20, 10, D, 1) +
        rect(-8, 28, 16, 4, C, 1) +
        path('M-12 -20 L-7 -30 L7 -30 L12 -20 V20 L8 25 H-8 L-12 20 Z', B, 2, O) +
        solid('M6 -27 L11 -19 V19 L7 23 H4Z', '#d68641') +
        rect(-12, -14, 24, 7, D, 1) +
        rect(-9, -12, 18, 2, C, 1) +
        loop(4, (i) => rect(-7, 4 + 4 * i, 14, 2, D, 1))
      const hull =
        path('M0 -50 L10 -32 L19 7 L16 36 H-16 L-19 7 L-10 -32 Z', B, 2, S) +
        solid('M0 -47 L0 33 H-14 L-17 8 L-9 -31Z', V) +
        rect(-12, 10, 24, 23, D, 3) +
        loop(3, (i) => rect(-9, 14 + i * 6, 18, 2, S, 1))
      const cockpit =
        path('M0 -20 Q12 -10 10 5 L6 11 H-6 L-10 5 Q-12 -10 0 -20Z', B, 3, C) + line(-5, 1, -1, -10, W, 2)
      const wing = path('M-61 7 L-55 -4 L-15 -12 H15 L55 -4 L61 7Z', B, 2, S) + rect(-58, 1, 116, 3, V)
      return group(
        120,
        70,
        group(0, built ? 0 : 52, wing) +
          (built ? rect(-rail, 0, 2 * rail, 5, D) + rect(-rail, 1, 2 * rail, 1, C) : '') +
          group(0, built ? 0 : 6, hull, built ? 1 : 0.84) +
          group(0, built ? -12 : -50, cockpit, built ? 1 : 0.8) +
          loop(2, (i) => group((i ? 1 : -1) * rail, 10, engine)),
      )
    },
    'Engine spacing',
  ),
  31: pic(
    'Trim sheet',
    'Repeated border',
    'A single decorative strip wraps around four sides of a frame.',
    (b) => {
      const strip = rect(-52, -6, 104, 12, V) + loop(7, (i) => poly(-45 + 15 * i, 0, 5, 4, D))
      return b
        ? loop(4, (i) => group(120, 70, group(0, -50, strip), 1, i * 90))
        : loop(5, (i) => group(120, 24 + i * 23, i === 2 ? strip : rect(-52, -6, 104, 12, i % 2 ? S : D)))
    },
  ),
  32: pic(
    'Separate sprites',
    'Packed atlas',
    'The four sprites share one texture. Wider gutters leave room to extend border colors and reduce bleeding between sprites.',
    (b, p) =>
      (b ? rect(62, 12, 116, 116, S, 5) + rect(64, 14, 112, 112, B, 4) : '') +
      loop(4, (i) => {
        const d = b ? 22 + 8 * p : 33
        return group(
          120 + (i % 2 ? d : -d) * (b ? 1 : 1.55),
          70 + (i < 2 ? -d : d),
          rect(-21, -21, 42, 42, D) +
            [gem(0, 0, 0.8), star(0, 0, 1.2), dot(0, 0, 12, V), poly(0, 0, 14, 6, P)][i],
        )
      }),
    'Padding',
  ),
}
