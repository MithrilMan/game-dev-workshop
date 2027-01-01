import { edgeBadge } from './edgeBadge'
import { bevelProfile } from './bevelProfile'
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
const crate = (c: string) =>
  rect(67, 21, 106, 98, c, 5) + path('M73 28H167V112H73ZM76 31L165 110M165 31L76 110', D, 6)
const toonFace = dot(120, 70, 53, '#432d74') + oval(111, 61, 44, 43, V) + oval(96, 42, 19, 12, '#dac8ff')
const mesh = (n: number) => {
  const r = 55
  const angle = (2 * pi) / n
  return loop(n, (i) => {
    return group(
      120,
      70,
      solid(`M0 0L0 ${-r} ${r * sin(angle)} ${-r * cos(angle)}Z`, i % 2 ? V : '#8667dc') +
        line(0, 0, 0, -r, D, 1),
      1,
      (i * 360) / n,
    )
  })
}
const bevel = (w: number) =>
  solid('M38 115V45H' + (185 - w) + 'L185 ' + (45 + w) + 'V115Z', '#7460bf') +
  path('M38 45H' + (185 - w) + 'L185 ' + (45 + w) + 'V115', V, 4) +
  line(185 - w, 45, 185, 45 + w, O, 4)
// Front of a cylindrical bracer. Use the same light height, scale and
// offset as the cel pass with two tones and no threshold shift.
const lightOnCuff = (angle: number, x: number) =>
  Math.max(0, 0.38 + 0.52 * cos(Math.asin(x) - (angle * pi) / 180))
const copper = (t: number) =>
  'rgb(' + [Math.round(92 + 158 * t), Math.round(43 + 141 * t), Math.round(47 + 29 * t)].join(',') + ')'
export const art: Plates = {
  1: pic(
    'Guardian · square',
    'Scout · triangular',
    'Start with matching bodies. Widen the guardian’s blocky stance and sharpen the scout’s angles. Which one feels faster at the same height?',
    (b, p) =>
      floor +
      dot(120, 33, 12, O) +
      (b
        ? solid(
            `M${96 + 23 * p} 47H${144 - 23 * p}L${144 + 11 * p} 87L120 ${87 - 20 * p}L${96 - 11 * p} 87Z`,
            V,
          ) +
          line(110, 75, 110 - 23 * p, 110 + 2 * p, V, 12 - 4 * p) +
          line(130, 75, 130 + 23 * p, 110 + 2 * p, V, 12 - 4 * p)
        : rect(96 - 23 * p, 47, 48 + 46 * p, 40 + 6 * p, V, 4) +
          rect(104 - 15 * p, 80, 12 + 15 * p, 36, V) +
          rect(124, 80, 12 + 15 * p, 36, V)) +
      rect(111, 30, 18, 5, B),
    'Shape contrast',
  ),
  2: pic(
    'Merged weapon',
    'Readable silhouette',
    'Pull the lance away from the head. The sliver of empty space lets you identify the weapon even when the figure and the shaft share one color.',
    (b, p) => floor + guard(b ? p : 0),
    'Lance separation',
    (p) => Math.round(35 * p) + ' px',
  ),
  3: pic(
    'Scattered tones',
    'Group the same tiles',
    'Both pictures have exactly the same number of light, middle and dark tiles. Bring the darks together and see when you can make out the arches against the mountains. Try looking from a distance.',
    (grouped, p) => {
      const tiles = [
        '000000000000000000000000000000',
        '000000000000000000000000022200',
        '000000000000000000000000020000',
        '000000100000000000002020202020',
        '000001110000000001002222222220',
        '000011111000000011102222220220',
        '001111111110011111112202222220',
        '111111111111111111112222222222',
        '221111111111111111122222222222',
        '222222222222222222222222222222',
        '222222222222222222222222222222',
        '222222211122221112222222222222',
        '222221111112211111221122222222',
        '222221111112211111221112222222',
        '222211111112211111221112222222',
        '222111111112211111221111222222',
      ].join('').split('')
      // Undo the same sequence of swaps as the reader moves towards the composed view.
      const swaps = Math.round(tiles.length * (grouped ? 1 - p : 1))
      for (let n = 0; n < swaps; n++) {
        const i = (n * 127) % tiles.length
        const j = (n * 197 + 31) % tiles.length
        const held = tiles[i]
        tiles[i] = tiles[j]
        tiles[j] = held
      }
      const paths = ['', '', '']
      tiles.forEach((value, i) => {
        paths[Number(value)] += 'M' + (i % 30) * 8 + ' ' + (6 + Math.floor(i / 30) * 8) + 'h8v8h-8Z'
      })
      return '<g shape-rendering="crispEdges">' +
        solid(paths[0], '#eeeeee') + solid(paths[1], '#999999') + solid(paths[2], '#262626') + '</g>'
    },
    'Tiles back in place',
    (p) => Math.round(p * 100) + '% of swaps undone',
    100,
  ),
  4: pic(
    'Light by the pine',
    'Light at the switch',
    'Walk up the hill in both versions. Which window can guide you to the switch? Look for the patch of light on the path too.',
    (late, p) => {
      const lit = p >= (late ? 0.8 : 0.2)
      const x = 20 + 150 * p
      return (
        rect(0, 0, 240, 140, '#213963', 0) +
        dot(100, 24, 16, '#ceeaff') +
        solid('M0 64L45 80L116 39L196 79L240 50V140H0Z', '#3c5a8e') +
        tree(50, 100, 1.32, '#182c4e') +
        tree(232, 92, 1.24, '#182c4e') +
        solid('M0 112L240 77V140H0Z', '#0c1e39') +
        solid('M0 117L202 87L216 92L0 132Z', '#435781') +
        solid('M161 92L168 42H201L211 85Z', '#112344') +
        solid('M156 46L183 23L211 46Z', '#080f29') +
        loop(4, (i) => group(183, 40, solid('M-1 0V-45H7V-14H1V0Z', '#090f27'), 1, 46 + i * 90)) +
        rect(178, 61, 13, 16, lit ? '#ffde84' : '#070d26', 1) +
        (lit ? glow(185, 69, 21, '#ffb22e') + solid('M178 88L191 86L171 99L122 106Z', '#f0af52') : '') +
        path('M147 98V79L154 75', '#dce9ff', 2) +
        dot(155, 74, 3, '#e6f4ff') +
        actor(x, 121 - 0.155 * x, 0.58, '#67fbe9') +
        rect(10, 8, 64, 19, '#101932', 4) +
        text(42, 21, lit ? 'Light on' : 'Light off', W, 12)
      )
    },
    'Walk to the mill',
    (p) =>
      Math.round(p * 100) + '% · ' + (p < 0.2 ? 'Before pine' : p < 0.8 ? 'First light on' : 'Both lights on'),
    50,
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
    'Touching towers',
    'Framed beacon',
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
    (p) => Math.round(80 * p) + ' px',
  ),
  7: pic(
    'Smooth shading',
    'Ink hatching',
    'Look at the lower right. The ink lines bunch up where the shaded sphere is darkest. More black strokes give the illusion of a deeper shadow.',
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
        : sphere(120, 70, 53, V, 0.8)
    },
    'Hatch density',
    (p) => 7 + Math.round(30 * p) + ' lines',
  ),
  8: pic(
    'Smooth shading',
    'Two tones',
    'Turn the lamp from 76° to 77°. The arrow points to the same spot on a curved arm guard. On the right, a value of 0.500 or more gets the light color. Watch the sample square below the guard.',
    (stepped, p) => {
      const angle = Math.round(p * 100)
      const value = lightOnCuff(angle, 0)
      const tone = (v: number) => (stepped ? Number(v >= 0.5) : v)
      return (
        solid('M112 6H128L120 17Z', W) +
        loop(153, (i) => {
          const x = (i - 76) / 76
          const y = 20 + 10 * Math.sqrt(1 - x * x)
          return rect(43.5 + i, y, 2.1, 60, copper(tone(lightOnCuff(angle, x))), 0)
        }) +
        loop(2, (i) => path('M44 ' + (20 + 60 * i) + 'a76 10 0 0 0 152 0', '#eeba72', 4)) +
        dot(120, 58, 4, B, 1.6) +
        dot(120, 58, 6, W, 1.2) +
        rect(18, 103, 34, 27, W, 3) +
        rect(20, 105, 30, 23, copper(tone(value)), 2) +
        text(
          142,
          121,
          stepped ? (value >= 0.5 ? 'Light tone' : 'Dark tone') : 'Input  ' + value.toFixed(3),
          W,
          14,
        )
      )
    },
    'Light angle',
    (p) => Math.round(p * 100) + '°',
    76,
  ),
  9: pic(
    'Round shading',
    'Cartoon face',
    'Turn the light. The graphic shadow moves across the face while the painted eye glints stay with the eyes.',
    (b, p) =>
      group(120, 70, group(-120, -70, b ? toonFace : sphere(120, 70, 53, V)), 1, 125 * p - 25) +
      loop(2, (i) => oval(100 + 40 * i, 67, 6, 11, B) + (b ? dot(102 + 40 * i, 62, 3, W) : '')) +
      path('M105 87Q120 98 135 87', B, 4),
    'Light rotation',
    (p) => Math.round(125 * p - 25) + '°',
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
            const x = 84 + 79 * noise(i),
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
    (p) => 2 * Math.round(9 * p) + ' marks each',
  ),
  12: pic(
    'Soft catchlight',
    'Graphic glint',
    'Grow the star over the pupil. The eye stays round, but the artist chooses the outline and size of the reflected sparkle.',
    (b, p) =>
      solid('M35 72Q120 -15 205 72Q120 157 35 72', W) +
      dot(120, 72, 39, V) +
      dot(120, 72, 24, B) +
      (b ? star(107, 58, 0.8 + p, W) : soft(5, dot(107, 58, 10, W))),
    'Glint height',
    (p) => Math.round(24 * (0.8 + p)) + ' px',
  ),
  13: pic(
    'Sphere in cross-section',
    'Grazing rim',
    'Look from the left along the gold rays. At the center the cyan normal points back at you. Near the edge it turns sideways. Raise the exponent to concentrate the glow at grazing angles.',
    (b, p) =>
      b
        ? sphere(120, 70, 51, D, 0.1) +
          loop(51, (i) => {
            const radius = 51 - i
            const nDotV = Math.sqrt(1 - (radius / 51) ** 2)
            return alpha((1 - nDotV) ** (0.5 + 3 * p), dot(120, 70, radius, C, 1.3))
          })
        : dot(145, 70, 44, D) +
          loop(3, (i) => {
            const a = (i - 1) * 1.18
            const x = 145 - 44 * cos(a),
              y = 70 + 44 * sin(a)
            return (
              line(145, 70, x, y, S, 1) +
              arrow(24, y, x, y, O) +
              arrow(x, y, x - 21 * cos(a), y + 21 * sin(a), C) +
              dot(x, y, 2.5, W)
            )
          }),
    'Rim exponent',
    (p) => (0.5 + 3 * p).toFixed(2),
  ),
  14: pic(
    'Original mesh',
    'Expanded back faces',
    'Expand the dark shell behind the turquoise mesh. Its back faces show only beyond the silhouette, leaving the interior gem untouched.',
    (b, p) =>
      rect(31, 8, 178, 124, S, 8) +
      (b ? group(120, 70, poly(0, 0, 41 + 12 * p, 6, B), 1) : '') +
      poly(120, 70, 41, 6, C) +
      gem(120, 70, 1.4, V),
    'Shell expansion',
    (p) => Math.round((1200 * p) / 41) + '%',
  ),
  15: edgeBadge,
  16: pic(
    'The doorway from above',
    'Where the game would draw',
    'Slide the wall back while the painted door stays four meters away. White means full ink. Look for the first faint line just past a gap of 20 cm. Can you ever see the sun?',
    (mask, p) => {
      const gap = Math.round(p * 100)
      if (!mask) {
        const y = 65 - gap * 0.48
        return (
          rect(8, y - 6, 64, 7, S, 0) +
          rect(168, y - 6, 64, 7, S, 0) +
          rect(72, 59, 96, 7, V, 0) +
          line(106, 66, 134, 66, O, 2) +
          line(32, 105, 32, y + 2, C, 1.5) +
          dot(32, y, 3, C) +
          line(120, 105, 120, 70, O, 1.5) +
          dot(120, 68, 3, O) +
          rect(23, 105, 194, 2, D) +
          text(52, 86, 'Wall', C) +
          text(139, 86, 'Sun', O) +
          text(120, 51, 'Door', V, 12) +
          text(37, 121, ((400 + gap) / 100).toFixed(2) + ' m', C, 12) +
          text(120, 121, '4 m', O, 12) +
          arrow(198, 83, 198, 62, W) +
          text(198, 99, 'Camera', W, 11)
        )
      }
      // The nearer and farther pixels use different denominators, as in the live pass.
      const strength = (z: number) => {
        const t = Math.max(0, Math.min(1, (gap / z - 0.05) / 0.0125))
        return t * t * (3 - 2 * t)
      }
      const inside = strength(400),
        outside = strength(400 + gap)
      return (
        rect(9, 5, 222, 102, '#000') +
        alpha(outside, path('M70 97V15H170V97Z', W, 5)) +
        alpha(inside, path('M75 92V20H165V92Z', W, 5)) +
        (!inside ? text(120, 60, 'No line', S, 13) : '') +
        text(120, 126, 'Door side  ' + (gap / 4).toFixed(2) + '%  ·  Limit  5%', W, 12)
      )
    },
    'Depth gap',
    (p) => Math.round(p * 100) + ' cm',
    38,
  ),
  17: pic(
    'Ally behind cover',
    'Occluded fragments',
    'Raise the wall. Cyan marks only the part behind cover while the exposed portion keeps its original color.',
    (b, p) => {
      const top = 126 - 79 * p
      // The actor's head starts at 121 − 60 × 1.8 = 13 in the drawing.
      return (
        actor(120, 121, 1.8) +
        rect(50, top, 140, 126 - top, D, 0) +
        wall(50, top, 140, 126 - top) +
        (b
          ? `<g style="clip-path:inset(${top - 13}px -8px -8px -8px) fill-box">${alpha(0.84, actor(120, 121, 1.8, C))}</g>`
          : '')
      )
    },
    'Cover height',
    (p) => Math.round(79 * p) + ' px',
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
    'Band width',
    (p) => Math.round(48 * p) + ' px',
  ),
  19: pic(
    'Recolor matching pixels',
    'Recolor allies only',
    'Both teams chose the same orange. Try a new color for your allies. Watch the rival banner and the roof tiles as you move the slider.',
    (teams, p) => {
      const orange = hue(27, 61),
        choice = hue(Math.round(27 + 139 * p), 61)
      const other = teams ? orange : choice
      const tower = (x: number, cloth: string, caption: string) =>
        group(
          x,
          0,
          rect(-36, 39, 72, 76, '#505779', 1) +
            solid('M-42 41L0 6L42 41Z', other) +
            path('M-28 31H28M-14 20H14', '#151e365c', 2) +
            rect(-40, 40, 80, 7, '#959aba', 1) +
            rect(-30, 47, 60, 67, '#343857', 0) +
            solid('M-23 51H23V105L0 95L-23 105Z', cloth) +
            line(-28, 50, 28, 50, '#fff1c5', 3) +
            text(0, 132, caption, W, 14),
        )
      return (
        rect(0, 0, 240, 140, '#151e36', 0) +
        solid('M0 52L22 77L92 57L138 80L214 49L240 60V112H0Z', '#343857') +
        tower(61, choice, 'Allies') +
        tower(179, other, 'Rivals')
      )
    },
    'Ally banner hue',
    (p) => Math.round(27 + 139 * p) + '° · ' + (p === 0 ? 'Same color' : 'Second pair differs'),
    100,
  ),
  20: pic(
    'Projected position',
    'Clamped marker',
    'Move the gold objective past the cyan frame. The arrow stops at an inset margin but keeps pointing from the player toward the off-screen target.',
    (b, p) => {
      const dx = 42 + 77 * p
      const scale = b ? Math.min(1, 77 / dx) : 1
      const x = 110 + dx * scale,
        y = 68 - 26 * scale
      return (
        rect(34, 22, 166, 96, D, 6) +
        path('M34 22H200V118H34Z', C, 1.3) +
        (b ? line(187, 30, 187, 110, S, 1) : '') +
        actor(110, 106, 0.96) +
        line(110, 68, x, y, S, 1) +
        (scale < 1 ? poly(x, y, 10, 3, O, 90 - (Math.atan2(26, dx) * 180) / pi) : gem(x, y, 0.53, O))
      )
    },
    'Target offset',
    (p) => Math.round(42 + 77 * p) + ' px right',
  ),
  21: pic(
    '12 rim vertices',
    '48 rim vertices',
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
    '42 sides',
    'Reduced mesh',
    'Reduce the number of triangles. Their tips still sit on the same circle, but each straight edge cuts farther inside it. Watch the gap to the cyan guide.',
    (b, p) => mesh(b ? Math.round(4 + 16 * p) : 42) + dot(120, 70, 55, C, 1.2),
    'Side count',
    (p) => String(Math.round(4 + 16 * p)),
  ),
  23: pic(
    'Flat surface',
    'Raised ridge',
    'Each line follows one row of clay. Widen the brush and watch the gold row spread sideways without raising its peak. Here the brush radius is the distance from the center to where the ridge drops to half height.',
    (b, p) =>
      loop(9, (i) =>
        plot(
          70,
          (j) => [
            15 + 3 * j,
            50 + i * 7 - (b ? (35 - 2 * Math.abs(i - 4)) * Math.exp(-((j - 34) ** 2) / (10 + 110 * p)) : 0),
          ],
          i === 4 ? O : V,
          1.5,
        ),
      ),
    'Brush radius',
    (p) => Math.round(3 * Math.sqrt((10 + 110 * p) * Math.LN2)) + ' px',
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
    (p) => Math.round(40 - 38 * p) + ' px gap',
  ),
  25: pic(
    'Control cage',
    'Rounded limit shape',
    'Bring the cyan support edges closer to the corners of the cage. The corners round off less. This cross-section illustrates the effect without subdividing a mesh.',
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
    (p) => Math.round(43 - 34 * p) + ' px gap',
  ),
  26: bevelProfile,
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
    'Trace the angled seam around the cover. Where would you put a screwdriver to open it? The four screws, two orange hinges and recessed vents suggest how the casing was built.',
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
    'Separate the cameras. The blue fields must overlap at the gold corner. Matching that corner in both photos provides two rays whose intersection determines its position.',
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
    'Camera spacing',
    (p) => Math.round(44 + 150 * p) + ' px',
  ),
  30: pic(
    'Loose components',
    'Assembled ship',
    'Watch the yellow pods. Spreading them along the wing rails opens a cargo gap without changing either engine. Spacing is measured between their centers.',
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
    (p) => Math.round(62 + 96 * p) + ' px',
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
        const d = b ? 22 + Math.round(8 * p) : 33
        return group(
          120 + (i % 2 ? d : -d) * (b ? 1 : 1.55),
          70 + (i < 2 ? -d : d),
          rect(-21, -21, 42, 42, D) +
            [gem(0, 0, 0.8), star(0, 0, 1.2), dot(0, 0, 12, V), poly(0, 0, 14, 6, P)][i],
        )
      }),
    'Sprite gap',
    (p) => 2 + 2 * Math.round(8 * p) + ' px',
  ),
}
