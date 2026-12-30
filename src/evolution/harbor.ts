import { Batch, sequence } from './geometry'

const timber = 0x663747,
  iron = 0x263552,
  cream = 0xffce8a,
  red = 0xe14b31

export function launch() {
  const m = new Batch()
  // Successive ribs give the launch a raked bow and a broad transom.
  const stations = [
    [1.63, 0.65],
    [1.38, 0.84],
    [-0.65, 0.85],
    [-1.38, 0.56],
    [-2.08, 0.04],
  ]
  for (const [lo, hi, c] of [
    [-0.16, 0.21, iron],
    [0.21, 0.31, cream],
    [0.31, 0.67, red],
    [0.67, 0.76, timber],
    [0.76, 0.81, cream],
  ]) {
    const rib = (i: number, y: number, side: number): [number, number, number] => {
      const [z, w] = stations[i]
      return [side * w * (0.83 + 0.23 * y), y + (i === 4 ? 0.18 : 0), z]
    }
    for (let i = 0; i < stations.length - 1; i++) {
      for (const s of [-1, 1]) m.face(c, rib(i, lo, s), rib(i + 1, lo, s), rib(i + 1, hi, s), rib(i, hi, s))
      if (hi === 0.81) m.face(0xc87c44, rib(i, hi, -1), rib(i, hi, 1), rib(i + 1, hi, 1), rib(i + 1, hi, -1))
    }
    m.face(c, rib(0, lo, -1), rib(0, lo, 1), rib(0, hi, 1), rib(0, hi, -1))
  }
  for (const s of [-1, 1]) {
    for (let j = 0; j < 6; j++) {
      const x = s * (0.11 + 0.19 * j)
      m.box(x, 1.1, 0.571, 0.135, 0.041, 0.039, 0xf3b568)
      m.pole(s * 0.68, 1.93, -1.03 + j * 0.31, 0.098, 0.021, cream)
    }
    m.box(s * 0.68, 2.035, -0.25, 0.04, 0.034, 1.67, iron)
    m.box(s * 0.312, 1.52, 0.555, 0.025, 0.46, 0.017, timber)
    m.box(s * 0.312, 1.59, 0.555, 0.534, 0.03, 0.017, timber)
    m.tube([s * 0.62, 1.94, 0.49], [0.22, 2.73, -0.53], 0.012, iron, 0.012, 4)
  }
  m.box(0, 1.04, -0.29, 1.33, 0.58, 1.67, 0x378a97)
  m.box(0, 1.5, -0.29, 1.27, 0.55, 1.59, 0x214061)
  for (const s of [-1, 1]) {
    for (const z of [-1.08, -0.29, 0.5]) m.box(0.64 * s, 1.52, z, 0.07, 0.61, 0.07, cream)
    m.box(s * 0.305, 1.52, 0.519, 0.53, 0.42, 0.045, '*ffac53')
    m.box(s * 0.63, 0.96, 0.58, 0.07, 0.38, 0.07, cream)
    m.box(s * 0.64, 1.5, -0.67, 0.045, 0.36, 0.67, '*ed8a38')
    for (const z of [-0.85, 0.24, 1.18]) {
      m.tube([s * 0.78, 0.83, z], [s * 0.88, 0.41, z], 0.086, 0x21314a)
      m.box(s * 0.78, 0.95, z, 0.032, 0.31, 0.032, cream)
    }
    m.box(s * 0.78, 1.1, 0.16, 0.04, 0.04, 2.1, cream)
  }
  m.box(0, 1.84, -0.3, 1.58, 0.15, 1.9, 0xc5332a)
  m.box(0, 1.91, -0.3, 1.61, 0.045, 1.93, cream)
  for (let i = 0; i < 9; i++) m.box((i - 4) * 0.17, 1.937, -0.3, 0.16, 0.024, 1.88, 0xe8522b)
  m.pole(-0.35, 1.94, -0.29, 0.51, 0.115, iron)
  m.pole(-0.35, 2.37, -0.29, 0.12, 0.14, red)
  m.pole(0.22, 1.94, -0.53, 1.03, 0.026, timber)
  m.face(0xff5135, [0.22, 2.96, -0.53], [0.22, 2.73, -0.53], [0.84, 2.79, -0.3])
  m.lamp(0.22, 2.17, -0.53, 0.125)
  for (const x of [-0.47, 0.47]) {
    m.box(x, 0.61, 1.65, 0.18, 0.1, 0.04, '*ff3c18')
    m.box(x, 0.78, 1.48, 0.06, 0.33, 0.06, iron)
  }
  m.tube([-0.47, 0.95, 1.48], [0.47, 0.95, 1.48], 0.027, cream)
  m.box(0, 0.92, 1.14, 0.91, 0.23, 0.51, timber)
  for (let i = 0; i < 8; i++) m.box((i - 3.5) * 0.11, 1.05, 1.14, 0.102, 0.04, 0.51, 0xd78e50)
  for (let i = 0; i < 20; i++) {
    const p = (n: number): [number, number, number] => [
      Math.cos((n * Math.PI) / 10) * 0.21,
      0.62 + Math.sin((n * Math.PI) / 10) * 0.21,
      1.68,
    ]
    m.tube(p(i), p(i + 1), 0.061, i % 5 < 2 ? cream : red)
  }
  return m
}

function tower(m: Batch, x: number, z: number) {
  m.pole(x, -0.1, z, 1.2, 3.8, iron, 3.1)
  for (let i = 0; i < 6; i++)
    m.pole(x, 1 + i * 1.35, z, 1.36, 1.65 - i * 0.115, i % 2 ? cream : 0xc74738, 1.535 - i * 0.115, 14)
  m.pole(x, 9.1, z, 0.45, 1.18, iron, 1.67, 14)
  m.pole(x, 9.55, z, 1.44, 0.95, '*ffcb78', 0.95, 14)
  for (let i = 0; i < 10; i++) {
    const u = Math.sin(i * 0.628),
      v = Math.cos(i * 0.628)
    m.pole(x + u, 9.55, z + v, 1.5, 0.052, iron)
    m.pole(x + 1.6 * u, 9.55, z + 1.6 * v, 0.63, 0.04, iron)
    m.tube(
      [x + 1.6 * u, 10.15, z + 1.6 * v],
      [x + 1.6 * Math.sin((i + 1) * 0.628), 10.15, z + 1.6 * Math.cos((i + 1) * 0.628)],
      0.036,
      iron,
    )
  }
  m.pole(x, 11, z, 1.19, 1.65, red, 0.19, 14)
  m.pole(x, 12.12, z, 1.31, 0.07, iron)
  m.lamp(x, 13.43, z, 0.13)
}

function house(m: Batch, side: number, z: number, h: number, tint: number) {
  const x = side * 10.4
  const w = 5.4,
    d = 5.3
  m.box(x, 1 + h / 2, z, w, h, d, tint)
  const roof = side === 1 ? 0x293f5a : 0x493450
  for (const s of [-1, 1]) {
    const edge = x + s * (w / 2 + 0.44)
    m.face(roof, [x, h + 3, z - 3], [x, h + 3, z + 3], [edge, h + 0.91, z + 3], [edge, h + 0.91, z - 3])
    m.face(
      tint,
      [x - w / 2, h + 1, z + (s * d) / 2],
      [x + w / 2, h + 1, z + (s * d) / 2],
      [x, h + 3, z + (s * d) / 2],
    )
    m.box(edge, h + 0.92, z, 0.15, 0.18, 6, iron)
    m.tube([x, h + 3, z + 3], [edge, h + 0.91, z + 3], 0.09, red)
    for (let i = 0; i < 10; i++)
      m.tube([x, h + 3, z - 2.95 + i * 0.62], [edge, h + 0.91, z - 2.95 + i * 0.62], 0.043, 0x613740)
  }
  m.box(x, h + 3, z, 0.22, 0.21, 6.45, iron)
  m.box(x, h + 2.7, z - 1.6, 0.57, 1.65, 0.58, timber)
  const front = x - side * 2.74
  for (let j = 0; j < Math.floor(h / 0.28); j++) m.box(front, 1.1 + j * 0.28, z, 0.064, 0.036, d, 0x542a3f)
  for (const s of [-1, 1]) {
    m.tube(
      [front - side * 0.21, 3.54, z + s * 2.39],
      [front - side * 1.12, 3.26, z + s * 2.39],
      0.051,
      timber,
    )
    m.box(front - side * 0.16, h + 0.89, z + s * 1.45, 0.68, 0.097, 2.32, iron)
  }
  const bay = Math.round((4 - z) / 6.45) + (side > 0 ? 1 : 0)
  if (bay % 3 !== 0) {
    m.tag = bay % 3
    m.box(front - side * 0.22, 2.24, z, 0.021, 2.32, 4.99, iron)
    m.tag = 0
    for (const end of [-1, 1]) {
      const zz = z + end * 2.39
      m.pole(front - side * 0.29, 1, zz, 2.6, 0.096, timber)
      for (let j = 0; j < 3; j++)
        m.box(front - side * 0.62, 1.22 + 0.33 * j, zz, 0.42, 0.3, 0.43, j === 1 ? 0x9d5433 : 0x684039)
    }
  }
  if (h > 4 && bay % 3 !== 1) {
    m.box(front - side * 0.66, 4.87, z, 1.21, 0.114, 4.12, timber)
    m.box(front - side * 1.22, 5.51, z, 0.082, 0.08, 4.12, red)
    for (let j = -7; j <= 7; j++) m.box(front - side * 1.22, 5.19, z + j * 0.28, 0.042, 0.64, 0.04, timber)
  }
  for (let j = 0; j < Math.floor(h / 2.5); j++) {
    const y = 2.26 + 2.5 * j
    m.box(front, y - 1.05, z, 0.2, 0.17, d, timber)
    for (let i = -2; i <= 2; i++) {
      const cz = z + i * 0.95
      m.box(front, y, cz, 0.12, 1.37, 0.82, timber)
      m.box(front - side * 0.079, y, cz, 0.06, 1.17, 0.65, (i + j) % 3 ? '*ff9444' : 0x32516c)
      m.box(front - side * 0.11, y, cz, 0.06, 0.065, 0.69, timber)
      m.box(front - side * 0.11, y, cz, 0.06, 1.23, 0.05, timber)
    }
    for (const s of [-1, 1]) m.box(x + s * 1.25, y, z + 2.67, 1.05, 1.21, 0.08, '*ec884d')
  }
  for (const s of [-1, 1]) m.box(front, 1 + h / 2, z + s * 2.5, 0.22, h, 0.22, timber)
  if (bay % 3 === 2) {
    for (let i = 0; i < 16; i++) {
      const u = z - 2.49 + 0.332 * i
      m.tube([front, 3.75, u], [front - side * 1.32, 3.49, u], 0.17, i % 2 ? 0xf69956 : 0xbe2839, 0.17, 8)
    }
  } else m.box(front - side * 0.58, 3.61, z, 1.36, 0.15, d, bay % 3 ? 0x206764 : 0xb7383a)
  for (const s of [-1, 1]) m.lamp(front - side * 1.1, 3.17, z + s * 1.75, 0.28)
}

export function port() {
  const m = new Batch(),
    rng = sequence(928)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 10; i++) {
      const z = 4 - i * 6.45
      const x = s * 5.58
      m.box(s * 8.92, 0.78, z, 6.98, 0.4, 6.45, 0x704143)
      for (let j = 0; j < 12; j++)
        m.box(s * 6.67, 1, z + j * 0.53 - 2.91, 2.6, 0.115, 0.5, j % 2 ? 0xa35e43 : 0x995742)
      for (const dz of [-2.4, 0, 2.4]) {
        m.pole(x, 0, z + dz, 1.55, 0.18, timber)
        m.pole(x, 1.27, z + dz, 0.16, 0.19, 0xe0a26a)
        m.tube([x, 0.07, z + dz], [x, 0.76, z + dz + 0.7], 0.07, timber)
      }
      if (i !== 3 && i !== 6 && i !== 8)
        house(
          m,
          s,
          z,
          2.8 + Math.floor(rng() * 3) * 2.5,
          [0x9d4544, 0x467c8c, 0xc07852, 0xa2543f][Math.floor(rng() * 4)],
        )
      else {
        for (let j = 0; j < 6; j++) {
          const tx = s * (7 + rng() * 4),
            tz = z + rng() * 5 - 2.5
          m.pole(tx, 1, tz, 2, 0.15, timber)
          for (let k = 0; k < 3; k++) m.pole(tx, 2 + k, tz, 2.8, 1.12 - 0.18 * k, 0x205361, 0)
        }
      }
      m.pole(x, 1, z, 3.56, 0.082, timber)
      m.tube([x + s * 0.2, 4.35, z], [x - s * 1.23, 4.35, z], 0.067, timber)
      m.tube([x, 3.65, z], [x - s * 0.68, 4.34, z], 0.055, timber)
      m.pole(x - s * 1.04, 3.78, z, 0.56, 0.034, iron)
      m.lamp(x - s * 1.04, 3.52, z, 0.32)
      const cable = (t: number): [number, number, number] => [
        x,
        4.53 - Math.sin(t * Math.PI) * 0.82,
        z - 6.45 * t,
      ]
      for (let j = 0; j < 8; j++) {
        m.tube(cable(j / 8), cable((j + 1) / 8), 0.025, iron, 0.025, 4)
        if (j % 2) m.lamp(x, cable(j / 8)[1] - 0.12, cable(j / 8)[2], 0.103)
      }
      // Cargo breaks up the repeating waterfront silhouette.
      const crates = (i + (s === 1 ? 2 : 0)) % 4
      for (let j = 0; j < crates; j++) {
        const cx = x + 0.64 * s,
          cy = 1.42 + (j === 2 ? 0.71 : 0),
          cz = z - 1.6 + (j === 1 ? 0.83 : 0)
        m.box(cx, cy, cz, 0.74, 0.7, 0.76, 0xb36a40)
        for (const a of [-1, 1]) {
          m.box(cx, cy + 0.29 * a, cz, 0.78, 0.08, 0.8, 0x743c35)
          m.box(cx, cy, cz + a * 0.34, 0.78, 0.68, 0.054, 0x8e472d)
        }
        m.tube(
          [cx - 0.4 * s, cy - 0.29, cz - 0.29],
          [cx - 0.4 * s, cy + 0.29, cz + 0.29],
          0.047,
          0xe29b51,
          0.047,
          4,
        )
      }
      if (i % 2 === 1) {
        m.box(x - s * 1.6, 0.47, z + 2.33, 3.6, 0.27, 1.15, timber)
        for (let j = 0; j < 12; j++) m.box(x - s * j * 0.29, 0.63, z + 2.33, 0.27, 0.078, 1.15, 0x9c5e40)
        m.pole(x - s * 3.1, 0, z + 2.33, 1.1, 0.13, timber)
        m.lamp(x - s * 3.1, 1.24, z + 2.33, 0.145)
      }
    }
  }
  for (const z of [-3, -17, -36]) {
    const high = (x: number) => 5.74 + 0.034 * x * x
    for (let j = -13; j < 13; j++) {
      const x = j * 0.53
      m.tube([x, high(x), z], [x + 0.53, high(x + 0.53), z], 0.019, iron, 0.019, 4)
      if (j % 4 === 0) {
        m.pole(x, high(x) - 0.27, z, 0.27, 0.012, timber)
        m.lamp(x, high(x) - 0.41, z, 0.183)
      } else
        m.face(
          j % 2 ? 0xa82a44 : 0xe98b39,
          [x, high(x), z],
          [x + 0.26, high(x) - 0.52, z + 0.087],
          [x + 0.46, high(x + 0.46), z],
        )
    }
    for (const s of [-1, 1]) m.pole(s * 6.92, 1, z, 6.52, 0.066, timber)
  }
  // Candle floats use one rigid offset per hull, including the reflected pass.
  for (let i = 0; i < 38; i++) {
    const side = i % 2 ? 1 : -1
    const x = side * (1.64 + 0.96 * (0.5 + 0.5 * Math.sin(i * 18.7))),
      z = 2 - i * 1.08
    m.tag = 10 + i
    m.pole(x, 0.016, z, 0.068, 0.21, timber, 0.26, 6)
    m.pole(x, 0.083, z, 0.015, 0.26, cream, 0.26, 6)
    m.lamp(x, 0.256, z, 0.148)
    m.pole(x, 0.422, z, 0.025, 0.165, red, 0.119, 6)
    m.pole(x, 0.446, z, 0.037, 0.055, cream, 0, 6)
  }
  m.tag = 0
  tower(m, -3, -53)
  for (let j = 0; j < 3; j++)
    for (let i = -14; i <= 14; i++) {
      const x = i * (5 + j * 3) + rng() * 2,
        z = -72 - j * 35 - rng() * 17
      const h = (6 + rng() * 17 + j * 7) * (0.3 + 0.7 * Math.min(1, Math.abs(i) / 5))
      m.pole(x, -1, z, h, 9 + j * 5, j === 0 ? 0x344c6c : 0x564465, 0.6, 6)
      if (h > 12) m.pole(x, h * 0.75, z, h * 0.25 - 1, 2.8 + j, 0xa793ad, 0.6, 6)
    }
  return m
}
