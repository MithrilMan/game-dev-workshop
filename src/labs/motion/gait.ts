import {
  aqua,
  violet,
  amber,
  coral,
  gold,
  snow,
  ocean,
  ink,
  group,
  sphere,
  cuboid,
  stick,
  glow,
  v,
  deg,
  type Holder,
} from './kit'
import { stride } from './gaitPose'

const upper = 0.62,
  lower = 0.58
function segment(parent: Holder, length: number, r: number, paint: number) {
  stick(parent, v(), v(0, -length), r * 0.68, ink)
  stick(parent, v(0, -length * 0.12), v(0, -length * 0.77), r, paint, r * 0.79)
  stick(parent, v(0, -length * 0.72), v(0, -length * 0.8), r * 0.84, gold)
  sphere(parent, v(), r * 1.04, ink)
  return group(parent, v(0, -length))
}

function courier(root: Holder, index: number) {
  const mount = group(root, v(index * 2.15, -1.37))
  mount.scale.setScalar(0.88)
  cuboid(mount, v(), 2.22, 0.038, 0.65, ocean)
  cuboid(mount, v(0, 0, 0.33), 2.22, 0.025, 0.02, glow(index === 0 ? aqua : violet))
  const hip = group(mount),
    body = group(hip)
  stick(body, v(), v(0, 0.66), 0.17, ocean, 0.23)
  stick(body, v(0, 0.1), v(0, 0.17), 0.2, amber)
  cuboid(body, v(-0.25, 0.32, 0), 0.19, 0.39, 0.38, 0x793d2b)
  cuboid(body, v(-0.26, 0.47, 0), 0.22, 0.1, 0.41, amber)
  stick(body, v(0, 0.69), v(0, 0.78), 0.19, coral)
  stick(body, v(-0.05, 0.75), v(-0.49, 0.65), 0.065, coral, 0.035)
  const head = group(body, v(0.035, 0.985))
  sphere(head, v(), 0.234, amber)
  sphere(head, v(0.12, -0.025), 0.176, ink)
  sphere(head, v(0.23, -0.022, 0.082), 0.062, glow(aqua))
  cuboid(head, v(0.08, 0.075), 0.53, 0.045, 0.39, gold)
  for (const s of [-1, 1]) {
    sphere(head, v(-0.03, -0.012, 0.21 * s), 0.085, ocean)
    sphere(head, v(-0.03, -0.012, 0.259 * s), 0.05, gold)
  }
  const limbs = [-1, 1].map((s) => {
    const col = s === 1 ? aqua : violet
    const thigh = group(hip, v(0, 0, s * 0.135))
    const knee = segment(thigh, upper, 0.109, col)
    const foot = segment(knee, lower, 0.09, snow)
    cuboid(foot, v(0.057, -0.02), 0.33, 0.138, 0.172, col)
    cuboid(foot, v(0.057, -0.09), 0.35, 0.04, 0.18, ink)
    const arm = group(body, v(0, 0.615, s * 0.27))
    const elbow = segment(arm, 0.413, 0.088, amber)
    const glove = segment(elbow, 0.34, 0.082, ocean)
    sphere(glove, v(), 0.1, gold)
    return { thigh, knee, foot, arm, elbow }
  })
  return (phase: number, weight: number) => {
    body.rotation.z = -(4 + 15 * weight) * deg
    head.rotation.z = -body.rotation.z * 0.78
    let extent = 0
    for (const [i, limb] of limbs.entries()) {
      const pose = stride(phase + (i === 0 ? 0.5 : 0), weight)
      const thigh = pose.thigh * deg,
        shin = thigh - pose.knee * deg
      limb.thigh.rotation.z = thigh
      limb.knee.rotation.z = -pose.knee * deg
      limb.foot.rotation.z = -shin
      limb.arm.rotation.z = pose.arm * deg
      limb.elbow.rotation.z = pose.elbow * deg
      extent = Math.max(extent, upper * Math.cos(thigh) + lower * Math.cos(shin))
    }
    const flight = weight * 0.13 * Math.max(0, -Math.cos(phase * 4 * Math.PI))
    hip.position.y = extent + 0.13 + flight
    return Math.round(stride(phase, weight).thigh)
  }
}

export function gait(root: Holder) {
  const walk = courier(root, -1),
    blend = courier(root, 0),
    run = courier(root, 1)
  return (a: number, b: number) => {
    const phase = b / 100
    return (
      'Thigh angle · Walk ' +
      walk(phase, 0) +
      '° · Blend ' +
      blend(phase, a / 100) +
      '° · Run ' +
      run(phase, 1) +
      '°'
    )
  }
}
