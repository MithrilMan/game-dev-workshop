import { followGap } from '../../illustrations/follow'
import { cuboid, glow, group, sphere, stick, v, type Holder } from '../motion/kit'
import { deck, viaduct } from './viaduct'

const { sin, cos, PI } = Math
function runner(root: Holder) {
  const feet = group(root, v(0, deck, 0.12))
  const hip = group(feet)
  const body = group(hip)
  const coat = 0x9f252e,
    boot = 0x24243a,
    band = 0xffb737,
    leather = 0x67342f
  stick(body, v(), v(0, 0.37), 0.135, coat, 0.153)
  stick(body, v(0, 0.03), v(0, 0.11), 0.152, leather)
  cuboid(body, v(-0.135, 0.24), 0.108, 0.245, 0.21, leather)
  stick(body, v(0, 0.33), v(0, 0.41), 0.167, band)
  const hood = group(body, v(0.046, 0.532))
  sphere(hood, v(), 0.186, coat)
  sphere(hood, v(0.075, -0.02), 0.135, boot)
  sphere(hood, v(0.149, -0.005, 0.096), 0.033, glow(0xffe6a3))
  const scarf = group(body, v(-0.11, 0.38))
  const tails = [0, 1, 2, 3].map((i) =>
    cuboid(
      scarf,
      v(-0.08 - 0.15 * i, 0, -0.08),
      0.167,
      0.097 - i * 0.011,
      0.052,
      glow(i === 3 ? 0xff8623 : band),
    ),
  )
  const limbs = [-1, 1].map((s) => {
    const thigh = group(hip, v(0, 0, 0.068 * s))
    const knee = group(thigh, v(0, -0.325))
    const foot = group(knee, v(0, -0.325))
    stick(thigh, v(), v(0, -0.325), 0.085, boot, 0.062)
    stick(knee, v(), v(0, -0.325), 0.075, s === 1 ? leather : boot, 0.055)
    stick(knee, v(0, -0.08), v(0, -0.12), 0.08, band)
    cuboid(foot, v(0.048, -0.021), 0.222, 0.106, 0.133, boot)
    const arm = group(body, v(0, 0.285, 0.157 * s))
    const elbow = group(arm, v(0, -0.23))
    stick(arm, v(), v(0, -0.23), 0.065, coat)
    stick(elbow, v(), v(0, -0.211), 0.06, leather)
    sphere(elbow, v(0, -0.212), 0.072, band)
    return { s, thigh, knee, foot, arm, elbow }
  })
  return (gap: number, t: number) => {
    feet.position.x = gap
    const run = Math.min(1, Math.max(0, (2 - t) * 10))
    const phase = t * 2
    body.rotation.z = -run * 0.31
    hip.position.y = 0.69 - run * (0.065 + 0.036 * cos(phase * 4 * PI))
    scarf.rotation.z = (1 - run) * 1.17
    tails.forEach((piece, i) => {
      const wave = phase * 2 * PI - i * 0.94
      piece.position.y = run * 0.041 * sin(wave)
      piece.rotation.z = run * 0.24 * cos(wave)
    })
    for (const { s, thigh, knee, foot, arm, elbow } of limbs) {
      // The planted foot travels backwards in local space at the speed of the bridge.
      const u = (phase + (s < 0 ? 0.5 : 0)) % 1
      const lift = Math.max(0, (u - 0.38) / 0.62)
      const x = run * (u < 0.38 ? 0.285 - u * 1.5 : -0.285 * cos(PI * lift)) + (1 - run) * s * 0.13
      const y = hip.position.y - 0.074 - run * 0.21 * sin(PI * lift)
      const half = Math.acos(Math.min(1, Math.hypot(x, y) / 0.65))
      const axis = Math.atan2(x, y)
      thigh.rotation.z = axis + half
      knee.rotation.z = -2 * half
      foot.rotation.z = half - axis
      arm.rotation.z = -0.23 - run * (0.25 + 0.81 * cos(2 * PI * (u + 0.06)))
      elbow.rotation.z = 0.55 + run * 0.98
    }
  }
}

export function followRunner(root: Holder) {
  const pose = runner(root),
    pan = viaduct(root)
  const guide = glow(0x70fff9),
    outline = glow(0x132339)
  const ruler = group(root, v(0, 1.055, 0.15))
  cuboid(ruler, v(), 0.09, 0.09, 0.04, guide).rotation.z = PI / 4
  cuboid(ruler, v(0, 0, -0.05), 0.136, 0.136, 0.04, outline).rotation.z = PI / 4
  const underlay = cuboid(ruler, v(0, 0, -0.05), 1, 0.058, 0.02, outline)
  const gapLine = cuboid(ruler, v(), 1, 0.023, 0.02, guide)
  const marker = cuboid(ruler, v(), 0.053, 0.168, 0.03, glow(0x112036))
  return (smoothing: number, progress: number) => {
    const t = progress * 0.04
    const travel = Math.min(t, 2)
    const gap = followGap(smoothing, t)
    pan(3 * travel - gap)
    pose(gap, t)
    gapLine.scale.x = underlay.scale.x = gap
    gapLine.position.x = underlay.position.x = gap / 2
    marker.position.x = gap
    marker.visible = gap > 0.045
    const report =
      gap === 0 ? 'Centered' : gap < 0.01 ? 'Under 1 cm behind' : Math.round(gap * 100) + ' cm behind'
    return t.toFixed(2) + ' s · ' + (t < 2 ? 'Running' : 'Stopped') + ' · ' + report
  }
}
