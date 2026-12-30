import { order } from './order'
import { grain } from './grain'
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
  soft,
  box,
  tree,
  lamp,
  solid,
  V,
  C,
  G,
  O,
  P,
  W,
  B,
  D,
  S,
  hue,
  type Plates,
} from './ink'
const sample = (r: number, c = V) =>
  dot(120, 70, 53, c) +
  dot(120, 70, 53, 'url(#shade)') +
  alpha(0.9 - 0.55 * r, soft(0.9 + r * 8, oval(108, 57, 4 + 22 * r, 3 + 16 * r, W)))
function lightPaths(metal: boolean, p: number) {
  const dx = (p - 0.5) * 170
  const offset = Math.abs(dx) < 8 ? (dx < 0 ? -4 : 4) : 0
  return (
    rect(12, 72, 216, 58, metal ? '#6d4029' : '#914c2a', 5) +
    line(12, 72, 228, 72, O, 2) +
    arrow(120 + dx + offset, 12, 120 + offset, 72, W, 2.5) +
    arrow(120 - offset, 72, 120 - dx - offset, 12, metal ? O : W, 3.2) +
    (metal
      ? text(120, 110, 'No diffuse return', W, 13)
      : loop(4, (i) => {
          const x = 35 + i * 55
          return (
            path('M120 72L' + (92 + i * 18) + ' ' + (94 + 10 * (i % 2)) + 'L' + x + ' 72', O, 1.8) +
            arrow(x, 72, x + (i - 1.5) * 12, 42, O, 2)
          )
        })) +
    dot(120, 72, 4, W)
  )
}

// A slice through two illustrative BRDFs. Radius is response, not distance in space.
function lobes(glossy: boolean, p: number) {
  const angle = (2 * p - 1) * 75
  const response = (a: number) => (glossy ? 0.2 + 0.8 * Math.max(0, cos(((a - 45) * pi) / 180)) ** 24 : 0.2)
  const point = (a: number, r: number) => [120 + r * sin((a * pi) / 180), 110 - r * cos((a * pi) / 180)]
  const [x, y] = point(angle, 92)
  const [hitX, hitY] = point(angle, 76 * response(angle))
  return (
    line(12, 110, 228, 110, S, 1.5) +
    line(120, 110, 120, 9, S, 1) +
    plot(181, (i) => point(i - 90, 76 * response(i - 90)), V, 2, '#ac8dff40') +
    text(32, 18, 'Lamp', O, 12) +
    dot(42, 32, 6, O) +
    arrow(42, 32, 120, 110, O, 2.4) +
    line(120, 110, x, y, C, 1.2) +
    line(120, 110, hitX, hitY, C, 4) +
    dot(hitX, hitY, 4, W) +
    oval(x, y, 10, 7, B) +
    oval(x, y, 8, 5, C) +
    dot(x, y, 3, B) +
    rect(10, 118, 220, 18, D) +
    rect(10, 118, 220 * response(angle), 18, '#347078') +
    text(120, 132, 'Response  ' + response(angle).toFixed(2), W, 12)
  )
}
const relief = (h: number) => plot(81, (i) => [20 + i * 2.5, 83 - h * cos((i * pi) / 10)], V, 3)
const encodedNormal = (slope: number) => {
  const scale = 127.5 / Math.hypot(slope, 1)
  return `rgb(${Math.round(127.5 + slope * scale)},128,${Math.round(127.5 + scale)})`
}
function gateShadow(baseColor: boolean, open: number) {
  // The painted route marker crosses the stones. Only the shadow slides off to the right.
  const mark = solid('M124 97L161 84L157 76L184 81L165 103L164 94L127 107Z', '#fff1cacc')
  const gate = group(
    103 + 280 * open,
    50,
    loop(6, (i) => rect(40 * i - 89, -132, 18, 275, '#090d2b', 0)) +
      rect(-129, 31, 276, 12, '#090d2b', 0) +
      rect(-129, -45, 276, 8, '#090d2b', 0),
    1,
    23,
  )
  return (
    mark +
    (baseColor ? '' : alpha(0.7, gate)) +
    dot(103, 50, 6, '#251637', 3.5) +
    dot(103, 50, 6, '#ffffff', 1.8)
  )
}

export const materials: Plates = {
  33: pic(
    'Orange paint',
    'Bare metal',
    'Move the key light and follow the bright patch. Raise roughness to spread the reflection. The diffuse color stays in the paint while the metal tints the reflection.',
    lightPaths,
    'Key light angle and roughness',
  ),
  34: pic(
    'Matte paint',
    'Same paint with a glossy coat',
    'You’re looking at a single speck of paint. Move the eye from directly above it (0°) toward the right. The white dot tells you how much light comes your way. Watch the bar below each drawing as you pass +45°. The scale is relative to the brightest reflection.',
    lobes,
    'Eye angle',
    (p) => ((2 * p - 1) * 75).toFixed(1) + '°',
    80,
  ),
  35: {
    ...pic(
      'Light on the paving',
      'Base color',
      'Follow the orange stone inside the ring as you open the gate. Watch the painted arrow too. Which marks belong in the texture?',
      gateShadow,
      'Gate open',
      undefined,
      0,
    ),
    studyBackdrop: true,
  },
  36: pic(
    'Metalness mask · white is metal',
    'Shading · one base color',
    'Expose the metal from the left. The white mask selects a tinted reflection and removes the orange body color. The paint keeps a white reflection. The slider changes the area of bare metal, not the metalness of each pixel.',
    (shaded, p) => {
      const offset = 200 * p
      const patch = (metal: boolean) =>
        rect(20, 22, 200, 96, shaded ? (metal ? '#48281d' : '#d9793f') : metal ? W : '#070810', 0) +
        (shaded
          ? soft(2, path('M20 74Q120 12 220 74', metal ? '#ffac57' : W, 14)) +
            alpha(metal ? 0.68 : 0.14, rect(20, 94, 200, 24, '#1c1425', 0))
          : '')
      const edge = 20 + offset
      const clip = shaded ? 'bare-surface' : 'bare-mask'
      return (
        (shaded
          ? `<clipPath id="painted-surface">${rect(20, 22, 200, 96, W, 0)}</clipPath><g clip-path="url(#painted-surface)">${patch(false)}</g>`
          : patch(false)) +
        (p > 0
          ? `<clipPath id="${clip}">${rect(20, 22, offset, 96, W, 0)}</clipPath><g clip-path="url(#${clip})">${patch(true)}</g>`
          : '') +
        line(edge, 17, edge, 123, C, 2) +
        dot(edge, 13, 3, C)
      )
    },
    'Bare area',
  ),
  37: pic(
    'Polished',
    'Rough surface',
    'Watch the white spot on the same purple surface. With more roughness, tiny tilted facets spread the reflection across a wider patch with a dimmer center.',
    (b, p) => sample(b ? p : 0),
    'Roughness',
  ),
  38: pic(
    'Compact source',
    'Strip reflection',
    'Lengthen the white lamp above the sphere. Its shape reappears in the highlight even though the surface and its roughness stay fixed.',
    (b, p) =>
      group(39, 26, rect(-5, -(b ? 6 + 17 * p : 6), 10, b ? 12 + 34 * p : 12, W, 3), 1, 34) +
      dot(120, 70, 53, D) +
      dot(120, 70, 53, 'url(#shade)') +
      arrow(51, 37, 93, 56, O, 1.7) +
      group(103, 46, soft(1.7, rect(-5, b ? -6 - p * 17 : -6, 10, b ? 12 + p * 34 : 12, W, 5)), 1, 34),
    'Source length',
    (p) => (1 + (p * 34) / 12).toFixed(2) + '×',
  ),
  39: pic(
    'Flat normal · even light',
    'Tilted normals · same light',
    'Cyan arrows are shading normals. The purple strip stores their direction and the blue strip shows the resulting light. The gold surface never moves.',
    (b, p) => {
      const count = 21,
        dx = 210 / count
      return (
        loop(count, (i) => {
          const x = 20 + i * dx,
            k = b ? 1.42 * p * sin(i * 0.62) : 0
          const l = Math.hypot(1, k),
            intensity = Math.max(0, ((1 - k) * 0.7071) / l)
          return (
            rect(x - dx / 2, 36, dx + 0.1, 21, hue(194, 19 + intensity * 61), 0) +
            rect(x - dx / 2, 101, dx + 0.1, 21, encodedNormal(k), 0) +
            (i % 2 ? '' : arrow(x, 93, x + (21 * k) / l, 93 - 21 / l, C, 2) + dot(x, 94, 2.4, W))
          )
        }) +
        line(15, 96, 225, 96, O, 3) +
        loop(4, (i) => arrow(52 * i + 20, 10, 52 * i + 39, 29, O, 2))
      )
    },
    'Normal strength',
  ),
  40: pic(
    'Across one ring',
    'Lighting on the flat tile',
    'Imagine slicing across the ring at nine o’clock. The curve shows the heights the picture suggests. The arrows show which way the surface would face. Copy those arrows onto a flat tile and shine a lamp from the left. Reverse the height and watch the bright stripe change sides.',
    (tile, p) => {
      const height = 36 * (2 * p - 1)
      const phase = (x: number) => ((x - 120) * pi) / 100
      const y = (x: number) => 68 - (height * (1 + cos(phase(x)))) / 2
      const tilt = (x: number) => (height * pi * sin(phase(x))) / 200
      const light = (x: number) => Math.max(0, (0.6 - 0.8 * tilt(x)) / Math.hypot(1, tilt(x)))
      return (
        (tile
          ? arrow(16, 11, 48, 35, O, 2.5) +
            text(80, 23, 'Light', O, 13) +
            loop(100, (i) => {
              const x = 20 + i * 2
              const t = light(x + 1)
              const brass = [43 + t * 210, 26 + t * 167, 21 + t * 85].map(Math.round)
              return rect(x, 80, i === 99 ? 2 : 3.2, 28, 'rgb(' + brass.join(',') + ')', 0)
            }) +
            line(20, 80, 220, 80, W, 2)
          : line(20, 68, 220, 68, S, 1) + plot(101, (i) => [20 + i * 2, y(20 + i * 2)], V, 3)) +
        loop(3, (i) => {
          const x = 70 + 50 * i
          const v = tile ? 80 : y(x)
          const k = tilt(x)
          const len = (tile ? 36 : 22) / Math.hypot(1, k)
          return (
            arrow(x, v, x + k * len, v - len, C, 2.4) +
            dot(x, v, 3.4, W) +
            text(x, 128, tile ? Math.round(light(x) * 100) + '%' : ['Outer', 'Center', 'Inner'][i], W, 12)
          )
        })
      )
    },
    'Bump scale',
    (p) => Math.round(200 * p - 100) + '%',
    90,
  ),
  41: pic(
    'Height across one ridge',
    'Side view of the mesh',
    'Move the ridge from one dot to the next. The six dots mark the only places where the mesh reads the height. How tall is the ridge in the mesh when the peak is halfway between two dots?',
    (mesh, p) => {
      const center = 100 + 40 * p
      const value = (x: number) => (Math.abs(x - center) >= 20 ? 0 : (1 + cos(((x - center) * pi) / 20)) / 2)
      const y = (x: number) => 96 - value(x) * 60
      const dots = (i: number) => 20 + 40 * i
      const peak = Math.round(100 * Math.max(value(100), value(140)))
      return (
        text(120, 20, mesh ? peak + '% of full height' : 'Full height', W, 13) +
        (mesh
          ? plot(
              8,
              (i) => (i === 0 ? [20, 109] : i === 7 ? [220, 109] : [dots(i - 1), y(dots(i - 1))]),
              D,
              1,
              '#463573',
            ) + plot(6, (i) => [dots(i), y(dots(i))], V, 3)
          : plot(101, (i) => [20 + i * 2, y(20 + i * 2)], C, 2.4, '#175157') +
            rect(20, 99, 200, 12, '#080810', 0) +
            loop(100, (i) =>
              rect(20 + i * 2, 99, 2.15, 12, 'hsl(220 3% ' + (4 + 94 * value(21 + i * 2)) + '%)', 0),
            )) +
        loop(6, (i) => {
          const x = dots(i)
          return (y(x) < 95 ? line(x, 96, x, y(x), O, 1.3) : '') + dot(x, y(x), 4, O) + dot(x, 96, 1.5, B)
        }) +
        line(100, 115, 100, 124, W, 1.5) +
        line(100, 120, 140, 120, W, 1.5) +
        line(140, 115, 140, 124, W, 1.5) +
        text(120, 135, '4 mm', W, 12)
      )
    },
    'Move the ridge',
    (p) => (4 * p).toFixed(2) + ' mm',
    0,
  ),
  42: pic(
    'Flat UV lookup',
    'Recessed lookup',
    'Follow the gold view ray to the cyan entry. The right view continues through the empty layers to the pink hit. The bracket measures how far the texture lookup shifts.',
    (b, p) => {
      const dx = 76 * p,
        x = 96 + dx
      return (
        solid('M12 52H79V104H194V52H228V134H12Z', '#47416b') +
        path('M12 52H79V104H194V52H228', V, 3) +
        loop(6, (i) => line(82, 52 + i * 8.6, 191, 52 + i * 8.6, S, 0.7)) +
        line(12, 52, 228, 52, C, 1.3) +
        arrow(96 - (dx * 36) / 52, 16, 96, 52, O, 2.8) +
        (b
          ? line(96, 52, x, 104, O, 2.5) +
            loop(5, (i) => dot(96 + (dx * (i + 1)) / 6, 52 + (52 * (i + 1)) / 6, 2.5, W)) +
            dot(x, 104, 4.7, P) +
            path(`M96 115V126M96 121H${x}M${x} 115V126`, C, 2)
          : line(96, 52, 96, 104, S, 1.8)) +
        dot(96, 52, 4.7, C) +
        dot(96, 52, 2.2, B)
      )
    },
    'Viewing angle',
    (p) => Math.round((Math.atan((76 * p) / 52) * 180) / pi) + '°',
  ),
  43: pic(
    'Coarse triangle',
    'Subdivided patch',
    'Count the segments along one edge. Doubling that count makes four times as many triangles inside the same outline. The mesh stays flat until something moves the new vertices.',
    (b, p) => {
      const n = b ? 2 + Math.floor(p * 9) : 1
      return loop(n + 1, (i) => {
        const k = i / n
        return (
          line(120 - 94 * k, 15 + 110 * k, 120 + 94 * k, 15 + 110 * k, C, 1.6) +
          line(120 - 94 * k, 15 + 110 * k, 214 - 188 * k, 125, V, 1.6) +
          line(120 + 94 * k, 15 + 110 * k, 26 + 188 * k, 125, V, 1.6)
        )
      })
    },
    'Subdivisions',
    (p) => 2 + Math.floor(p * 9) + ' per edge · ' + (2 + Math.floor(p * 9)) ** 2 + ' faces',
  ),
  44: pic(
    'One square of thread',
    'The same square on repeat',
    'Imagine a loose gold stitch in the corner of your weave texture. Count the stitches as you shrink the tile. What would happen if the gold stitch belonged to the large print instead?',
    (copy, p) => {
      const n = copy ? 1 + Math.round(4 * p) : 1
      const yarn = (x: number, y: number, vertical: boolean) =>
        group(
          x,
          y,
          rect(-24, -21, 48, 42, '#321d52', 5) +
            rect(-24, -18, 48, 32, '#7348a2', 5) +
            loop(4, (i) => path('M-23 ' + (i * 7 - 7) + 'q22 -10 46 -6', i === 1 ? '#e4beff' : '#ac80d9', 3)),
          1,
          vertical ? 90 : 0,
        )
      const tile =
        rect(0, 0, 96, 96, '#231431', 0) +
        yarn(24, 24, true) +
        yarn(72, 24, false) +
        yarn(24, 72, false) +
        yarn(72, 72, true) +
        line(60, 29, 81, 18, '#402129', 11) +
        line(60, 28, 81, 17, '#ffca4c', 8) +
        line(60, 26, 81, 15, '#fff6b8', 2)
      return (
        grid(n, n, (x, y) => group(66 + (x * 108) / n, 6 + (y * 108) / n, tile, 108 / (96 * n))) +
        text(120, 131, n === 1 ? '1 stitch' : n + ' × ' + n + ' = ' + n * n + ' stitches', W, 12)
      )
    },
    'Tiles across',
    (p) => String(1 + Math.round(p * 4)),
    50,
  ),
  45: pic(
    'One projection',
    'Three projections',
    'A top projection smears stripes down one wall and gives the other one solid color. The cyan and gold projections use the side axes. On sloped faces the shader blends projections by normal direction.',
    (b, p) => {
      const count = 3 + Math.round(7 * p)
      return (
        box(120, 68, 2.4) +
        loop(count, (i) => {
          const d = (50 * (i + 0.5)) / count
          return (
            line(70 + d, 44 + d / 2, 120 + d, 19 + d / 2, D, 2) +
            (b
              ? line(70, 44 + d, 119, 69 + d, C, 2) + line(121, 69 + d, 170, 44 + d, O, 2)
              : line(70 + d, 44 + d / 2, 70 + d, 95 + d / 2, D, 2))
          )
        })
      )
    },
    'Stripe density',
    (p) => 3 + Math.round(7 * p) + ' stripes',
  ),
  46: pic(
    'One pixel in three masks',
    'Stored data and finished stud',
    'Start with the center of the middle stud at 60% feature size. Change only its roughness. The three numbers are stored as bytes. The drawing on the right illustrates what happens to a reflection on gold.',
    (packed, p) => {
      const green = Math.round(p * 255)
      const rough = green / 255
      if (!packed)
        return loop(3, (i) => {
          const byte = [255, green, 255][i]
          const y = 25 + 45 * i
          return (
            rect(9, y - 17, 35, 34, S, 4) +
            rect(11, y - 15, 31, 30, 'rgb(' + [byte, byte, byte].join(',') + ')', 3) +
            text(114, y + 4, ['R · Occlusion', 'G · Roughness', 'B · Metalness'][i], W, 12) +
            text(211, y + 4, byte, [W, C, W][i], 14)
          )
        })
      return (
        rect(12, 21, 80, 80, 'rgb(255,' + green + ',255)', 4) +
        dot(180, 61, 44, '#704119') +
        dot(180, 61, 41, '#f1ac45') +
        dot(180, 61, 41, 'url(#shade)') +
        alpha(
          1 - 0.55 * rough,
          soft(0.25 + rough * 5, oval(170, 51, 4 + 19 * rough, 3 + 14 * rough, '#fffada')),
        ) +
        text(52, 124, 'RGB', W, 12) +
        text(180, 124, 'Gold stud', W, 12)
      )
    },
    'Roughness',
    (p) => Math.round(p * 100) + '%',
    100,
  ),
  47: pic(
    'Dense source · projection rays',
    'Reconstructed light above the map',
    'Start at four texels. All four samples land in matching troughs, so the strip loses the ridges. Increase resolution to recover their alternating slopes.',
    (b, p) => {
      const n = 4 + Math.round(p * 26),
        w = 200 / n
      return (
        loop(n, (i) => {
          const x = 20 + (i + 0.5) * w,
            phase = ((x - 20) * pi) / 25
          const y = 76 - 23 * cos(phase)
          const k = (23 * pi * sin(phase)) / 25
          const lit = Math.max(0, ((1 - k) * 0.7071) / Math.hypot(1, k))
          return (
            (b
              ? rect(x - w / 2, 13, w + 0.1, 22, hue(190, 17 + lit * 66), 0)
              : arrow(x, 113, x, y, C, 1.4) + dot(x, y, 2.6, O)) +
            rect(x - w / 2, 114, w + 0.1, 13, b ? encodedNormal(k) : D, 0)
          )
        }) +
        group(0, -7, relief(23)) +
        line(20, 113, 220, 113, O, 2.4) +
        (!b ? text(120, 27, n + ' rays', C, 14) : '')
      )
    },
    'Bake resolution',
    (p) => 4 + Math.round(p * 26) + ' texels',
  ),
  48: pic(
    'Paint over metal',
    'Dust on top',
    'Increase dust coverage. The upper mask crosses the worn edge and covers both paint and exposed metal without moving their boundary.',
    (b, p) =>
      rect(26, 35, 188, 77, S, 4) +
      solid('M27 35H160L144 68 155 79 120 112H27Z', V) +
      (b
        ? loop(Math.round(p * 170), (i) =>
            dot(30 + 180 * noise(i), 39 + noise(888 + i) ** 2 * 68, 1 + noise(i + 5) * 3, O),
          )
        : ''),
    'Dust coverage',
  ),
  49: pic(
    'Regular bands',
    'Wood grain',
    'Follow the dark lines through the center. A formula offsets each line near the knot. Increase the offset to bend the grain while the edges barely move.',
    (b, p) =>
      loop(21, (i) =>
        plot(
          51,
          (j) => [
            20 + j * 4,
            17 +
              5 * i +
              (b
                ? p *
                  (sin(j * 0.32 + i * 0.41) * 3 +
                    13 * Math.tanh((i - 9) / 2) * Math.exp(-((j - 26) ** 2) / 54))
                : 0),
          ],
          i % 4 ? '#ad693e' : O,
          3,
        ),
      ),
    'Knot strength',
  ),
  50: pic(
    'Bounce at entry',
    'Light leaves nearby',
    'Trace the gold ray to the white entry point. Pink paths scatter below the surface and reappear at separate exits. The radius spreads the exits in this simplified cross-section.',
    (b, p) => {
      const x = 112
      return (
        rect(12, 62, 216, 66, '#7c3459', 8) +
        loop(4, (i) => line(19, 81 + 12 * i, 221, 81 + 12 * i, '#98456a', 1)) +
        rect(12, 61, 216, 8, '#ca6980', 3) +
        (b
          ? alpha(0.75, soft(5, oval(x, 65, 13 + 78 * p, 6, P))) +
            loop(4, (i) => {
              const dx = (i < 2 ? -1 : 1) * (i % 2 === 0 ? 1 : 0.5) * (17 + 70 * p)
              const depth = i % 2 === 0 ? 114 : 88
              return (
                path(
                  `M112 63L${112 + 0.36 * dx} ${depth - 9}L${112 + 0.63 * dx} ${depth}L${112 + dx} 63`,
                  P,
                  2,
                ) +
                dot(112 + 0.63 * dx, depth, 2.4, W) +
                dot(112 + dx, 63, 3.8, P) +
                arrow(112 + dx, 63, 112 + 1.12 * dx, 32, P, 2.3)
              )
            })
          : arrow(x, 63, 173, 15, O, 2.8)) +
        arrow(51, 15, x, 63, O, 2.8) +
        dot(x, 63, 4.2, W)
      )
    },
    'Scatter radius',
    (p) => ((17 + 70 * p) / 17).toFixed(1) + '×',
  ),
  51: pic(
    'Opaque reference',
    'Transmitted fraction',
    'Compare the incoming and outgoing gold beams. The meter shows the transmitted fraction for this one-pass model. The remainder may be absorbed or reflected.',
    (b, p) => {
      const f = b ? p : 0
      return (
        solid('M95 27L108 16H158L145 27Z', b ? C : S) +
        solid('M145 27L158 16V90L145 101Z', b ? '#398ba7' : '#4c597a') +
        rect(95, 27, 50, 74, b ? '#286580' : S, 0) +
        (b ? path('M98 39L108 29M130 98L142 86', C, 2) : '') +
        loop(3, (i) => {
          const y = 44 + 20 * i
          return (
            arrow(14, y, 95, y, O, 2.8) +
            dot(95, y, 3.6, W) +
            alpha(f, line(95, y, 145, y, O, 2.6) + arrow(145, y, 224, y, O, 2.8) + dot(145, y, 3.6, W))
          )
        }) +
        rect(20, 115, 144, 9, D, 4) +
        rect(20, 115, 144 * f, 9, O, 4) +
        text(195, 124, Math.round(f * 100) + '%', W, 14)
      )
    },
    'Transmission',
  ),
  52: pic(
    'Clear pane',
    'Frosted pane',
    'Raise the frost until the trunks disappear. Light from the sun still reaches you, but scattering mixes neighboring directions. Blur approximates that loss of detail here.',
    (b, p) =>
      soft(b ? 9 * p : 0, tree(90, 122, 2.3) + tree(145, 122, 1.6) + lamp(163, 38)) +
      rect(28, 9, 184, 122, '#8de1ff25', 7),
    'Frost',
  ),
  53: grain,
  54: pic(
    'Light that reaches the paint',
    'Light that bounces off the coat',
    'Both pictures show a slice through the same painted panel. Follow the yellow arrow to the point where the light splits. Roughen the coat and compare the directions of the returning light. The arrows show spread, not brightness.',
    (coat, p) => {
      const firstX = 85,
        firstY = 65
      return (
        rect(6, firstY, 228, 37, '#203e61') +
        rect(6, 102, 228, 33, '#853451') +
        line(6, firstY, 234, firstY, C) +
        line(6, 102, 234, 102, P) +
        text(36, 88, 'Coat', W, 14) +
        text(36, 124, 'Paint', W, 14) +
        arrow(31, 11, firstX, firstY, O, 3) +
        (coat ? '' : line(firstX, firstY, 105, 102, O, 2.5)) +
        loop(5, (i) => {
          const theta = ((45 + (i - 2) * (coat ? p * 16 : 16)) * pi) / 180
          const x = sin(theta) / 1.5
          const exit = coat ? firstX : 105 + (37 * x) / Math.sqrt(1 - x * x)
          return (
            (coat ? '' : line(105, 102, exit, firstY, P, 1.8)) +
            arrow(exit, firstY, exit + 55 * sin(theta), firstY - 55 * cos(theta), coat ? C : P, 2)
          )
        }) +
        dot(firstX, firstY, 4, O) +
        (coat ? '' : dot(105, 102, 4, P))
      )
    },
    'Coat roughness',
    (p) => p.toFixed(2),
    0,
  ),
  55: pic(
    'Pigment · fixed hue',
    'Thin coating · shifting hue',
    'Move the eye toward the surface. The optical path through a thin coating depends on angle, so different wavelengths reinforce each other. The color strip illustrates the shift without predicting a spectrum.',
    (b, p) => {
      const angle = (p * 75 * pi) / 180,
        x = 110 + 93 * sin(angle),
        y = 106 - 93 * cos(angle)
      const tint = b ? hue(288 - 215 * (1 - cos(angle))) : V
      return (
        line(110, 106, 110, 8, S, 1) +
        rect(15, 107, 210, 21, tint, 4) +
        line(110, 106, x, y, tint, 3) +
        dot(110, 106, 4, W) +
        oval(x, y, 12, 8, W) +
        dot(x, y, 5, tint) +
        dot(x, y, 2, B)
      )
    },
    'Viewing angle',
    (p) => Math.round(p * 75) + '°',
  ),
  56: pic(
    'Plain folds',
    'Velvet sheen',
    'Look for the thin pink light following the turn of each fold. Increasing sheen lifts these grazing edges first, leaving the broad faces dark.',
    (b, p) =>
      loop(5, (i) =>
        group(
          20 + i * 40,
          0,
          solid('M0 22Q20 9 40 22V117Q20 130 0 117Z', '#782450') +
            loop(10, (j) => line(3 + j * 2, 22, 3 + j * 2, 116, `hsl(315 44% ${14 + 1.8 * j}%)`, 2.1)) +
            path('M0 22Q20 9 40 22 M0 117Q20 130 40 117', '#a9416a', 2) +
            (b ? alpha(p, soft(3, rect(29, 20, 7, 98, P, 3)) + line(33, 22, 33, 117, '#ffb6cf', 1.8)) : ''),
        ),
      ),
    'Sheen',
  ),
  57: pic(
    'Top reflection',
    'Longer path inside the film',
    'Vary the thickness. The cyan detour grows between the two interfaces. The waves below compare phase for one wavelength and omit phase shifts at reflection.',
    (b, p) => {
      const d = 9 + 30 * p
      return (
        rect(15, 48, 210, d, '#265873', 0) +
        line(15, 48, 225, 48, C, 2) +
        line(15, 48 + d, 225, 48 + d, S, 2) +
        arrow(53, 9, 92, 48, O, 2.5) +
        arrow(92, 48, 131, 9, O, 2.5) +
        (b
          ? path(`M92 48l${d * 0.65} ${d} ${d * 0.65} ${-d}`, C, 2.5) +
            arrow(92 + 1.3 * d, 48, 131 + 1.3 * d, 9, C, 2.5) +
            dot(92 + d * 0.65, 48 + d, 3.4, W)
          : '') +
        dot(92, 48, 3.5, W) +
        rect(15, 96, 210, 35, B, 6) +
        plot(91, (i) => [24 + i * 2.15, 113 + 10 * sin(i * 0.3)], O, 2.1) +
        (b ? plot(91, (i) => [24 + i * 2.15, 113 + 10 * sin(i * 0.3 - d * 0.12)], C, 2.1) : '')
      )
    },
    'Film thickness',
    (p) => ((9 + 30 * p) / 9).toFixed(1) + '×',
  ),
  58: pic(
    'Mask painted on the crystal',
    'Crystal in a dim cave',
    'White lets the full emission through. Gray lets half through. Black keeps it out. Change the strength and compare the middle crack with the two smaller branches. The colors illustrate the mask without a halo.',
    (lit, p) => {
      const body = 'M63 37L138 6L177 46L163 90L109 135L66 91Z'
      const crack = 'M84 109L97 81L123 68L118 49L145 13'
      const forks = 'M97 81L90 63L64 51M123 68L147 72L170 63'
      return (
        path(body, '#8297b8', 1.4, lit ? '#1d314d' : '#030406') +
        (lit
          ? solid('M63 37L138 6L119 48L85 64Z', '#3c5371') +
            solid('M119 48L138 6L177 46L147 72Z', '#344465') +
            solid('M109 135L123 68L147 72L163 90Z', '#112039') +
            solid('M66 91L90 63L97 81L84 109Z', '#455673') +
            solid('M123 68L84 109L109 135Z', '#283654') +
            path(forks, '#091026', 4) +
            path(crack, '#091026', 6) +
            alpha(p * 0.5, path(forks, '#60ffff', 3)) +
            alpha(p, path(crack, '#60ffff', 5))
          : path(forks, '#808080', 3) + path(crack, '#ffffff', 5)) +
        line(29, 47, 61, 51, S, 1) +
        text(27, 38, lit ? Math.round(50 * p) + '%' : '½', W, 13) +
        line(143, 111, 100, 84, S, 1) +
        text(162, 119, lit ? Math.round(100 * p) + '%' : '1', W, 13)
      )
    },
    'Strength',
    undefined,
    100,
  ),
  59: pic(
    'Soft alpha mask',
    'Alpha cutout',
    'Raise the cutoff. Pale mask values survive longer than the gray ones. Each output sample either shows green or reveals the grid.',
    (b, p) =>
      grid(10, 6, (x, y) => rect(30 + 18 * x, 16 + 18 * y, 18, 18, (x + y) % 2 ? S : D, 0)) +
      grid(16, 18, (x, y) => {
        const edge = 5.8 * sin((pi * y) / 16) - Math.abs(x - 7.5)
        const value = Math.min(1, Math.max(0, 0.5 + edge / 3, y >= 10 && Math.abs(x - 7.5) < 1 ? 0.9 : 0))
        if (b && value < p) return ''
        return rect(72 + 6 * x, 16 + 6 * y, 6, 6, b ? G : color(value), 0)
      }),
    'Alpha cutoff',
  ),
  60: pic(
    'Closest color',
    'Ordered dither',
    'Imagine a uniform patch of sky. Set the target a quarter of the way from purple to peach. Count the peach pixels in the large square, then look at the same pattern drawn small.',
    (pattern, p) => {
      const count = pattern ? Math.round(16 * p) : p < 0.5 ? 0 : 16
      const peach = (x: number, y: number) => order[(x % 4) + 4 * (3 - (y % 4))] < count
      const tile = grid(4, 4, (x, y) =>
        rect(13 + x * 25, 10 + y * 25, 24, 24, peach(x, y) ? '#ff9960' : '#2d236e', 0),
      )
      const dots = grid(20, 8, (x, y) =>
        peach(x, y) ? 'M' + (136 + 4 * x) + ' ' + (90 + 4 * y) + 'h4v4h-4Z' : '',
      )
      const channel = (a: number, b: number) =>
        Math.round(255 * (1.055 * (a + (b - a) * p) ** (1 / 2.4) - 0.055))
      const target =
        'rgb(' + [channel(0.026, 1), channel(0.017, 0.317), channel(0.155, 0.117)].join(',') + ')'
      return (
        rect(12, 9, 102, 102, S, 0) +
        tile +
        text(63, 131, count + ' peach', W, 14) +
        text(176, 23, 'Target', W, 13) +
        rect(133, 29, 86, 30, target, 1) +
        text(176, 83, 'Actual', W, 13) +
        rect(136, 90, 80, 32, '#2d236e', 0) +
        '<g shape-rendering="crispEdges">' +
        solid(dots, '#ff9960') +
        '</g>'
      )
    },
    'Toward peach',
    (p) => Math.round(p * 100) + '%',
    25,
  ),
}
