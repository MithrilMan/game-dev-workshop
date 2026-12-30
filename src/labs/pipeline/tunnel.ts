import { passArtwork } from './passArtwork'

export const points = Array.from({ length: 24 }, (_, i) => ({
  x: ((i % 6) + 0.5) / 6,
  y: (Math.floor(i / 6) + 0.5) / 4,
  central: [8, 9, 14, 15].includes(i),
}))
export const radius = (cover: number) => 0.84 - cover * 0.0079 + 0.66 * (1 - cover / 100) ** 4
export function shade(x: number, y: number, r: number) {
  const d = Math.hypot((x - 0.5) * 1.6, y - 0.57) + Math.max(y - 0.625, 0) * 1.6
  const f = Math.max(0, Math.min(1, (d - r) * 100))
  return f * f * (3 - 2 * f)
}
export const linear = Float32Array.from({ length: 256 }, (_, i) => {
  const s = i / 255
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
})
export const shadow = 0.08
function layer(inside: boolean) {
  const canvas = passArtwork(inside)
  const pixels = canvas.getContext('2d')!.getImageData(0, 0, 1200, 600).data
  const readings = points.map(({ x, y }) => {
    const i = 4 * (Math.floor(y * 600) * 1200 + Math.floor(x * 1200))
    return (
      (inside ? shadow : 1) *
      (0.2126 * linear[pixels[i]] + 0.7152 * linear[pixels[i + 1]] + 0.0722 * linear[pixels[i + 2]])
    )
  })
  return { canvas, pixels, readings }
}
export function tunnel() {
  const sun = layer(false),
    wall = layer(true)
  function meter(cover: number, time: number, lamp = -1, weighted = false) {
    const r = radius(cover)
    const mean =
      points.reduce((sum, { x, y, central }, i) => {
        const f = shade(x, y, r)
        const value = sun.readings[i] * (1 - f) + wall.readings[i] * f + (lamp === i ? 2 : 0)
        return sum + value * (weighted && central ? 3 : 1)
      }, 0) / (weighted ? 32 : 24)
    const target = Math.min(12, Math.max(0.5, 0.18 / Math.max(0.001, mean)))
    const gain = 1 + (target - 1) * (1 - Math.exp(-time * 0.04))
    return { mean, target, gain, r }
  }
  return { sun, wall, meter }
}
