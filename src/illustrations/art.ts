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
const guard = (reach: number, c = V) =>
  actor(108, 119, 1.58, c) +
  poly(86, 83, 21, 6, c) +
  group(119 + 35 * reach, 71, rect(-2, -30, 4, 74, c) + solid('M-7 -26L0 -47 7 -26Z', c), 1, 13 * reach) +
  line(119, 79, 119 + 35 * reach, 73, c, 8)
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
const hull = (x: number) => group(x, 72, poly(0, 0, 44, 6, V) + poly(0, 0, 36, 6, D) + dot(0, 0, 18, S))
export const art: Plates = {
  1: pic(
    'Guardian • stable',
    'Scout • agile',
    'Widen the guardian and sharpen the scout’s angles. Watch how the two roles diverge while head size stays constant.',
    (b, p) =>
      floor +
      dot(120, 33, 12, O) +
      (b
        ? solid(
            `M${96 + 23 * p} 47H${144 - 23 * p}L${144 + 11 * p} 87L120 ${87 - 20 * p}L${96 - 11 * p} 87Z`,
            C,
          ) +
          line(110, 75, 110 - 23 * p, 110, C, 12 - 4 * p) +
          line(130, 75, 130 + 23 * p, 110, C, 12 - 4 * p)
        : rect(96 - 23 * p, 47, 48 + 46 * p, 40 + 6 * p, V, 4) +
          rect(104 - 15 * p, 80, 12 + 15 * p, 36, V) +
          rect(124, 80, 12 + 15 * p, 36, V)) +
      rect(111, 30, 18, 5, B),
    'Shape contrast',
  ),
  2: pic(
    'Merged weapon',
    'Readable silhouette',
    'Move the lance away from the torso to recover its outline.',
    (b, p) => floor + guard(b ? p : 0),
    'Lance separation',
  ),
  4: pic(
    'Cold passage',
    'Warm release',
    'The horizon and tree line stay fixed. A change of palette turns the same view into a new story beat.',
    (b, p) => scene(b ? 224 + 170 * p : 224),
    'Palette shift',
  ),
  5: pic(
    'Equal emphasis',
    'Guided route',
    'Three portals compete at first. Follow the gold path as the outside doorways lose contrast. The center entrance stays in the same place.',
    (b, p) => {
      const k = b ? p : 0
      return (
        rect(0, 0, 240, 140, '#252441', 0) +
        wall(2, 8, 238, 84, '#3b3c63') +
        solid('M0 94H240V140H0Z', '#1b2038') +
        loop(7, (i) => line(120 + (i - 3) * 29, 94, 120 + (i - 3) * 59, 140, S, 0.65)) +
        path('M0 106H240 M0 126H240', S, 0.65) +
        alpha(k, solid('M103 94H137L162 140H78Z', '#e7a84888') + glow(120, 76, 53)) +
        loop(3, (i) =>
          group(
            54 + i * 66,
            94,
            path('M-18 0V-35A18 18 0 0 1 18 -35V0Z', B, 5, B) +
              alpha(
                i === 1 ? 1 : 1 - 0.88 * k,
                gate(0, 0, i === 1 && k ? O : V) +
                  rect(-24, -3, 48, 5, W, 1) +
                  poly(0, -54, 8, 4, i === 1 && k ? O : V) +
                  (i === 1 ? alpha(k, glow(0, -24, 24) + gem(0, -24, 0.64, O)) : ''),
              ),
          ),
        )
      )
    },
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
    'Increase the stroke count and watch the shadow side darken first as the lines crowd together.',
    (b, p) => {
      const count = 7 + Math.round(30 * p)
      return b
        ? dot(120, 70, 54, '#efe5c8') +
            loop(count, (i) => {
              const x = -49 + Math.sqrt(i / count) * 102,
                y = Math.sqrt(54 ** 2 - x * x)
              return group(120, 70, line(x, -y, x, y, B, 1.5), 1, 34)
            }) +
            dot(120, 70, 54, V, 3)
        : ball(false)
    },
    'Hatch density',
  ),
  8: pic(
    'Continuous light',
    'Stepped lighting',
    'Watch the hard boundaries move closer together as the ramp gains more tones. The light stays above and to the left.',
    (b, p) => {
      if (!b) return ball(false)
      const count = 2 + Math.round(6 * p)
      return loop(count, (i) => {
        const k = i / (count - 1)
        return dot(120 - 20 * k, 70 - 23 * k, 53 - 38 * k, hue(256, 30 + 59 * k))
      })
    },
    'Tone count',
    (p) => String(2 + Math.round(6 * p)),
  ),
  9: pic(
    'Round shading',
    'Cartoon face',
    'Turn the light. The graphic shadow moves across the face while the painted eye glints stay with the eyes.',
    (b, p) =>
      group(120, 70, group(-120, -70, b ? ball(true) : sphere(120, 70, 53, V)), 1, 125 * p - 25) +
      loop(2, (i) => oval(100 + 40 * i, 67, 6, 11, B) + (b ? dot(102 + 40 * i, 62, 3, W) : '')) +
      path('M105 87Q120 98 135 87', B, 4),
    'Light angle',
  ),
  10: pic(
    'Light input',
    'Color lookup',
    'Each facet samples the strip above it. Move the white marker. In the lookup view, values before the marker turn violet while the brightest facets stay gold.',
    (b, p) => {
      const threshold = 0.8 * p
      const c = (k: number) => (!b ? color(0.14 + 0.86 * k) : k < threshold ? V : k < 0.87 ? P : O)
      return (
        loop(40, (i) => rect(15 + i * 5.25, 16, 5.5, 17, c((i + 0.5) / 40), 0)) +
        group(
          15 + threshold * 210,
          0,
          path('M0 10V38', B, 6) + path('M0 10V38', W, 2) + solid('M-5 38H5L0 44Z', W),
        ) +
        loop(11, (i) => {
          const a = pi * (1 - i / 11),
            d = pi * (1 - (i + 1) / 11)
          const x = 120 + 85 * cos(a),
            y = 117 - 65 * sin(a),
            x2 = 120 + 85 * cos(d),
            y2 = 117 - 65 * sin(d)
          const m = Math.max(0, cos((a + d) / 2 - 1.08))
          return path(`M120 117L${x} ${y}L${x2} ${y2}Z`, B, 1, c(m))
        }) +
        path('M35 119H205', S, 3) +
        arrow(195, 51, 172, 78, C, 2.4)
      )
    },
    'First threshold',
    (p) => Math.round(p * 80) + '%',
  ),
  11: pic(
    'Flat wood',
    'Painted wear',
    'Build up pale chips along the exposed corners. The grain and wear are painted marks on the same flat face.',
    (b, p) =>
      crate('#bd7645') +
      (b
        ? loop(33, (i) => {
            const x = 76 + 87 * noise(i),
              y = 30 + i * 2.35
            return path('M' + x + ' ' + y + 'q-7 -3 -12 0', i % 3 ? '#744631' : O, 1.3)
          }) +
          loop(4, (i) =>
            group(
              i % 2 ? 171 : 69,
              i < 2 ? 23 : 117,
              loop(Math.round(p * 9), (j) => {
                const d = j * 4
                const sx = i % 2 ? -1 : 1,
                  sy = i < 2 ? 1 : -1
                return (
                  line(sx * d, 0, sx * (d + 2.7), sy * noise(j + i) * 2, O, 2 + noise(j) * 2) +
                  line(0, sy * d, sx * noise(j * 4) * 2, sy * (d + 2), O, 2)
                )
              }),
            ),
          )
        : ''),
    'Corner wear',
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
    'Raise the cutoff. The faint disk boundary falls below the threshold before the bright outer rim. This sketch tests contrast between flat regions.',
    (b, p) =>
      b
        ? poly(120, 72, 45, 6, C) +
          poly(120, 72, 42, 6, B) +
          (p < 0.92 ? poly(120, 72, 37, 6, C) + poly(120, 72, 34, 6, B) : '') +
          (p < 0.62 ? dot(120, 72, 18, C, 2) : '')
        : hull(120),
    'Contrast cutoff',
  ),
  16: pic(
    'Painted emblem',
    'Depth edges',
    'Pull the door away from the back wall. A depth edge appears above 28% separation in this example. The painted emblem stays flush.',
    (b, p) =>
      b
        ? rect(26, 12, 188, 116, B) + (p > 0.28 ? path('M73 117V26H167V117Z', C, 4) : '')
        : rect(26, 12, 188, 116, D) + rect(73, 26, 94, 91, color(0.26 + 0.38 * p)) + gem(120, 72, 1.3, O),
    'Depth separation',
  ),
  17: pic(
    'Ally behind cover',
    'Occluded fragments',
    'Raise the wall. Cyan marks only the part behind cover while the exposed portion keeps its original color.',
    (b, p) => {
      const top = 126 - 79 * p
      return (
        actor(120, 121, 1.8) +
        rect(50, top, 140, 126 - top, D, 0) +
        wall(50, top, 140, 126 - top) +
        (b
          ? `<g style="clip-path:inset(${top - 13}px 0 0 0)">${alpha(0.84, actor(120, 121, 1.8, C))}</g>`
          : '')
      )
    },
    'Cover height',
  ),
  18: pic(
    'Matching uniforms',
    'Squad insignia',
    'Widen the team colors across the shoulders. The triangle and diamond keep the squads distinct even when the colored bands disappear.',
    (b, p) =>
      loop(2, (i) =>
        group(
          77 + 86 * i,
          113,
          actor(0, 0, 1.45, S) +
            (b ? rect(-24 * p, -55, 48 * p, 13, i ? O : C, 5) + poly(0, -37, 8, i ? 4 : 3, i ? O : C) : ''),
        ),
      ),
    'Team color coverage',
  ),
  19: pic(
    'Hue alone',
    'Symbols and contrast',
    'Bring the hues together. The symbols still identify each target. This checks for redundant cues without simulating a specific vision condition.',
    (b, p) =>
      dot(76, 70, 34, hue(32, b ? 72 : 56)) +
      dot(164, 70, 34, hue(32 + 140 * (1 - p), b ? 37 : 56)) +
      (b ? dot(76, 70, 17, B, 6) + path('M152 58L176 82M176 58L152 82', W, 6) : ''),
    'Hue similarity',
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
    'Sparse rim',
    'Dense source',
    'Compare the gold vertices along the rim. With four vertices per tooth, the dense source keeps narrow notches that the coarse silhouette loses.',
    (b) => {
      const n = b ? 48 : 12
      const rim = (i: number, r: number) => [120 + r * sin((2 * pi * i) / n), 70 - r * cos((2 * pi * i) / n)]
      const point = (i: number) => rim(i, b && i % 4 < 2 ? 45 : 55)
      return (
        oval(120, 122, 68, 6, '#090d1f') +
        loop(n, (i) => {
          const [x, y] = point(i),
            [u, v] = point(i + 1),
            [h, j] = rim(i, 23),
            [k, l] = rim(i + 1, 23)
          return (
            path(`M${h} ${j}L${x} ${y}L${u} ${v}L${k} ${l}Z`, '#48427a', 0.9, i % 2 ? V : '#8667dc') +
            line(h, j, u, v, '#5b529c', 0.8) +
            dot(x, y, b ? 1.5 : 2.5, O)
          )
        }) +
        dot(120, 70, 23, C, 2.5) +
        dot(120, 70, 16, S, 2)
      )
    },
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
    'Bring the lids together. The inner loops follow the blink while the outermost loop stays still. The grid shows where a cut would be needed.',
    (b, p) => {
      const opening = 20 - 19 * p
      return b
        ? loop(6, (i) => oval(120, 70, 36 + 11 * i, opening + ((49 - opening) * i) / 5, i ? V : C, 1.4)) +
            loop(16, (i) =>
              line(
                120 + 36 * cos((i * pi) / 8),
                70 + opening * sin((i * pi) / 8),
                120 + 91 * cos((i * pi) / 8),
                70 + 49 * sin((i * pi) / 8),
                V,
                1,
              ),
            )
        : grid(8, 4, (i, j) => group(30 + i * 23, 26 + j * 28, path('M0 0L23 28H0V0H23', S, 1))) +
            oval(120, 70, 36, opening, C, 2)
    },
    'Blink',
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
    'Widen the diagonal face between the top and side panels. The new strip faces the gold light, while the cyan guide marks the original corner.',
    (b, p) => {
      const d = b ? p * 42 : 0
      return (
        bevel(d) +
        path('M53 63H107M53 70H107M53 77H107', D, 3) +
        loop(2, (i) => dot(55 + i * 113, 100, 5, D) + line(53 + i * 113, 102, 57 + i * 113, 98, W, 1)) +
        (d
          ? path(`M${185 - d} 45H185V${45 + d}`, C, 1.4) +
            alpha(0.4, soft(4, line(185 - d, 45, 185, 45 + d, O, 10)))
          : '') +
        loop(3, (i) => {
          const x = 185 - d / 2 + (i - 1) * 11,
            y = 45 + d / 2 + (i - 1) * 11
          return arrow(x + 19, y - 22, x + 4, y - 5, O, 1.8)
        })
      )
    },
    'Bevel width',
  ),
  27: pic(
    'Equal face weights',
    'Larger face wins',
    'Follow the gold arrows at the bevel. With face weighting, they turn toward the cyan normals of the long flat panels. The outline is unchanged.',
    (b) =>
      bevel(25) +
      loop(8, (i) => line(48 + i * 13, 45, 48 + i * 13, 51, S, 1)) +
      arrow(94, 45, 94, 11, C, 2.5) +
      arrow(185, 99, 220, 99, C, 2.5) +
      arrow(160, 45, b ? 163 : 175, 11, O, 2.8) +
      arrow(185, 70, 219, b ? 67 : 55, O, 2.8) +
      dot(160, 45, 4, W) +
      dot(185, 70, 4, W) +
      path('M65 72H130L141 83V100H65Z', '#55458b', 2, '#443778') +
      loop(4, (i) => rect(75 + i * 15, 79, 8, 14, V, 2)),
  ),
  28: pic(
    'Solid casing',
    'Serviceable panel',
    'Read the angled front seam around the cover. The fasteners stay outside the vents, and the orange hinge sits along the top edge.',
    (b) => {
      const panel = 'M40 43L53 30H187L200 43V103L187 116H53L40 103Z'
      return (
        solid('M29 40L46 19H187L211 40V107L195 126H46L29 107Z', '#26294b') +
        path('M29 41L45 23H195L211 41V100L195 118H45L29 100Z', S, 3, '#636fa1') +
        path('M31 40L46 24H194L209 40', W, 2) +
        path('M44 117L30 101M196 117L210 101', D, 4) +
        (!b
          ? ''
          : path(panel, B, 3, V) +
            path('M60 106H181L190 97V80', '#7e63c1', 3) +
            loop(7, (i) =>
              group(
                74 + 14 * i,
                71,
                rect(-4, -21, 9, 44, W, 4) + rect(-4, -22, 9, 42, B, 4) + rect(-2, -18, 3, 33, D, 2),
                1,
                15,
              ),
            ) +
            loop(4, (i) =>
              group(
                i % 2 ? 182 : 58,
                i < 2 ? 43 : 99,
                dot(0, 0, 6, D) + dot(0, 0, 4, S) + line(-2, 1, 2, -1, W, 1.5),
              ),
            ) +
            loop(
              2,
              (i) =>
                rect(71 + 68 * i, 17, 29, 17, B, 4) +
                rect(72 + 68 * i, 19, 27, 11, O, 3) +
                line(75 + 68 * i, 22, 95 + 68 * i, 22, W, 1.3),
            ))
      )
    },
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
    'Change the motif spacing on one strip. All four sides of the frame update together because they share that strip.',
    (b, p) => {
      const count = 3 + Math.round(7 * p)
      const strip =
        rect(-52, -6, 104, 12, V) + loop(count, (i) => poly(-42 + (84 * i) / (count - 1), 0, 4, 4, D))
      return b
        ? loop(4, (i) => group(120, 70, group(0, -50, strip), 1, i * 90))
        : loop(5, (i) => group(120, 24 + i * 23, i === 2 ? strip : rect(-52, -6, 104, 12, i % 2 ? S : D)))
    },
    'Motif density',
    (p) => String(3 + Math.round(7 * p)),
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
