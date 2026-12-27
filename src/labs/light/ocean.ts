import type { Study } from '../../worlds/primitives'
import { T, pct } from './kit'

// Decimation in time. Transform rows, then columns of a Hermitian spectrum.
const size = 64
function inverse(real: Float64Array, imaginary: Float64Array, base: number, step: number) {
  for (let i = 1, j = 0; i < size; i++) {
    let bit = size >> 1
    while (j & bit) {
      j ^= bit
      bit >>= 1
    }
    j ^= bit
    if (j <= i) continue
    const p = base + i * step,
      q = base + j * step
    for (const data of [real, imaginary]) {
      const v = data[p]
      data[p] = data[q]
      data[q] = v
    }
  }
  for (let length = 2; length <= size; length *= 2) {
    for (let i = 0; i < size; i += length)
      for (let k = 0; k < length / 2; k++) {
        const theta = (Math.PI * 2 * k) / length,
          c = Math.cos(theta),
          s = Math.sin(theta)
        const left = base + (i + k) * step,
          right = left + step * (length / 2)
        const u = real[right] * c - imaginary[right] * s,
          v = real[right] * s + imaginary[right] * c
        real[right] = real[left] - u
        imaginary[right] = imaginary[left] - v
        real[left] += u
        imaginary[left] += v
      }
  }
  for (let i = base; i < base + step * size; i += step) {
    real[i] /= size
    imaginary[i] /= size
  }
}
export function ocean({ root, a, b }: Study) {
  const N = size * size,
    real = new Float64Array(N),
    imaginary = new Float64Array(N)
  function mode(x: number, y: number, amp: number, offset: number) {
    const phase = offset + ((b * Math.PI) / 180) * Math.sqrt(Math.hypot(x, y))
    for (const sign of [-1, 1]) {
      const i = ((size + sign * x) % size) + size * ((size + sign * y) % size)
      real[i] += amp * Math.cos(phase) * N * 0.5
      imaginary[i] += sign * amp * Math.sin(phase) * N * 0.5
    }
  }
  mode(2, 1, 0.35, 0)
  mode(-1, 3, 0.18, 2)
  for (let i = 1; i <= 27; i++) mode(5 + (i % 13), ((i * 7) % 23) - 11, 0.048 * Math.sqrt(a / 100), i * 1.52)
  for (let j = 0; j < size; j++) inverse(real, imaginary, j * size, 1)
  for (let i = 0; i < size; i++) inverse(real, imaginary, i, size)
  const grid = new T.PlaneGeometry(5.25, 3.54, size, size)
  const positions = grid.attributes.position,
    tint = new T.BufferAttribute(new Float32Array(positions.count * 3), 3)
  const c = new T.Color()
  for (let j = 0; j <= size; j++)
    for (let i = 0; i <= size; i++) {
      const h = real[(i % size) + size * (j % size)],
        vertex = i + (size + 1) * j
      positions.setZ(vertex, h)
      c.setHSL(0.56 - h * 0.055, 0.72, 0.24 + 0.26 * h)
      tint.setXYZ(vertex, c.r, c.g, c.b)
    }
  grid.setAttribute('color', tint)
  grid.computeVertexNormals()
  const mesh = new T.Mesh(
    grid,
    new T.MeshStandardMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      roughness: 0.36,
      polygonOffset: true,
      polygonOffsetFactor: 2,
      polygonOffsetUnits: 1,
    }),
  )
  mesh.add(
    new T.Mesh(
      grid,
      new T.MeshBasicMaterial({ wireframe: true, color: 0xbbfffb, transparent: true, opacity: 0.23 }),
    ),
  )
  mesh.rotation.set(-1.07, -0.13, 0.04)
  mesh.scale.set(0.96, 0.76, 0.56)
  root.add(mesh)
  return '4,096 frequency bins · short-wave energy ' + pct(a / 100)
}
