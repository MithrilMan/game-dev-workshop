import { Vector3 } from 'three'

// Keep the full 3D studies and the orthographic measurements on the same rig.
export function solve(start: Vector3, goal: Vector3, l: number, k = l, sign = -1) {
  const delta = goal.clone().sub(start)
  const d = Math.max(Math.abs(l - k) + 0.0001, Math.min(delta.length(), l + k))
  const direction = delta.length() > 0.00001 ? delta.normalize() : new Vector3(1)
  const elbow = direction.clone().multiplyScalar(l)
  elbow
    .applyAxisAngle(
      new Vector3(0, 0, 1),
      sign * Math.acos(Math.max(-1, Math.min(1, (l * l + d * d - k * k) / (2 * l * d)))),
    )
    .add(start)
  return { elbow, hand: start.clone().addScaledVector(direction, d) }
}

export function legPose(hip: Vector3, ankle: Vector3, sign: number) {
  return solve(hip, ankle, 0.77, 0.71, sign)
}

export function selectClip(request: number, bias: number) {
  const candidate = [-58, -28, 0, 29, 60].map((turn, i) => ({
    turn,
    cost: ((turn - request) / 65) ** 2 + (((i % 2 === 0 ? -1 : 1) * 100 - bias) / 170) ** 2,
  }))
  const winner = candidate.reduce((best, c) => (best.cost < c.cost ? best : c))
  return { candidate, winner }
}

export const sides = 24
export const midRing = 18
export function sleeveRing(i: number, angle: number, span: number, twist = false, correction = 0) {
  const t = (i - midRing) / midRing
  const w = Math.max(0, Math.min(1, 0.5 + (i - midRing) / (span * 2)))
  const bell = 4 * w * (1 - w)
  const axis = twist ? new Vector3(1, 0, 0) : new Vector3(0, 0, 1)
  const vertices = Array.from({ length: sides }, (_, j) => {
    const theta = (Math.PI * 2 * j) / sides
    const y = Math.cos(theta) * 0.25
    const z = Math.sin(theta) * 0.25
    const p = new Vector3(t, y, z)
    const transformed = p.clone().applyAxisAngle(axis, angle)
    return p
      .lerp(transformed, w)
      .addScaledVector(
        new Vector3(0, y, z).applyAxisAngle(axis, angle * w),
        correction * bell * (1 - Math.cos(angle * 0.5)),
      )
  })
  return { vertices, w, bell }
}
