import type { Study } from '../../worlds/primitives'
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
  sphere,
  stick,
  ring,
  cuboid,
  line,
  batch,
  tag,
  glow,
  polar,
  range,
  min,
  max,
  cos,
  sin,
  PI,
  tau,
  abs,
  deg,
  mix,
  arrow,
} from './kit'
import type { Holder } from './kit'
import { arm, hinge, solve } from './mechanics'
import type { Vector3 } from 'three'

function head(root: Holder, p: Vector3, r: number) {
  const visor = group(root, p)
  sphere(visor, v(), r, ocean).scale.y = 1.1
  cuboid(visor, v(0.16 * r, 0.01 * r, 0.72 * r), r * 1.52, r * 0.52, r * 0.6, ink)
  cuboid(visor, v(0.18 * r, 0.01 * r, 1.055 * r), r * 1.32, r * 0.21, 0.014, glow(aqua))
  stick(visor, v(-0.56 * r, 0.66 * r), v(-0.76 * r, 1.47 * r), 0.015, amber)
  sphere(visor, v(-0.76 * r, 1.47 * r), 0.032, glow(gold))
}
function puppet(root: Holder, hip: Vector3) {
  const shoulder = hip.clone().add(v(0, 0.71))
  stick(root, hip, shoulder, 0.19, ocean, 0.22)
  arm(root, hip, shoulder, 0.275, ocean)
  cuboid(root, hip.clone().add(v(0, 0.5, 0.18)), 0.47, 0.24, 0.21, amber)
  hinge(root, hip, 0.17)
  head(root, shoulder.clone().add(v(0, 0.27)), 0.22)
  return shoulder
}
function leg(root: Holder, hip: Vector3, ankle: Vector3, angle: number, sign: number) {
  const { elbow: knee } = solve(hip, ankle, 0.77, 0.71, sign)
  arm(root, hip, knee, 0.104, sign > 0 ? aqua : violet)
  arm(root, knee, ankle, 0.078, snow)
  hinge(root, knee, 0.1)
  const sole = group(root, ankle.clone())
  sole.rotation.z = angle
  cuboid(sole, v(0.07, -0.04), 0.41, 0.138, 0.26, amber)
}
function take(i: number) {
  const shoulder = v(-0.69, 0.04)
  const elbow = shoulder.clone().add(polar(-1 + 0.075 * i, 0.9))
  const wrist = elbow.clone().add(polar(0.12 + 0.14 * i - 0.005 * i * i, 0.88))
  return [shoulder, elbow, wrist]
}
function capture({ root, a, b }: Study) {
  const frames = range(21).map(take)
  const [shoulder, elbow, wrist] = frames[a]
  for (const sign of [-1, 1]) {
    const rig = group(root, v(1.48 * sign, -0.126))
    rig.scale.setScalar(0.8)
    const scale = sign < 0 ? 1 : b / 100
    const p = shoulder.clone().lerp(elbow, scale),
      q = shoulder.clone().lerp(wrist, scale)
    head(rig, shoulder.clone().add(v(-0.14, 0.47, -0.25)), 0.24)
    cuboid(rig, shoulder.clone().add(v(-0.07, -0.43, -0.29)), 0.49, 1, 0.42, ocean)
    batch(
      rig,
      frames.map((f) => f[2]),
      0.028,
      gold,
    )
    arm(rig, shoulder, p, 0.11, sign < 0 ? amber : aqua)
    arm(rig, p, q, 0.085, sign < 0 ? amber : aqua)
    for (const node of [shoulder, p, q]) sphere(rig, node, 0.114, glow(sign < 0 ? gold : aqua))
    if (sign > 0) {
      tag(rig, wrist.clone().add(v(0, 0, 0.2)), gold)
      stick(rig, wrist, q, 0.024, glow(coral))
    }
  }
  return (
    'Marker fit → retarget · ' +
    Math.round(wrist.distanceTo(shoulder) * abs(b / 100 - 1) * 100) +
    ' cm hand error'
  )
}
function matching({ a, b, root }: Study) {
  const candidate = [-58, -28, 0, 29, 60].map((turn, i) => ({
    turn,
    cost: ((turn - a) / 65) ** 2 + (((i % 2 === 0 ? -1 : 1) * 100 - b) / 170) ** 2,
  }))
  const winner = candidate.reduce((best, c) => (best.cost < c.cost ? best : c))
  function path(angle: number) {
    return range(17).map((i) => {
      const u = i / 16
      return v(2.74 * sin(angle * deg) * u * u, -1.21 + u * 2.35, 0.2)
    })
  }
  for (const [i, c] of candidate.entries()) {
    const chosen = c === winner
    const color = chosen ? aqua : ocean
    const nodes = path(c.turn)
    line(root, nodes, chosen ? 0.043 : 0.028, glow(color))
    const p = nodes.at(-1)!
    ring(root, p, 0.135, 0.021, glow(chosen ? aqua : skyTint))
    const steps = i % 2 === 0 ? -1 : 1
    for (const d of [-1, 1])
      cuboid(
        root,
        p.clone().add(v(d * 0.063, d * steps * 0.055, 0.08)),
        0.067,
        0.14,
        0.02,
        glow(d === steps ? gold : skyTint),
      )
  }
  const desired = path(a)
  batch(
    root,
    desired.map((p) => p.clone().add(v(0, 0, 0.07))),
    0.032,
    snow,
  )
  tag(root, desired.at(-1)!.add(v(0, 0, 0.15)), snow)
  sphere(root, v(0, -1.23, 0.33), 0.16, amber)
  const foot = candidate.indexOf(winner) % 2 === 0 ? 'left' : 'right'
  return 'Selected clip · ' + winner.turn + '° · ' + foot + ' foot leads · cost ' + winner.cost.toFixed(2)
}
const skyTint = 0x789fd3
function plant({ root, id, a, b }: Study) {
  const both = id === 155
  const rig = group(root, v(-0.52, 0.04))
  rig.scale.setScalar(0.938)
  const feet = [v(-0.59, -1.08), v(0.67, -1.08 + (both ? 0 : a * 0.01))]
  const goal = v(a * 0.01, 0.94)
  let offset = 0
  if (both) {
    let cost = Infinity
    for (let i = 0; i <= b; i++) {
      const shift = i * 0.0059,
        hips = v(shift, -0.04)
      if (feet.some((f) => f.distanceTo(hips) > 1.48)) continue
      const gap = max(0, hips.clone().add(v(0, 0.71)).distanceTo(goal) - 1.41)
      const score = gap ** 2 + 0.03 * shift * shift
      if (score < cost) {
        offset = shift
        cost = score
      }
    }
  }
  const hip = v(offset, -0.04)
  const shoulder = puppet(rig, hip)
  for (const [i, f] of feet.entries()) {
    const tilt = !both && i === 1 ? b * deg : 0
    leg(rig, hip, f, tilt, i === 0 ? -1 : 1)
    const ground = group(rig, f)
    ground.rotation.z = tilt
    cuboid(ground, v(0, -0.224), 1.25, 0.223, 0.62, ocean)
    cuboid(ground, v(0, -0.123, 0.24), 1.25, 0.018, 0.16, glow(i === 0 ? violet : aqua))
  }
  const left = shoulder.clone().add(v(-0.64, -0.26))
  arm(rig, shoulder, left, 0.084, amber)
  if (both) {
    const { elbow, hand } = solve(shoulder, goal, 0.74, 0.67)
    arm(rig, shoulder, elbow, 0.1, aqua)
    arm(rig, elbow, hand, 0.085, snow)
    hinge(rig, elbow, 0.09)
    sphere(rig, hand, 0.113, amber)
    tag(rig, goal.clone().add(v(0, 0, 0.25)), gold)
    if (hand.distanceTo(goal) > 0.015) stick(rig, hand, goal, 0.024, glow(coral))
    return (
      'Pelvis shifts ' +
      Math.round(offset * 100) +
      ' cm · hand gap ' +
      Math.round(hand.distanceTo(goal) * 100) +
      ' cm'
    )
  }
  const right = shoulder.clone().add(v(0.64, -0.16))
  arm(rig, shoulder, right, 0.092, aqua)
  batch(
    rig,
    range(14).map((i) => v(0.13 + 0.09 * i, -1.08, 0.46)),
    0.016,
    glowNumber,
  )
  arrow(rig, v(1.68, -1.08), v(1.68, feet[1].y), gold)
  arrow(
    rig,
    feet[1].clone().add(v(0.19, 0.01, 0.32)),
    feet[1]
      .clone()
      .add(v(0.19, 0.01, 0.32))
      .add(polar(PI / 2 + b * deg, 0.48)),
    aqua,
  )
  return 'Right contact · ' + a + ' cm higher · normal tilted ' + b + '°'
}
const glowNumber = 0x91c3dd
function warp({ root, a, b }: Study) {
  const base = v(0, -0.38)
  const hip = group(root, base)
  hip.rotation.z = -a * deg
  const spine = group(hip, v(0, 0, 0.45))
  spine.rotation.z = a * b * 0.01 * deg
  for (const s of [-1, 1]) {
    arm(hip, v(s * 0.24, 0), v(s * 0.35, s * 0.57), 0.142, amber)
    for (let i = 0; i < 2; i++) {
      const step = v(s * 0.34, s * 0.46 + i * 0.92, -0.095)
      cuboid(hip, step, 0.26, 0.43, 0.105, glow(amber, i === 0 ? 1 : 0.4))
    }
    arm(spine, v(s * 0.46, 0), v(0.03, 0.46), 0.13, aqua)
  }
  batch(
    root,
    range(18).map((i) => v(0, -0.9 + i * 0.13, -0.25)),
    0.016,
    snow,
  )
  arrow(hip, v(0, 0.3, 0.04), v(0, 1.85, 0.04), amber, 0.031)
  cuboid(spine, v(), 1.14, 0.4, 0.32, ocean)
  sphere(spine, v(0, 0, 0.28), 0.3, snow)
  cuboid(spine, v(0, 0.21, 0.53), 0.38, 0.09, 0.16, aqua)
  arrow(spine, v(0, 0.36, 0.33), v(0, 1.49, 0.33), aqua, 0.036)
  return 'Aim drifts ' + Math.round(abs(a) * (1 - b * 0.01)) + '° from the straight guide'
}
function gait({ root, a, b }: Study) {
  const cycle = tau * b * 0.01
  for (const i of [-1, 0, 1]) {
    const g = group(root, v(i * 1.99, 0.04))
    const w = i === 0 ? a * 0.01 : i > 0 ? 1 : 0
    g.scale.setScalar(0.87)
    const hip = v(0, -0.035 + 0.08 * cos(cycle * 2))
    const top = puppet(g, hip)
    for (const s of [-1, 1]) {
      const swing = sin(cycle) * s
      const lift = max(0, -s * cos(cycle))
      const thigh = mix(0.34, 0.81, w) * swing
      const shin = thigh - 0.16 - lift * mix(0.35, 1.23, w)
      const knee = hip.clone().add(polar(thigh - PI / 2, 0.67))
      knee.z = s * 0.16
      const foot = knee.clone().add(polar(shin - PI / 2, 0.58))
      const elbow = top.clone().add(polar(-thigh - PI / 2, 0.46))
      elbow.z = s * 0.27
      const hand = elbow.clone().add(polar(-thigh - 1.17 + w * 0.91, 0.42))
      const color = s === 1 ? aqua : violet
      arm(g, hip, knee, 0.108, color)
      arm(g, knee, foot, 0.085, snow)
      arm(g, top, elbow, 0.09, color)
      arm(g, elbow, hand, 0.074, amber)
      cuboid(g, foot, 0.28, 0.12, 0.17, color)
    }
    cuboid(g, v(0, -1.48), 1.68, 0.035, 0.15, glow(i === 0 ? aqua : ocean))
  }
  return 'Walk → blend (' + a + '% run) → run · phase ' + b + '%'
}
function swing({ root, a, b }: Study) {
  const x = (t: number) => -2.23 + 2.65 * (1 - cos(min(1, t / 0.45) * PI)) * 0.5
  const positions = [x(0)]
  let px = x(0),
    speed = 0
  for (let i = 1; i <= a; i++) {
    speed += 0.001 * (125 * (x(i * 0.001) - px) - (0.35 + b * 0.22) * speed)
    px += speed * 0.001
    if (i % 14 === 0) positions.push(px)
  }
  const clip = x(a * 0.001)
  cuboid(root, v(0, 1.11), 5.87, 0.08, 0.19, ocean)
  cuboid(root, v(clip, 1.05), 0.59, 0.23, 0.49, amber)
  ring(root, v(clip, 0.86), 0.14, 0.037, snow)
  batch(
    root,
    range(26).map((i) => v(clip, 0.72 - i * 0.061, -0.28)),
    0.021,
    snow,
  )
  const p = v(px, -0.53)
  stick(root, v(clip, 0.86), p, 0.031, glow(aqua))
  batch(
    root,
    positions.map((xx, i) => v(xx, -1.32 + i * 0.006, -0.34)),
    0.022,
    skyTint,
  )
  cuboid(root, p, 0.61, 0.55, 0.44, amber).rotation.z = (px - clip) * 0.23
  hinge(root, p.clone().add(v(0, 0, 0.24)), 0.12)
  return (
    (a < 450 ? 'Moving carrier' : 'Carrier stopped') +
    ' · load offset ' +
    Math.round((px - clip) * 100) +
    ' cm'
  )
}
export function pose(study: Study) {
  switch (study.id) {
    case 152:
      return capture(study)
    case 153:
      return matching(study)
    case 155:
    case 156:
      return plant(study)
    case 157:
      return warp(study)
    case 158:
      return gait(study)
    case 159:
      return swing(study)
    default:
      throw Error('Unsupported pose')
  }
}
