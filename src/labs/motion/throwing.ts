import {
  amber,
  aqua,
  coral,
  gold,
  snow,
  ocean,
  ink,
  group,
  sphere,
  cuboid,
  stick,
  ring,
  glow,
  v,
  deg,
  type Holder,
} from './kit'
import { upperLength, reach, throwPose, throwStage } from './throwPose'

function limb(parent: Holder, length: number, color: number) {
  stick(parent, v(), v(length, 0), 0.068, ink)
  stick(parent, v(0.068, 0), v(length - 0.09, 0), 0.094, color, 0.071)
  stick(parent, v(length - 0.16, 0), v(length - 0.105, 0), 0.086, gold)
  sphere(parent, v(), 0.1, ink)
  return group(parent, v(length, 0))
}

export function throwing(root: Holder) {
  const shoulder = group(root, v(-1.78, 0.24))
  const hip = v(-0.12, -0.66, -0.28)
  for (const s of [-1, 1]) {
    const knee = hip.clone().add(v(0.34 * s + 0.1, -0.38, -s * 0.13))
    const foot = hip.clone().add(v(0.55 * s, -0.89, -s * 0.13))
    stick(shoulder, hip, knee, 0.15, ocean, 0.115)
    sphere(shoulder, knee, 0.12, ink)
    stick(shoulder, knee, foot, 0.103, amber, 0.078)
    cuboid(shoulder, foot.clone().add(v(0.05, 0)), 0.36, 0.16, 0.23, ocean)
    cuboid(shoulder, foot.clone().add(v(0.05, -0.08)), 0.37, 0.04, 0.235, coral)
  }
  stick(shoulder, hip, v(0, 0.067, -0.28), 0.19, ocean, 0.25)
  stick(shoulder, v(-0.1, -0.61, -0.28), v(-0.085, -0.52, -0.28), 0.207, amber)
  stick(shoulder, v(0, 0.06, -0.28), v(0.01, 0.16, -0.28), 0.17, coral)
  const head = group(shoulder, v(0.04, 0.345, -0.28))
  sphere(head, v(), 0.235, snow)
  sphere(head, v(0.093, -0.012), 0.188, ink)
  sphere(head, v(0.229, 0, 0.084), 0.055, glow(aqua))
  cuboid(head, v(0.04, 0.086), 0.52, 0.04, 0.41, amber)
  sphere(head, v(-0.07, 0, 0.203), 0.095, ocean)
  sphere(head, v(-0.07, 0, 0.263), 0.05, gold)
  const front = group(shoulder, v(0, -0.04, -0.56))
  const palm = limb(limb(front, 0.41, ocean), 0.36, snow)
  sphere(palm, v(), 0.09, ink)
  const arm = group(shoulder)
  const elbow = limb(arm, upperLength, aqua)
  const glove = limb(elbow, reach - 0.13, snow)
  sphere(glove, v(), 0.105, ink)
  const ball = sphere(shoulder, v(), 0.155, glow(0xffcb40))
  sphere(ball, v(-0.038, 0.052, 0.134), 0.035, glow(0xfff8d7))
  const end = throwPose(20, 0).ball
  const stand = group(shoulder, v(end.x, end.y, -0.25))
  stick(stand, v(), v(0, -1.65 - end.y), 0.04, ocean)
  for (let i = 0; i < 3; i++) ring(stand, v(), 0.21 + i * 0.12, 0.036, i === 1 ? snow : coral)
  cuboid(root, v(0, -1.45, -0.18), 6.5, 0.064, 1.1, ocean)
  cuboid(root, v(0, -1.46, 0.38), 6.5, 0.022, 0.03, glow(aqua))
  return (frame: number, wind: number) => {
    const pose = throwPose(frame, wind)
    arm.rotation.z = pose.upper * deg
    elbow.rotation.z = (pose.lower - pose.upper) * deg
    front.rotation.z = (-44 + Math.max(0, pose.upper - 16) * 0.45) * deg
    ball.position.set(pose.ball.x, pose.ball.y, 0)
    return 'Frame ' + frame + ' · ' + throwStage(frame, wind)
  }
}
