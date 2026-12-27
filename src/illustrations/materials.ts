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
  sphere,
  wall,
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
  hue,
  type Plates,
} from './ink'
const sample = (r: number, c = V) =>
  dot(120, 70, 53, c) +
  dot(120, 70, 53, 'url(#shade)') +
  alpha(0.9 - 0.55 * r, soft(0.9 + r * 8, oval(108, 57, 4 + 22 * r, 3 + 16 * r, W)))
const metal = (k: number, reflection = '#ffd290') =>
  sphere(120, 70, 53, '#b77147', 0.1 + 0.35 * 0.96) +
  alpha(
    k,
    solid('M67 70Q115 48 173 70Q169 123 120 123Q74 120 67 70', '#673421') +
      path('M74 63Q116 41 166 63', reflection, 11),
  )
const relief = (h: number) => plot(81, (i) => [20 + i * 2.5, 83 - h * cos((i * pi) / 10)], V, 3)
const encodedNormal = (slope: number) => {
  const scale = 127.5 / Math.hypot(slope, 1)
  return `rgb(${Math.round(127.5 + slope * scale)},128,${Math.round(127.5 + scale)})`
}
const brick = (x: number, y: number, c: string) =>
  rect(x, y, 36, 19, c, 2) + path('M' + (x + 2) + ' ' + (y + 17) + 'v-15h31', '#ffffff44', 1.5)
const bricks = (k: number) =>
  grid(5, 5, (x, y) => brick(16 + x * 38 + (y % 2) * 14, 17 + y * 21, [V, S, '#8370c8'][(x + y) % 3])) +
  alpha(
    k,
    loop(40, (i) => dot(30 + noise(i) * 177, 20 + noise(i + 31) * 99, 1 + noise(i * 8) * 5, '#64452a')),
  )
export const materials: Plates = {
  33: pic(
    'Warm environment',
    'Cool environment',
    'The same chalk and copper receive different light. Copper carries the color of its surroundings in a sharper reflection.',
    (b) =>
      rect(5, 8, 230, 124, b ? '#253356' : '#613741', 9) +
      sphere(64, 72, 44, W, 0.95) +
      group(61, 14, metal(0.98, b ? '#a1f2ff' : '#ffb053'), 0.83) +
      alpha(0.4, soft(6, path('M27 48Q62 5 97 48M131 48Q159 7 197 48', b ? C : O, 18))),
  ),
  34: pic(
    'Incoming direction',
    'Outgoing distribution',
    'For one incoming direction the lobe shows how much light returns toward each viewing direction.',
    (b, p) =>
      floor +
      arrow(35, 34, 112, 113, O) +
      line(112, 114, 112, 19, S, 1) +
      (b
        ? group(
            112,
            113,
            solid('M0 0C-65 -69 12 -128 29 -65Q29 -38 0 0', '#af8cff66') + arrow(0, 0, 0, -94, V),
            1,
            15 + 42 * p,
          )
        : dot(112, 113, 4, W)),
    'Lobe angle',
  ),
  35: pic(
    'Photographed wall',
    'Base color only',
    'Darken the cast shadow on the photograph. The corresponding bricks in the base color map keep their values.',
    (b, p) => bricks(0) + (b ? '' : alpha(p, solid('M16 17H219L16 118Z', '#111326dd'))),
    'Shadow strength',
  ),
  36: pic(
    'Painted insulator',
    'Exposed copper',
    'As paint wears off, the copper patch returns a tinted environment reflection.',
    (b, p) =>
      sample(0.57, '#4681a5') +
      (b && p
        ? `<g style="clip-path:circle(53px at 50% 50%)"><g style="clip-path:circle(${66 * p}px at 60% 45%)">${metal(1)}</g></g>`
        : ''),
    'Exposed metal',
  ),
  37: pic(
    'Polished',
    'Rough surface',
    'The same point of light spreads over a larger patch. Its peak becomes less distinct.',
    (b, p) => sample(b ? p : 0),
    'Roughness',
  ),
  38: pic(
    'Point source',
    'Strip reflection',
    'The highlight stretches with the source while the object stays round.',
    (b, p) =>
      dot(120, 70, 53, D) +
      dot(120, 70, 53, 'url(#shade)') +
      group(103, 46, soft(1.7, rect(-5, b ? -7 - p * 23 : -6, 10, b ? 14 + p * 46 : 12, W, 5)), 1, 34),
    'Source length',
  ),
  39: pic(
    'Geometric normals',
    'Normal texture',
    'A normal map tilts the lighting directions along a flat surface. The outline stays straight.',
    (b, p) =>
      relief(0) +
      loop(18, (i) => {
        const x = 26 + 11 * i
        const tilt = b ? p * 0.52 * sin(i * 0.57) : 0
        return arrow(x, 82, x + 20 * tilt, 62, C, 1.5) + rect(x - 5, 93, 11, 15, encodedNormal(tilt), 0)
      }),
    'Normal strength',
  ),
  40: pic(
    'Height samples',
    'Local slopes',
    'The difference between neighboring heights controls which way the shading normal leans.',
    (b) =>
      relief(0) +
      loop(17, (i) => {
        const x = 24 + i * 12,
          h = 23 + 20 * sin(i * 0.69)
        return b ? arrow(x, 81, x - 17 * cos(i * 0.69), 54) : rect(x, 82 - h, 10, h, color(h / 47))
      }),
  ),
  41: pic(
    'Flat silhouette',
    'Displaced points',
    'Surface points move up and down along the original normal. The outline follows the height field.',
    (b, p) =>
      relief(b ? 31 * p : 0) +
      loop(17, (i) => dot(20 + i * 12.5, 83 - (b ? 31 * p * cos((i * pi) / 2) : 0), 3, O)),
    'Height',
  ),
  42: pic(
    'Flat UV lookup',
    'Height intersection',
    'The view ray first hits the top plane, then walks through the height map to pick a shifted texture sample.',
    (b, p) =>
      line(15, 59, 225, 59, S, 1) +
      path('M15 65H76V107H205V65H225', V, 4) +
      arrow(93 - (58 * p * 47) / 48, 12, b ? 93 + 58 * p : 93, b ? 107 : 59, O) +
      dot(93, 59, 4, C) +
      (b ? arrow(93, 117, 93 + 58 * p, 117, C) : ''),
    'Viewing angle',
  ),
  43: pic(
    'Coarse triangle',
    'Subdivided patch',
    'Each additional division adds smaller triangles inside the same boundary.',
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
    (p) => String(2 + Math.floor(p * 9)),
  ),
  44: pic(
    'Broad pattern',
    'Fine woven layer',
    'The large bands stay fixed as a finer thread pattern repeats on top.',
    (b, p) =>
      loop(5, (i) => rect(21 + 40 * i, 16, 40, 108, i % 2 ? P : V, 0)) +
      (b
        ? alpha(
            p,
            grid(25, 14, (x, y) => rect(21 + x * 8, 16 + y * 7.7, x % 2 ? 3 : 6, 3, (x + y) % 2 ? W : D, 0)),
          )
        : ''),
    'Thread weight',
  ),
  45: pic(
    'One projection',
    'Three projections',
    'Increase the stripe count. A top projection alone stretches down one side and leaves the other blank. Separate side projections keep the spacing.',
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
  ),
  46: pic(
    'Three grayscale masks',
    'One RGB texture',
    'Adjust roughness in the left half of the middle mask. Only green changes in the packed pixels. Red carries occlusion and blue carries metalness.',
    (b, p) => {
      const size = b ? 17 : 10
      return loop(b ? 1 : 3, (i) => {
        const cx = b ? 120 : 46 + i * 74
        return (
          grid(6, 6, (x, y) => {
            const channels = [
              x === 0 || y === 0 ? 48 : 255,
              x < 3 ? Math.round(255 * p) : 208,
              y < 3 ? 255 : 0,
            ]
            const pixel = b ? channels : Array(3).fill(channels[i])
            return rect(
              cx + (x - 3) * size,
              61 + (y - 3) * size,
              size - 1,
              size - 1,
              `rgb(${pixel.join(',')})`,
              0,
            )
          }) + text(cx, b ? 128 : 109, b ? 'R + G + B' : ['AO · R', 'Rough · G', 'Metal · B'][i], W, 11)
        )
      })
    },
    'Left patch roughness',
  ),
  47: pic(
    'Dense source',
    'Baked normals',
    'Increase the number of samples across the flat target. Each ray records the ridge orientation in one texel. Sparse samples can miss entire slopes.',
    (b, p) => {
      const n = 4 + Math.round(p * 26)
      const w = 200 / n
      return (
        relief(24) +
        loop(n, (i) => {
          const x = 20 + (i + 0.5) * w
          const phase = ((x - 20) * pi) / 25
          return b
            ? rect(x - w / 2, 115, w, 13, encodedNormal((24 * pi * sin(phase)) / 25), 0)
            : arrow(x, 115, x, 83 - 24 * cos(phase), C, 1)
        }) +
        line(20, 114, 220, 114, O)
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
    'Warping coordinates bends straight bands around a knot in the timber.',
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
    'Surface bounce',
    'Subsurface exit',
    'After scattering inside the material, light can leave at a range of points around its entry point.',
    (b, p) =>
      rect(12, 66, 216, 62, '#9b4865', 8) +
      arrow(45, 18, 98, 66, O) +
      (b
        ? loop(5, (i) => {
            const end = 98 + (i - 1.5) * (8 + 37 * p)
            return path(`M98 66Q103 ${92 + i * 14} ${end} 66`, P, 1.7) + arrow(end, 66, end + 5, 41, P, 1.5)
          }) + alpha(0.45, soft(8, oval(102 + 18 * p, 69, 12 + 73 * p, 16, P)))
        : arrow(98, 66, 150, 18, O)),
    'Scatter radius',
  ),
  51: pic(
    'Opaque slab',
    'Transmitting slab',
    'The opaque slab stops the beams. On the right, the outgoing brightness indicates the fraction of light that gets through.',
    (b, p) =>
      rect(92, 14, 52, 112, b ? '#396072' : S, 5) +
      loop(
        5,
        (i) =>
          arrow(18, 34 + i * 18, 91, 34 + i * 18, O) +
          (b ? alpha(p, arrow(92, 34 + i * 18, 222, 34 + i * 18, O)) : ''),
      ),
    'Transmission',
  ),
  52: pic(
    'Clear pane',
    'Frosted pane',
    'The light still comes through. Scattering obscures the shapes behind the pane.',
    (b, p) =>
      soft(b ? 9 * p : 0, tree(90, 122, 2.3) + tree(145, 122, 1.6) + lamp(163, 38)) +
      rect(28, 9, 184, 122, '#8de1ff25', 7),
    'Frost',
  ),
  53: pic(
    'Isotropic',
    'Brushed metal',
    'The highlight stretches across the brush direction on the same circular plate.',
    (b, p) =>
      dot(120, 70, 53, S) +
      dot(120, 70, 53, 'url(#shade)') +
      alpha(
        0.34,
        loop(15, (i) => line(85 + i * 5, 39, 85 + i * 5, 101, D, 0.8)),
      ) +
      soft(4, oval(120, 65, b ? 12 + 34 * p : 12, b ? 12 - 7 * p : 12, W)),
    'Anisotropy',
  ),
  54: pic(
    'Flake layer',
    'Clear top coat',
    'A narrow white reflection sits above the broad colored response of the paint.',
    (b, p) =>
      sample(0.88, '#9b2948') +
      loop(43, (i) => dot(120 + noise(i) * 66 - 33, 37 + noise(i + 69) * 66, 0.75, P)) +
      (b ? alpha(p, path('M79 65Q88 31 130 33', W, 5)) : ''),
    'Coat strength',
  ),
  55: pic(
    'Fixed tint',
    'Angle-dependent tint',
    'A curved shell shows different colors at its center and rim. Shift the viewing angle to move the bands.',
    (b, p) =>
      loop(51, (i) => dot(120, 70, 52 - i, b ? hue(i * 3.4 + 230 * p) : V)) +
      dot(120, 70, 52, 'url(#shade)') +
      oval(100, 50, 12, 6, W),
    'Viewing angle',
  ),
  56: pic(
    'Plain fabric',
    'Fiber sheen',
    'A soft band of grazing light brings out the folds near their edges.',
    (b, p) =>
      loop(5, (i) =>
        group(
          20 + i * 40,
          16,
          rect(0, 0, 41, 108, '#752752') +
            soft(4, rect(3, 0, 12, 106, D)) +
            (b ? alpha(p, soft(4, rect(28, 1, 7, 105, P))) : ''),
        ),
      ),
    'Sheen',
  ),
  57: pic(
    'Top reflection',
    'Two light paths',
    'The second reflection travels farther inside the film. Thickness changes the phase difference.',
    (b, p) => {
      const d = 13 + p * 37
      return (
        rect(24, 62, 192, d, '#45808b') +
        arrow(57, 16, 101, 62, O) +
        arrow(101, 62, 145, 16, O) +
        (b
          ? path(`M101 62l${d / 2} ${d} ${d / 2} ${-d}`, C) + arrow(101 + d, 62, 145 + d, 16, hue(p * 280))
          : '')
      )
    },
    'Film thickness',
  ),
  58: pic(
    'Unlit sign',
    'Self-emission',
    'The sign remains bright in shadow. Surrounding bricks keep their shading.',
    (b, p) =>
      wall(30, 14, 180, 112, D) +
      rect(70, 38, 100, 64, B, 6) +
      group(
        120,
        70,
        path('M8 -24L-16 4H0L-8 24 16 -4H0Z', b ? C : S, 3) +
          (b ? alpha(p, soft(5, path('M8 -24L-16 4H0L-8 24 16 -4H0Z', C, 9))) : ''),
      ),
    'Glow',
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
}
