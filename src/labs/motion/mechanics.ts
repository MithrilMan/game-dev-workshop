import * as T from 'three'
import {
  aqua,
  amber,
  coral,
  gold,
  ink,
  ocean,
  snow,
  violet,
  v,
  group,
  mesh,
  sphere,
  stick,
  ring,
  cuboid,
  line,
  batch,
  tag,
  glow,
  buffer,
  polar,
  sat,
  range,
  min,
  max,
  cos,
  sin,
  PI,
  deg,
} from './kit'
import type { Holder } from './kit'
import type { Study } from '../../worlds/primitives'

export function hinge(root: Holder, point: T.Vector3, r: number, color = aqua) {
  const axis = v(0, 0, r * 0.75)
  stick(root, point.clone().sub(axis), point.clone().add(axis), r, ink)
  ring(root, point.clone().add(axis), r * 0.75, 0.018, glow(color))
  sphere(root, point.clone().add(axis), r * 0.38, glow(snow))
}
export function arm(root: Holder, start: T.Vector3, end: T.Vector3, r: number, col: number) {
  stick(root, start, end, r * 0.59, ink)
  stick(root, start.clone().lerp(end, 0.13), start.clone().lerp(end, 0.86), r * 1.07, col, r * 0.8)
  stick(root, start.clone().lerp(end, 0.72), start.clone().lerp(end, 0.77), r * 0.92, glow(snow))
}
export function solve(start: T.Vector3, goal: T.Vector3, l: number, k = l, sign = -1) {
  const delta = goal.clone().sub(start)
  const d = max(Math.abs(l - k) + 0.0001, min(delta.length(), l + k))
  const direction = delta.length() > 0.00001 ? delta.normalize() : v(1)
  const elbow = direction.clone().multiplyScalar(l)
  elbow
    .applyAxisAngle(v(0, 0, 1), sign * Math.acos(Math.max(-1, min(1, (l * l + d * d - k * k) / (2 * l * d)))))
    .add(start)
  return { elbow, hand: start.clone().addScaledVector(direction, d) }
}
function claws(root: Holder, point: T.Vector3, angle: number) {
  const mount = group(root, point)
  mount.rotation.z = angle
  for (const sign of [-1, 1]) {
    const p = v(0.16, 0.18 * sign)
    stick(mount, v(), p, 0.065, amber)
    stick(mount, p, v(0.4, 0.125 * sign), 0.058, gold, 0.024)
  }
}
function sleeve(
  root: Holder,
  angle: number,
  span: number,
  correction: number,
  weighted: boolean,
  corrected: boolean,
) {
  const sides = 24,
    count = 37
  const colors: number[] = [],
    faces: number[] = [],
    points: T.Vector3[] = []
  const axis = v(0, 0, 1)
  for (let i = 0; i < count; i++) {
    const t = (i - 18) / 18
    const w = sat(0.5 + (i - 18) / (span * 2))
    for (let j = 0; j < sides; j++) {
      const radial = polar(tauUnit(j), 0.25)
      const p = v(t, radial.x, radial.y)
      const transformed = p.clone().applyAxisAngle(axis, angle)
      const newP = p.lerp(transformed, w)
      const bell = 4 * w * (1 - w)
      newP.addScaledVector(
        v(0, radial.x, radial.y).applyAxisAngle(axis, angle * w),
        correction * bell * (1 - cos(angle * 0.5)),
      )
      points.push(newP)
      const color = weighted
        ? new T.Color(aqua).lerp(new T.Color(violet), w)
        : new T.Color(corrected ? aqua : coral)
      if (weighted) color.lerp(new T.Color(amber), bell)
      colors.push(...color.toArray())
      if (i > 0) {
        const c = i * sides + j,
          next = i * sides + ((j + 1) % sides)
        faces.push(c - sides, next - sides, c, next - sides, next, c)
      }
    }
    if (i % 3 === 0)
      line(root, [...points.slice(-sides), points[points.length - sides]], 0.006, glow(ink), 36)
  }
  function tauUnit(j: number) {
    return (PI * 2 * j) / sides
  }
  const geo = buffer(points, faces)
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  mesh(
    root,
    geo,
    v(),
    new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 0.48 }),
  )
  for (const p of [v(-1), polar(angle)]) hinge(root, p, 0.263)
}
function face(root: Holder, x: number, smile: number, blink: number, jaw: number) {
  const skull = group(root, v(x, 0.06, 0))
  sphere(skull, v(0, 0.01, -0.13), 1, ocean).scale.set(0.91, 1.12, 0.68)
  sphere(skull, v(0, 0.06, 0.12), 0.88, gold).scale.set(0.96, 1.04, 0.7)
  for (const s of [-1, 1]) {
    hinge(skull, v(s * 0.93, 0.04), 0.19)
    const eye = group(skull, v(s * 0.34, 0.2, 0.7))
    const height = 1 - 0.96 * blink
    const lid = sphere(eye, v(), 0.22, ink)
    lid.scale.set(0.92, height, 0.35)
    sphere(eye, v(0.015, 0.005, 0.065), 0.12, glow(aqua)).scale.set(0.76, height, 0.42)
    line(eye, [v(-0.21, 0, 0.12), v(0, 0.21 * (1 - blink), 0.12), v(0.21, 0, 0.12)], 0.026, ink)
    cuboid(eye, v(0, 0.36 + 0.05 * smile, 0.015), 0.36, 0.06, 0.085, ocean).rotation.z =
      s * (-0.11 + 0.28 * smile)
  }
  const jawPivot = group(skull, v(0, -0.25, 0.4))
  jawPivot.rotation.x = jaw * 0.48
  sphere(jawPivot, v(0, -0.31 - jaw * 0.3, 0.03), 0.49, amber).scale.set(1.22, 0.71, 0.65)
  const lips = range(22).map((i) => {
    const x = (i / 21) * 2 - 1
    const base = -0.36 + smile * (0.27 * x * x - 0.085)
    return [
      v(x * (0.41 + smile * 0.1), base, 0.81),
      v(x * (0.41 + smile * 0.1), base - 0.052 - 0.44 * jaw * (1 - x * x), 0.81),
    ]
  })
  const faces: number[] = []
  for (let i = 0; i < 42; i += 2) faces.push(i, i + 1, i + 2, i + 1, i + 2, i + 3)
  mesh(skull, buffer(lips.flat(), faces), v(), glow(ink))
  line(
    skull,
    lips.map((pair) => pair[1]),
    0.033,
    coral,
  )
  for (const p of [lips[0][0], lips[21][0]]) sphere(skull, p, 0.04, glow(snow))
}
export function mechanics({ id, root, a, b }: Study) {
  if (id === 147) {
    for (const x of [-1.52, 1.52]) {
      const rig = group(root, v(x, 0.02))
      rig.scale.setScalar(0.625)
      const origin = v(-1.28)
      const shoulder = group(rig, origin)
      shoulder.rotation.z = x < 0 ? 0 : a * deg
      const elbow = group(shoulder, v(1.28))
      elbow.rotation.z = b * deg
      for (const g of [shoulder, elbow]) {
        hinge(g, v(), 0.205)
        arm(g, v(), v(1.28), 0.16, g === shoulder ? aqua : amber)
      }
      hinge(elbow, v(1.28), 0.144)
      claws(elbow, v(1.28), 0)
      batch(
        rig,
        range(25).map((i) => origin.clone().add(v((i * 2.56) / 24, 0, -0.42))),
        0.027,
        snow,
      )
      // The dotted extension is the child's zero-angle axis in shoulder space.
      batch(
        shoulder,
        range(12).map((i) => v(1.43 + i * 0.1, 0, -0.3)),
        0.039,
        aqua,
      )
    }
    return 'Wrist heading · ' + b + '° alone → ' + (a + b) + '° with shoulder'
  }
  if (id === 148 || id === 150) {
    const angle = a * deg
    for (const x of id === 148 ? [0] : [-1.42, 1.42]) {
      const g = group(root, v(x, 0.05))
      g.rotation.z = -angle / 2
      g.position.y = -sin(angle / 2) * 0.75
      g.scale.setScalar(id === 148 ? 1.77 : 1.04)
      const correction = x > 0 ? b / 100 : 0
      sleeve(g, angle, id === 148 ? b : 7, correction, id === 148, x > 0)
      if (id === 150) {
        const halfWidth = 0.25 * (cos(angle / 2) + (1 - cos(angle / 2)) * correction)
        const gauge = group(g, v(0, 0, 0.3))
        gauge.rotation.z = angle / 2
        cuboid(gauge, v(), 0.032, 2 * halfWidth, 0.02, glow(ink))
        for (const sign of [-1, 1]) cuboid(gauge, v(0, sign * halfWidth, 0.02), 0.17, 0.04, 0.02, glow(snow))
      }
    }
    const mixedRings = 2 * b - 1
    return id === 148
      ? mixedRings +
          (b === 1 ? ' mixed ring' : ' mixed rings') +
          ' · center width ' +
          Math.round(cos(angle / 2) * 100) +
          '% of rest'
      : 'Center width · ' +
          Math.round(cos(angle / 2) * 100) +
          '% → ' +
          Math.round((cos(angle / 2) + ((1 - cos(angle / 2)) * b) / 100) * 100) +
          '% of rest'
  }
  if (id === 149 || id === 151) {
    face(root, -1.44, 0, 0, 0)
    face(root, 1.44, (id === 149 ? a : b) / 100, id === 149 ? b / 100 : 0, id === 151 ? a / 100 : 0)
    return 'Neutral → ' + (id === 149 ? 'combined vertex targets' : 'jaw and lip pose')
  }
  if (id === 154) {
    const base = v(-1.94, 0.14)
    const goal = v(a / 100, b / 100)
    const { elbow, hand } = solve(base, goal, 1.75, 1.66)
    const miss = goal.distanceTo(hand)
    const pivot = group(root, v(0, 0.29))
    pivot.scale.setScalar(0.73)
    batch(
      pivot,
      range(41).map((i) => base.clone().add(polar(-0.86 + 0.0335 * i, 3.41, -0.33))),
      0.03,
      snow,
    )
    hinge(pivot, base, 0.2)
    hinge(pivot, elbow, 0.19)
    hinge(pivot, hand, 0.135)
    arm(pivot, base, elbow, 0.16, aqua)
    arm(pivot, elbow, hand, 0.14, amber)
    tag(pivot, goal.clone().add(v(0, 0, 0.24)), miss > 0.001 ? coral : gold)
    if (miss > 0.001) stick(pivot, hand, goal, 0.02, glow(coral))
    return miss > 0.001
      ? 'Unreachable · ' + Math.round(miss * 100) + ' cm short'
      : 'Target reached · both lengths preserved'
  }
  throw Error('Unsupported rig ' + id)
}
