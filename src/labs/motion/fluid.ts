import type { Study } from '../../worlds/primitives'
import * as T from 'three'
import { v, plane, min, max, mix, sat } from './kit'

export function fluid({ root, a, b }: Study) {
  const w = 104,
    h = 52
  const cells = w * h
  const field = () => new Float32Array(cells)
  let x = field(),
    y = field(),
    warm = field(),
    cold = field()
  const divergence = field()
  function each(fn: (i: number, u: number, j: number) => void) {
    for (let j = 1; j < h - 1; j++) for (let u = 1; u < w - 1; u++) fn(j * w + u, u, j)
  }
  function advect(input: Float32Array) {
    const next = field()
    each((i, u, j) => {
      const sx = max(0, min(w - 1.001, u - x[i])),
        sy = max(0, min(h - 1.001, j - y[i]))
      const idx = Math.floor(sx) + w * Math.floor(sy)
      const tx = sx % 1,
        ty = sy % 1
      next[i] =
        mix(mix(input[idx], input[idx + 1], tx), mix(input[idx + w], input[idx + w + 1], tx), ty) * 0.995
    })
    return next
  }
  const measure = () =>
    each((i) => {
      divergence[i] = (x[i + 1] - x[i - 1] + y[i + w] - y[i - w]) * 0.5
    })
  for (let step = 0; step < a; step++) {
    each((i, u, j) => {
      const inlet = Math.exp(-((u - 12) ** 2 + (j - 24 - 5 * Math.sin(step * 0.22)) ** 2) / 11)
      const jet = Math.exp(-((u - 85) ** 2 + (j - 30 + 5 * Math.sin(step * 0.19)) ** 2) / 14)
      x[i] = mix(x[i], 3.16, inlet)
      x[i] = mix(x[i], -2.85, jet)
      y[i] += 0.75 * (jet - inlet) + 0.18 * Math.sin(0.63 * step) * (inlet + jet)
      warm[i] = sat(warm[i] + inlet)
      cold[i] = sat(cold[i] + jet)
    })
    const vx = advect(x),
      vy = advect(y)
    x = vx
    y = vy
    measure()
    let p = field(),
      next = field()
    for (let j = 0; j < b; j++) {
      each((i) => {
        next[i] = (p[i - 1] + p[i + 1] + p[i - w] + p[i + w] - divergence[i]) * 0.25
      })
      const swap = p
      p = next
      next = swap
    }
    each((i) => {
      x[i] -= (p[i + 1] - p[i - 1]) * 0.5
      y[i] -= (p[i + w] - p[i - w]) * 0.5
    })
    warm = advect(warm)
    cold = advect(cold)
  }
  measure()
  let rms = 0
  const data = new Uint8Array(cells * 4)
  for (let i = 0; i < cells; i++) {
    const t = Math.sqrt(warm[i]),
      q = Math.sqrt(cold[i])
    rms += divergence[i] ** 2
    data.set(
      [
        min(255, 17 + 236 * t + 34 * q),
        min(255, 27 + 116 * t + 201 * q),
        min(255, 54 + 28 * t + 201 * q),
        255,
      ],
      i * 4,
    )
  }
  const tex = new T.DataTexture(data, w, h)
  tex.colorSpace = T.SRGBColorSpace
  tex.magFilter = T.LinearFilter
  tex.needsUpdate = true
  plane(root, v(), 6.6, 3.3, new T.MeshBasicMaterial({ map: tex }))
  return '104 × 52 grid · RMS divergence ' + Math.sqrt(rms / cells).toFixed(4)
}
