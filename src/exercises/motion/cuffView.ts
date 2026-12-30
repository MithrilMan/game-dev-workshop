import type { Vector3 } from 'three'
import { midRing, sides, sleeveRing } from '../../labs/motion/kinematics'

export function cuff(angle: number, span: number, twist: boolean) {
  const mesh = Array.from(
    { length: 2 * midRing + 1 },
    (_, i) => sleeveRing(i, (angle * Math.PI) / 180, span, twist).vertices,
  )
  const center = mesh[midRing]
  const across = (i: number) => center[i].clone().sub(center[i + sides / 2])
  const vertical = across(0)
  const horizontal = across(6)
  const height = vertical.length() / 0.5
  const width = horizontal.length() / 0.5
  vertical.normalize()
  horizontal.normalize()
  // Rotate the cut into its own plane. Keep the physical length of each axis.
  const profile = center.map((v) => [v.dot(horizontal), -v.dot(vertical)])
  return { mesh, profile, height, width }
}
export type Cuff = ReturnType<typeof cuff>

// Rasterize once at the requested size. The enlarged view uses nearest-neighbor pixels.
export function thumbnail(ctx: CanvasRenderingContext2D, cut: Cuff, diameter: number) {
  const size = ctx.canvas.width
  const radius = diameter / 2
  ctx.clearRect(0, 0, size, size)
  ctx.beginPath()
  cut.profile.forEach(([x, y]) => ctx.lineTo(size / 2 + x * 4 * radius, size / 2 + y * 4 * radius))
  ctx.closePath()
  ctx.fillStyle = '#ffc875'
  ctx.fill()
}

// Fixed orthographic view of the same sleeve as in the main study.
export function sleeveView(ctx: CanvasRenderingContext2D, cut: Cuff) {
  const project = (v: Vector3) => {
    const z = 0.259 * v.x + 0.966 * v.z
    return {
      x: 122 + 105 * (0.966 * v.x - 0.259 * v.z),
      y: 120 - 105 * (0.94 * v.y - 0.342 * z),
      z: 0.94 * z + 0.342 * v.y,
    }
  }
  type Point = ReturnType<typeof project>
  const rings = cut.mesh.map((ring) => ring.map(project))
  const faces: { points: Point[]; fill: string; depth: number }[] = []
  function add(points: Point[], fill: string) {
    faces.push({ points, fill, depth: points.reduce((d, p) => d + p.z, 0) / points.length })
  }
  for (let i = 1; i < rings.length; i++) {
    for (let j = 0; j < sides; j++) {
      const k = (j + 1) % sides
      const points = [rings[i - 1][j], rings[i - 1][k], rings[i][k], rings[i][j]]
      const [a, b, c] = points
      const nx = (b.y - a.y) * (c.z - a.z) - (b.z - a.z) * (c.y - a.y)
      const ny = (b.z - a.z) * (c.x - a.x) - (b.x - a.x) * (c.z - a.z)
      const nz = ((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x)) / 105
      const lit = Math.max(0, (nx * 0.36 + ny * 0.81 - nz * 0.46) / (Math.hypot(nx, ny, nz) || 1))
      const seam = i % 4 === 0 || j === 1 || j === 10
      const band = i === midRing || i === midRing + 1
      const stripe = j === 3 || j === 4
      const hsl = band ? [37, 98, 50] : stripe ? [174, 75, 37] : seam ? [225, 43, 22] : [220, 56, 35]
      add(points, 'hsl(' + hsl[0] + ' ' + hsl[1] + '% ' + (hsl[2] + lit * 29) + '%)')
    }
  }
  add(rings.at(-1)!, '#172541')
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  ctx.save()
  ctx.scale(2, 2)
  ctx.lineWidth = 0.65
  for (const { points, fill } of faces.sort((a, b) => a.depth - b.depth)) {
    ctx.beginPath()
    for (const p of points) ctx.lineTo(p.x, p.y)
    ctx.closePath()
    ctx.fillStyle = ctx.strokeStyle = fill
    ctx.stroke()
    ctx.fill()
  }
  ctx.restore()
}
