import * as T from 'three'
import {
  aqua,
  amber,
  batch,
  cuboid,
  glow,
  gold,
  group,
  ink,
  mesh,
  ocean,
  polar,
  rand,
  range,
  ring,
  snow,
  sphere,
  stick,
  tau,
  v,
} from './kit'
import type { Study } from '../../worlds/primitives'

function crystal(root: T.Group) {
  const source = group(root, v(-2.36, -0.49))
  const jewel = group(source, v(-0.32, 0))
  const facets = new T.MeshStandardMaterial({
    color: 0x25def9,
    emissive: 0x004979,
    roughness: 0.2,
    flatShading: true,
  })
  mesh(jewel, new T.OctahedronGeometry(0.354), v(), facets).scale.y = 2.15
  for (const sign of [-1, 1]) {
    const band = ring(jewel, v(0, sign * 0.385), 0.211, 0.035, 0xf1a556)
    band.rotation.set(Math.PI / 2 + 0.24, 0.38 * sign, 0.14)
    for (let i = 0; i < 4; i++) {
      const a = (tau * i) / 4
      stick(
        jewel,
        v(0.195 * Math.cos(a), sign * 0.36, 0.195 * Math.sin(a)),
        v(0, sign * 0.78),
        0.037,
        amber,
        0.003,
      )
    }
  }
  ring(jewel, v(0, 0, -0.17), 0.47, 0.012, glow(aqua, 0.65)).scale.y = 1.94
  sphere(source, v(), 0.107, glow(snow))
  sphere(source, v(), 0.175, glow(aqua, 0.23))
  stick(jewel, v(0, -1.47), v(0, -0.86), 0.31, ocean, 0.42)
  stick(jewel, v(0, -0.92), v(0, -0.85), 0.43, amber, 0.4)
  return source
}

function lift(root: T.Group) {
  for (const x of [2.62, 3.04]) {
    cuboid(root, v(x, 0, -0.38), 0.102, 3.8, 0.14, ocean)
    cuboid(root, v(x, 0, -0.29), 0.032, 3.8, 0.04, glow(0x7796bd))
  }
  for (let i = -5; i <= 5; i++)
    cuboid(root, v(2.83, i * 0.25, -0.38), 0.39, 0.033, 0.08, i === 0 ? amber : 0x47638a)
  const receiver = group(root, v(2.36, 0))
  cuboid(receiver, v(0.42, 0, -0.091), 0.75, 0.55, 0.42, ink)
  cuboid(receiver, v(0.48, 0.27), 0.93, 0.12, 0.59, 0x597baa)
  cuboid(receiver, v(0.48, 0.333), 0.95, 0.028, 0.6, amber)
  for (const i of [0, 1, 2])
    cuboid(receiver, v(0.41 + i * 0.116, -0.02, 0.13), 0.056, 0.16, 0.03, glow(gold)).rotation.z = -0.34
  stick(receiver, v(0.066), v(0.26), 0.246, amber, 0.29)
  ring(receiver, v(0.078), 0.221, 0.023, glow(gold)).rotation.y = Math.PI / 2
  sphere(receiver, v(), 0.119, glow(snow))
  sphere(receiver, v(), 0.171, glow(gold, 0.31))
  for (let i = 0; i < 10; i++) {
    const a = (tau * i) / 10
    stick(receiver, polar(a, 0.169), polar(a, 0.203 + rand(i + 8) * 0.127), 0.012, glow(gold), 0.001)
  }
  return receiver
}

// Each measured segment has a straight core. Round caps join adjacent pieces.
function stroke(parent: T.Group, radius: number, material: T.Material) {
  const rods = new T.InstancedMesh(new T.CylinderGeometry(radius, radius, 1, 10), material, 24)
  const joints = new T.InstancedMesh(new T.SphereGeometry(radius, 10, 7), material, 23)
  rods.frustumCulled = joints.frustumCulled = false
  parent.add(rods, joints)
  const up = v(0, 1),
    matrix = new T.Matrix4(),
    rotation = new T.Quaternion(),
    mid = v(),
    delta = v()
  return (points: T.Vector3[]) => {
    for (let i = 0; i < 24; i++) {
      const a = points[i],
        b = points[i + 1]
      mid.lerpVectors(a, b, 0.5)
      delta.subVectors(b, a)
      const length = delta.length()
      rotation.setFromUnitVectors(up, delta.normalize())
      rods.setMatrixAt(i, matrix.compose(mid, rotation, v(1, length, 1)))
      if (i) joints.setMatrixAt(i - 1, matrix.makeTranslation(a.x, a.y, a.z))
    }
    rods.instanceMatrix.needsUpdate = joints.instanceMatrix.needsUpdate = true
  }
}
export function crystalLift(root: Study['root']) {
  const left = crystal(root),
    right = lift(root)
  const core = stroke(root, 0.021, glow(snow))
  const halo = stroke(root, 0.051, glow(0x16e9ff, 0.36))
  const outer = stroke(root, 0.108, glow(0x27adff, 0.082))
  const reference = range(22).map(() => sphere(root, v(), 0.015, glow(gold)))
  batch(
    root,
    range(95).map((i) => v(8 * rand(i) - 4, 4 * rand(i + 777) - 2, -1.65)),
    0.008,
    0x5b6187,
  )
  const points = range(25).map(() => v())
  return (a: number, b: number) => {
    right.position.y = a / 100
    const from = left.position,
      to = right.position
    let length = 0
    points.forEach((point, i) => {
      const t = i / 24
      const width = i === 0 || i === 24 ? 0 : Math.sin(Math.PI * t) * 0.008 * b
      point.lerpVectors(from, to, t)
      point.y += (rand(i) - 0.5) * width
      point.z += (rand(19 * i) - 0.5) * width
      if (i) length += point.distanceTo(points[i - 1])
    })
    core(points)
    halo(points)
    outer(points)
    reference.forEach((mark, i) => {
      mark.visible = b > 0
      mark.position.lerpVectors(from, to, (i + 1) / 23)
    })
    return (
      'Direct distance ' + from.distanceTo(to).toFixed(2) + ' m · Beam length ' + length.toFixed(2) + ' m'
    )
  }
}
