import { T } from './kit'
import { bundle, deflection, sectionRay, surface } from './waterLens'

const size = 256
const side = size * 2
const input = side * side
const wrap = size - 1

// Four rays per cell of a repeating two-metre square. Each ray distributes
// its unit weight to the four nearest cell centers, including across seams.
function sun() {
  const count = new Float32Array(size * size)
  const heights = new Float32Array(input)
  const slopeX = new Float32Array(input)
  const slopeZ = new Float32Array(input)
  for (let i = 0; i < input; i++) {
    const wave = surface(((i % side) + 0.5) / size - 1, (Math.floor(i / side) + 0.5) / size - 1)
    heights[i] = wave.height
    slopeX[i] = wave.dx
    slopeZ[i] = wave.dz
  }
  return (strength: number, depth: number) => {
    count.fill(0)
    const a = strength * 0.001
    for (let i = 0; i < input; i++) {
      const dx = a * slopeX[i],
        dz = a * slopeZ[i]
      const shift = ((depth * 0.01 + a * heights[i]) * deflection(dx, dz) * size) / 2
      const x = (i % side) * 0.5 - 0.25 + dx * shift
      const z = Math.floor(i / side) * 0.5 - 0.25 + dz * shift
      const u = Math.floor(x),
        v = Math.floor(z)
      const fx = x - u,
        fz = z - v
      const left = u & wrap,
        right = (u + 1) & wrap
      const top = (v & wrap) * size,
        bottom = ((v + 1) & wrap) * size
      count[top + left] += (1 - fx) * (1 - fz)
      count[top + right] += fx * (1 - fz)
      count[bottom + left] += (1 - fx) * fz
      count[bottom + right] += fx * fz
    }
    return count
  }
}

function tiles() {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const paint = c.getContext('2d')!
  const image = paint.createImageData(size, size)
  const stone = new Float32Array(size * size)
  for (let i = 0; i < stone.length; i++) {
    const x = i % size,
      y = Math.floor(i / size)
    const r = Math.hypot(x - 127.5, y - 127.5)
    const angle = Math.atan2(y - 127.5, x - 127.5)
    const inlay = Math.abs(r - 87) < 2 || Math.abs(r - 94) < 1.5 || r < 41 + 30 * Math.cos(8 * angle)
    const seam = x % 32 === 0 || y % 32 === 0
    stone[i] = (seam ? 0.48 : inlay ? 1.34 : 0.88) + ((x * 163 + y * 311 + x * y * 113) % 17) / 130
  }
  return (rays: Float32Array) => {
    for (let i = 0; i < stone.length; i++) {
      const light = rays[i] / 4
      const glow = Math.max(0, light - 1)
      const s = stone[i]
      image.data[i * 4] = 9 + 25 * s + 115 * glow
      image.data[i * 4 + 1] = 36 + 100 * s * Math.sqrt(light) + 23 * glow
      image.data[i * 4 + 2] = 52 + 94 * s * Math.sqrt(light) + 8 * glow
      image.data[i * 4 + 3] = 255
    }
    paint.putImageData(image, 0, 0)
    return c
  }
}

export function pool(root: T.Group) {
  const canvas = document.createElement('canvas')
  canvas.width = 1200
  canvas.height = 600
  const ctx = canvas.getContext('2d')!
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  const card = new T.Mesh(
    new T.PlaneGeometry(6.6, 3.3),
    new T.MeshBasicMaterial({ map: texture, side: T.DoubleSide }),
  )
  root.add(card)
  const trace = sun(),
    bed = tiles()
  const x = (p: number) => 302 + p * 266
  const y = (h: number) => 65 - h * 253
  return (strength: number, depth: number) => {
    const { count } = bundle(strength, depth)
    const field = trace(strength, depth)
    const floor = y(-depth * 0.01)
    ctx.fillStyle = '#101729'
    ctx.fillRect(0, 0, 1200, 600)
    ctx.fillStyle = '#124157'
    ctx.beginPath()
    for (let i = 0; i <= 256; i++) {
      const ray = sectionRay(i / 128 - 1, strength, depth)
      ctx.lineTo(x(ray.x), y(ray.height))
    }
    ctx.lineTo(x(1), floor)
    ctx.lineTo(x(-1), floor)
    ctx.closePath()
    ctx.fill()
    ctx.strokeStyle = '#5be7d4'
    ctx.lineWidth = 5
    ctx.stroke()
    for (let i = -25; i <= 25; i++) {
      const ray = sectionRay(i * 0.04, strength, depth)
      ctx.strokeStyle = Math.abs(i) <= 4 ? '#ffca65' : '#c3d6e5'
      ctx.lineWidth = Math.abs(i) <= 4 ? 3.5 : 1.75
      ctx.beginPath()
      ctx.moveTo(x(ray.x), 12)
      ctx.lineTo(x(ray.x), y(ray.height))
      ctx.lineTo(x(ray.end), floor)
      ctx.stroke()
    }
    const floorImage = bed(field)
    ctx.drawImage(floorImage, 0, 127, size, 2, x(-1), floor, 532, 18)
    ctx.fillStyle = '#ffca65'
    ctx.beginPath()
    ctx.moveTo(302, floor)
    ctx.lineTo(290, floor + 21)
    ctx.lineTo(314, floor + 21)
    ctx.fill()
    ctx.drawImage(floorImage, 632, 10, 532, 532)
    for (const edge of [632, 1164]) {
      const wing = edge === 632 ? -21 : 21
      ctx.beginPath()
      ctx.moveTo(edge, 276)
      ctx.lineTo(edge + wing, 264)
      ctx.lineTo(edge + wing, 288)
      ctx.fill()
    }
    ctx.font = '600 33px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillStyle = '#e7eeff'
    ctx.fillText('Side view', 302, 583)
    ctx.fillText('Pool floor', 898, 583)
    texture.needsUpdate = true
    return 'Gold rays in the middle 4 cm · ' + count + ' of 9'
  }
}
