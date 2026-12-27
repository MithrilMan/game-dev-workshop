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
    'Flat normal · even light',
    'Mapped normal · changing light',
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
    'Height samples',
    'Slope changes direction',
    'Gold dots mark rising, level and falling areas. Compare the three arrows on the right. A rising slope tilts the normal left. The base mesh stays flat.',
    (b) => {
      const y = (i: number) => 98 - 62 * Math.exp(-((i - 6) ** 2) / 9)
      const x = (i: number) => 24 + i * 16
      return (
        loop(13, (i) =>
          rect(x(i) - 7, y(i), 14, 113 - y(i), b ? '#39395b' : color(0.15 + (0.81 * (107 - y(i))) / 78), 2),
        ) +
        plot(13, (i) => [x(i), y(i)], V, 2) +
        line(16, 115, 224, 115, S, 3) +
        loop(3, (j) => {
          const i = 3 + 3 * j,
            k = (y(i + 1) - y(i - 1)) / 32,
            l = Math.hypot(1, k)
          return (
            (b ? arrow(x(i), y(i), x(i) + (31 * k) / l, y(i) - 31 / l, C, 3) : '') +
            dot(x(i), y(i), 4, O) +
            text(x(i), 132, ['Rise', 'Peak', 'Fall'][j], W, 11)
          )
        })
      )
    },
  ),
  41: pic(
    'Flat mesh',
    'Displaced mesh',
    'Raise the displacement and compare the gold vertices with the dashed starting contour. Both the mesh and its outer edge move.',
    (b, p) => {
      const y = (i: number) => 74 - (b ? p * 34 * cos((i * pi) / 2) : 0)
      return (
        plot(
          19,
          (i) => (i === 0 ? [20, 119] : i === 18 ? [220, 119] : [20 + (i - 1) * 12.5, y(i - 1)]),
          S,
          1.3,
          '#423774',
        ) +
        loop(16, (i) => {
          const x = 20 + i * 12.5
          return (
            line(x, 119, x, y(i), S, 1.1) +
            line(x, 119, x + 12.5, y(i + 1), S, 1.1) +
            line(x, 74, x + 6, 74, W, 1.2)
          )
        }) +
        plot(17, (i) => [20 + i * 12.5, y(i)], V, 3) +
        loop(17, (i) => dot(20 + i * 12.5, y(i), 3.1, O)) +
        (b && p > 0.1 ? loop(7, (i) => arrow(45 + 25 * i, 74, 45 + 25 * i, y(2 + i * 2), C, 1.8)) : '')
      )
    },
    'Height',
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
