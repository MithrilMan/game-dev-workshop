import type { Vector3 } from 'three'
import { CanvasTexture, SRGBColorSpace } from 'three'

export type Capsule = { from: Vector3; to: Vector3; radius: number }

// Equal weights in a disk of slopes define the study light. Each direction
// gets one silhouette, so two overlapping body parts never block it twice.
const directions = Array.from({ length: 128 }, (_, i) => {
  const phi = (i >> 1) * 2.39996323 + (i % 2) * Math.PI
  const slope = Math.sqrt((2 * (i >> 1) + 1) / 128)
  const c = Math.cos(phi),
    s = Math.sin(phi)
  return { x: c * slope, z: s * slope }
})

const size = 352,
  scale = size / 3.3
function canvas() {
  const el = document.createElement('canvas')
  el.width = el.height = size
  return el.getContext('2d', { willReadFrequently: true })!
}

export function footprint() {
  const mask = canvas(),
    total = canvas()
  const map = new CanvasTexture(total.canvas)
  map.colorSpace = SRGBColorSpace
  mask.lineCap = 'round'
  total.globalCompositeOperation = 'lighter'
  total.globalAlpha = 1 / directions.length
  const tile = total.createImageData(size, size)
  function update(parts: Capsule[], angle: number) {
    const shift = Math.tan(angle)
    const samples = directions.map(({ x, z }) => {
      const dx = x + shift,
        slope = Math.hypot(dx, z)
      return { c: dx / slope, s: z / slope, stretch: Math.hypot(1, slope), slope }
    })
    total.clearRect(0, 0, size, size)
    for (const { c, s, slope, stretch } of samples) {
      mask.resetTransform()
      mask.clearRect(0, 0, size, size)
      // A projected ball is an ellipse stretched parallel to the ray's
      // horizontal direction. Draw a round stroke in the inverse basis.
      mask.setTransform(scale * c * stretch, scale * s * stretch, -scale * s, scale * c, size / 2, size / 2)
      for (const { from: a, to: b, radius } of parts) {
        mask.lineWidth = 2 * radius
        mask.beginPath()
        mask.moveTo((c * a.x + s * a.z - slope * a.y) / stretch, c * a.z - s * a.x)
        mask.lineTo((c * b.x + s * b.z - slope * b.y) / stretch, c * b.z - s * b.x)
        mask.stroke()
      }
      total.drawImage(mask.canvas, 0, 0)
    }
    const alpha = total.getImageData(0, 0, size, size).data
    for (let i = 0; i < size * size; i++) {
      const x = i % size,
        y = Math.floor(i / size)
      const grid = x % 44 === 0 || y % 44 === 0 ? 0.91 : 1
      const light = (1 - (0.92 * alpha[i * 4 + 3]) / 255) * grid
      tile.data[4 * i] = 198 * light
      tile.data[4 * i + 1] = 211 * light
      tile.data[4 * i + 2] = 216 * light + 7
      tile.data[4 * i + 3] = 255
    }
    total.putImageData(tile, 0, 0)
    map.needsUpdate = true
    // Report the exact central probe, independently of antialiasing and the texture resolution.
    return samples.filter(({ c, s, slope, stretch }) =>
      parts.some(({ from: a, to: b, radius }) => {
        const x = (c * a.x + s * a.z - slope * a.y) / stretch,
          y = c * a.z - s * a.x
        const dx = (c * b.x + s * b.z - slope * b.y) / stretch - x,
          dy = c * b.z - s * b.x - y
        const t = Math.max(0, Math.min(1, -(x * dx + y * dy) / (dx * dx + dy * dy || 1)))
        return Math.hypot(x + t * dx, y + t * dy) <= radius
      }),
    ).length
  }
  return { map, update }
}
