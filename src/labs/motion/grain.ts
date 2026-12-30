import * as T from 'three'
import { samples } from '../../illustrations/samplePattern'
import { plane, texture, v } from './kit'
import type { Study } from '../../worlds/primitives'

const height = 64
// Evaluate a wrapped Gaussian around each point, with sigma equal to 8% of tile height.
export function density(points: ReturnType<typeof samples>) {
  const values = new Float64Array(2 * height * height)
  function kernel(x: number, period: number) {
    return Float64Array.from({ length: period * height }, (_, i) => {
      const d = Math.abs((i + 0.5) / height - x)
      return Math.exp(-0.5 * (Math.min(d, period - d) / 0.08) ** 2)
    })
  }
  for (const p of points) {
    const row = kernel(p.x, 2),
      column = kernel(p.y, 1)
    for (let i = 0; i < height; i++)
      for (let j = 0; j < row.length; j++) values[i * row.length + j] += row[j] * column[i]
  }
  const mean = values.reduce((sum, z) => sum + z, 0) / values.length
  const spread = Math.sqrt(values.reduce((sum, z) => sum + (z / mean - 1) ** 2, 0) / values.length)
  return { values, mean, spread }
}

export function grain({ root, a, b }: Study) {
  const readout: string[] = []
  for (const side of [-1, 1]) {
    const points = samples(a, side < 0 ? 1 : b)
    const { values, mean, spread } = density(points)
    readout.push((100 * spread).toFixed(1) + '%')
    const map = texture(
      (ctx) => {
        ctx.fillStyle = '#182842'
        ctx.fillRect(0, 0, 640, 660)
        ctx.fillStyle = '#081323'
        ctx.fillRect(0, 0, 640, 320)
        ctx.fillStyle = '#ffd681'
        for (const { x, y } of points)
          for (const dx of [-640, 0, 640])
            for (const dy of [-320, 0, 320]) {
              const px = x * 320 + dx,
                py = y * 320 + dy
              if (px < -6 || px > 646 || py < -6 || py > 326) continue
              ctx.beginPath()
              ctx.arc(px, py, 5.6, 0, 2 * Math.PI)
              ctx.fill()
            }
        const pixels = ctx.createImageData(2 * height, height)
        for (let i = 0; i < values.length; i++) {
          const d = values[i] / mean
          pixels.data.set([5 + 28 * d + 80 * Math.max(d - 1, 0), 12 + 126 * d, 24 + 133 * d, 255], i * 4)
        }
        ctx.putImageData(pixels, 0, 340)
        ctx.drawImage(ctx.canvas, 0, 340, 2 * height, height, 0, 340, 640, 320)
      },
      640,
      660,
    )
    plane(
      root,
      v(1.59 * side),
      3.02,
      (3.02 * 660) / 640,
      new T.MeshBasicMaterial({ map, side: T.DoubleSide }),
    )
  }
  return 'Density variation · ' + readout[0] + ' left · ' + readout[1] + ' right'
}
