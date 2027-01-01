import {
  Mesh,
  PlaneGeometry,
  Float32BufferAttribute,
  Color,
  CylinderGeometry,
  ConeGeometry,
  InstancedMesh,
  Object3D,
  LineSegments,
  WireframeGeometry,
  LineBasicMaterial,
  SphereGeometry,
} from 'three'
import { paint, random, type Study } from './primitives'
const clamp = (x: number) => Math.min(1, Math.max(0, x))
function hill(x: number, z: number) {
  const peak = (u: number, v: number, w: number) => Math.exp(-((x - u) ** 2 + (z - v) ** 2) / w)
  return (
    1.37 * peak(-0.52, -0.32, 0.68) +
    0.86 * peak(1, 0.26, 0.27) +
    0.51 * peak(0.76, -0.85, 0.3) +
    0.06 * Math.sin(x * 6 + z * 2) * Math.cos(5 * z + 2 * x)
  )
}
const trail = (x: number, z: number) => Math.abs(z - 0.46 * Math.sin(2.1 * x) - 0.32)
const crater = (x: number, z: number, a: number) => Math.hypot(x - 0.34, z - 0.23) / (0.16 + a * 0.008)
export function island({ id, root, a }: Study) {
  const n = id === 70 ? a : 96
  const rut = (d: number) => (a / 100) * Math.exp(-(((d - 0.12) / 0.054) ** 2))
  const value = (x: number, z: number) => {
    const d = trail(x, z),
      r = crater(x, z, a)
    let h = hill(x, z)
    if (id === 76) h -= 0.28 * rut(d)
    if (id === 196) h += 0.16 * Math.exp(-(((r - 1) / 0.18) ** 2)) - 0.49 * clamp(1 - r * r)
    return h - 0.64
  }
  const ground = new PlaneGeometry(4, 3, n, n)
  ground.rotateX(-Math.PI / 2)
  const p = ground.attributes.position
  for (let i = 0; i < p.count; i++) p.setY(i, value(p.getX(i), p.getZ(i)))
  ground.computeVertexNormals()
  let coverage = 0
  const colors = []
  for (let i = 0; i < p.count; i++) {
    const h = p.getY(i) + 0.64,
      x = p.getX(i),
      z = p.getZ(i),
      ny = ground.attributes.normal.getY(i)
    const grass = new Color(0x348b70).lerp(new Color(0xb7bd67), clamp(h * 1.1))
    grass.lerp(new Color(0x6a5872), clamp((0.9 - ny) * 4))
    if (id === 69 || id === 84 || id === 70) {
      const snow =
        id === 69
          ? clamp((ny - Math.cos((a * Math.PI) / 180)) * 36)
          : id === 84
            ? clamp((h + 0.26 * ny - a * 0.017) * 13)
            : clamp((h - 0.98) * 9)
      grass.lerp(new Color(0xe4f6ff), snow)
      coverage += snow
    }
    if (id === 68 || id === 76) {
      const soil = clamp(((id === 68 ? a * 0.007 : 0.23) - trail(x, z)) * 13)
      grass.lerp(new Color(0xc1804d), soil)
      coverage += soil
      if (id === 76) grass.lerp(new Color(0x261834), rut(trail(x, z)))
    }
    if (id === 196) grass.lerp(new Color(0x3c2a43), clamp((1.32 - crater(x, z, a)) * 3))
    colors.push(...grass.toArray())
  }
  ground.setAttribute('color', new Float32BufferAttribute(colors, 3))
  const earth = paint(0xffffff)
  earth.vertexColors = true
  earth.flatShading = id === 70
  root.add(new Mesh(ground, earth))
  if (id === 70) {
    root.add(
      new LineSegments(
        new WireframeGeometry(ground),
        new LineBasicMaterial({ color: 0x0d2937, transparent: true, opacity: 0.36 }),
      ),
    )
    return (n + 1) ** 2 + ' samples · ' + n * n * 2 + ' triangles'
  }
  if (id === 65 || id === 79) {
    const limit = id === 79 ? a : 270
    const trunks = new InstancedMesh(new CylinderGeometry(0.016, 0.023, 0.24, 5), paint(0xab7542), limit)
    const crowns = new InstancedMesh(new ConeGeometry(0.13, 0.41, 7), paint(0xffffff), limit)
    const o = new Object3D()
    let count = 0
    for (let k = 1; k <= limit; k++) {
      const x = random(k * 7) * 3.78 - 1.89,
        z = random(k * 7 + 1) * 2.77 - 1.385
      const h = hill(x, z),
        slope = Math.hypot(hill(x + 0.01, z) - h, hill(x, z + 0.01) - h) / 0.01
      if (slope > 1.3 || h > (id === 65 ? a * 0.015 : 1.04)) continue
      const scale = 0.54 + random(k * 7 + 2) * 0.67
      o.position.set(x, value(x, z) + 0.07 * scale, z)
      o.scale.setScalar(scale)
      o.updateMatrix()
      trunks.setMatrixAt(count, o.matrix)
      o.position.y += 0.21 * scale
      o.updateMatrix()
      crowns.setMatrixAt(count, o.matrix)
      crowns.setColorAt(count, new Color(0x04413f).lerp(new Color(0x65b269), random(k * 7 + 3)))
      count++
    }
    trunks.count = crowns.count = count
    root.add(trunks, crowns)
    if (id === 79) return count + ' trees · 2 batches (trunks and crowns)'
    return count + ' trees from ' + limit + ' candidate sites'
  }
  if (id === 76) return 'Rut depth ' + (a * 0.0028).toFixed(3) + ' · Fixed wheel spacing'
  if (id === 196) return 'Rim radius ' + (0.16 + a * 0.008).toFixed(2) + ' · Center lowered by 0.49 units'
  return (
    (id === 68 ? 'Soil' : 'Snow') +
    ' · ' +
    Math.round((100 * coverage) / p.count) +
    '% mean blend weight across the grid'
  )
}
export function waves({ id, root, a, b }: Study) {
  const sample = (x: number, z: number) => {
    if (id === 108) {
      const theta = 3.7 * x + 1.6 * z - (b * Math.PI) / 180
      return [
        x + ((0.213 * a) / 100) * Math.cos(theta),
        0.31 * Math.sin(theta),
        z + ((0.092 * a) / 100) * Math.cos(theta),
      ]
    }
    const front = (side: number) => {
      const r = Math.hypot(x + side * (0.14 + 0.011 * b), z),
        offset = r - a * 0.027
      return (0.26 * Math.exp(-5 * offset * offset) * Math.cos(offset * 12)) / (1 + 0.46 * r)
    }
    return [x, front(-1) + front(1), z]
  }
  const geometry = (n: number) => {
    const g = new PlaneGeometry(4.9, 3, n, Math.ceil(n * 0.6))
    g.rotateX(-Math.PI / 2)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = sample(p.getX(i), p.getZ(i))
      p.setXYZ(i, x, y, z)
    }
    g.computeVertexNormals()
    return g
  }
  const water = paint(0x137ba4)
  water.roughness = 0.24
  root.add(new Mesh(geometry(160), water))
  if (id === 108) {
    const coarse = geometry(34)
    const wire = new LineSegments(
      new WireframeGeometry(coarse),
      new LineBasicMaterial({ color: 0xa0faff, transparent: true, opacity: 0.43 }),
    )
    coarse.dispose()
    wire.position.y = 0.014
    root.add(wire)
    const marker = new Mesh(new SphereGeometry(0.104, 24, 16), paint(0xff9f22))
    const [x, y, z] = sample(0, 0)
    marker.position.set(x, y + 0.14, z)
    root.add(marker)
    return 'Marker offset · ' + x.toFixed(2) + ' across · ' + y.toFixed(2) + ' up'
  }
  const height = sample(0, 0)[1]
  const buoy = new Mesh(new SphereGeometry(0.074, 20, 12), paint(0xffad27))
  buoy.position.y = height + 0.045
  root.add(buoy)
  const reading = Math.abs(height) < 0.005 ? '0.00' : height.toFixed(2)
  return 'Center height · ' + reading + ' scene units'
}
