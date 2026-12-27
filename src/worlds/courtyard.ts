import {
  Mesh,
  CylinderGeometry,
  Group,
  MeshStandardMaterial,
  Shape,
  ExtrudeGeometry,
  InstancedMesh,
  OctahedronGeometry,
  Object3D,
  Color,
} from 'three'
import { block, paint, random, type Study } from './primitives'

export function shadows({ root, a, b, id, sun }: Study) {
  const level = id === 140 ? 32 * 2 ** a : id === 142 ? 128 : 1024
  const shadow = sun.shadow
  if (shadow.mapSize.x !== level) {
    shadow.map?.dispose()
    shadow.map = null
    shadow.mapSize.set(level, level)
  }
  shadow.radius = id === 142 ? a : 1
  sun.position.set(6 * Math.sin((b * Math.PI) / 180), 6, 6 * Math.cos((b * Math.PI) / 180))
  if (id === 117) sun.intensity = a * 0.054
  const base = block(root, 4.7, 0.15, 3.8, 0, -0.725, 0, 0x928ba8)
  base.receiveShadow = true
  const lamp = new Group()
  lamp.position.y = -0.65 + (id === 113 ? a * 0.007 : 0)
  root.add(lamp)
  for (const x of [-0.35, 0.35])
    for (const z of [-0.35, 0.35]) block(lamp, 0.083, 1.14, 0.083, x, 0.57, z, 0x20435c)
  block(lamp, 0.88, 0.13, 0.88, 0, 0.24, 0, 0x30516c)
  block(lamp, 0.95, 0.07, 0.95, 0, 0.3, 0, 0xfdbc57)
  const pane = block(lamp, 0.53, 0.74, 0.53, 0, 0.68, 0, 0xffc15b)
  pane.material.emissive.set(0xa55015)
  const roof = new Mesh(new CylinderGeometry(0.16, 0.88, 0.42, 4), paint(0x256679))
  roof.position.y = 1.28
  roof.rotation.y = Math.PI / 4
  lamp.add(roof)
  const cap = new Mesh(new OctahedronGeometry(0.15), paint(0xffbf55))
  cap.position.y = 1.56
  lamp.add(cap)
  lamp.traverse((m) => {
    m.castShadow = true
    m.receiveShadow = true
  })
  return id === 117
    ? 'Direct intensity · ' + sun.intensity.toFixed(2)
    : id === 113
      ? 'Gap · ' + (lamp.position.y + 0.65).toFixed(2) + ' units'
      : level + ' × ' + level + ' shadow map · ' + (id === 142 ? 'filtered' : 'single sample')
}

function crystals({ root, id, a }: Study) {
  const count = id === 168 ? 65 : a * 6
  const cluster = new InstancedMesh(
    new OctahedronGeometry(0.1),
    new MeshStandardMaterial({ roughness: 0.27, flatShading: true }),
    count,
  )
  const o = new Object3D()
  if (id === 277) block(root, 4.2, 0.22, 2.1, 0, -0.44, 0, 0x475476)
  for (let i = 0; i < count; i++) {
    const h = random(3 * i + 19)
    const k = 3 * i + 11
    if (id === 168) {
      const t = a / 100
      o.position.set(
        t * (random(k) - 0.5) * 4.8,
        -1 + 4 * t * (1 - t) + t * (0.3 + h),
        t * (random(k + 1) - 0.5) * 2.1,
      )
      o.rotation.set(i + t * 6, i + t * 12, h * 3 + 9 * t)
      o.scale.setScalar(0.68 + h * 0.94)
      o.scale.y *= 1.83
    } else {
      o.position.set(
        ((i % a) - (a - 1) / 2) * (3.66 / (a - 1)),
        -0.33 + 0.1 * (3.6 + 3.5 * h),
        0.315 * (Math.floor(i / a) - 2.5),
      )
      o.scale.set(1.37, 3.6 + 3.5 * h, 1.37)
    }
    o.updateMatrix()
    cluster.setMatrixAt(i, o.matrix)
    cluster.setColorAt(i, new Color(0x8c4ced).lerp(new Color(0x5ffaf0), random(k + 7)))
  }
  root.add(cluster)
  return id === 168 ? '65 solid shards · ' + a + '% of flight' : count + ' crystals · one instanced draw'
}
export function ruins(ctx: Study) {
  const { root, id, a } = ctx
  if (id === 168 || id === 277) return crystals(ctx)
  const dx = (i: number, j: number) => (i === 0 || i === 6 ? 0 : (random(i * 37 + j) - 0.5) * 0.24)
  let blocks = 0
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * 0.51,
        y = (j - 1.5) * 0.42
      if (id === 194 && ((a > 0 && i === 2 && j === 1) || (a === 2 && Math.abs(x) < 0.5 && j <= 2))) continue
      const shape = new Shape()
      shape.moveTo(-0.25 + dx(i, j), -0.204)
      shape.lineTo(0.25 + dx(i + 1, j), -0.204)
      shape.lineTo(0.25 + dx(i + 1, j + 1), 0.204)
      shape.lineTo(-0.25 + dx(i, j + 1), 0.204)
      shape.closePath()
      const side = Math.sign(x),
        tier = Math.sign(y)
      const color =
        id === 191
          ? side > 0
            ? tier > 0
              ? 0x79c4af
              : 0xe69758
            : tier > 0
              ? 0x8496e1
              : 0xc881c1
          : [0xb2a5bb, 0x9888a9, 0xc3b7c8][(i + j) % 3]
      const chunk = new Mesh(
        new ExtrudeGeometry(shape, {
          depth: 0.38,
          bevelSegments: 1,
          bevelThickness: 0.006,
          bevelSize: 0.004,
        }),
        [paint(color), paint(0x633f57)],
      )
      const group = id === 191 && a > 0 ? 0.21 : 0
      const spread = id === 191 ? (a === 2 ? 0.22 : 0) : id === 190 ? a * 0.004 : 0
      chunk.position.set(
        x * (1 + spread) + side * group,
        y * (1 + spread) + tier * group,
        -0.19 + spread * (random(i + 6 * j) - 0.5) * 1.6,
      )
      chunk.rotation.y = spread * (random(i + 6 * j + 3) - 0.5)
      root.add(chunk)
      blocks++
    }
  return id === 191
    ? ['One wall', 'Four clusters', '24 separate pieces'][a]
    : blocks + ' blocks · ' + (id === 190 ? 'same fracture pattern' : ['intact', 'impact', 'breach'][a])
}
