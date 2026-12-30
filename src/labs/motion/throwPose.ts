// Coordinates relative to the throwing shoulder, positive y up.
// Release is a shared key, so changing the preparation cannot move the target.
const rad = Math.PI / 180
export const upperLength = 0.48,
  reach = 0.55
// Upper arm and forearm angles for a short toss and a deep wind-up.
// The elbow leads the wrist. The ball levels out just before release.
const swing = [
  [15, 85, 85, 173],
  [13, 83, 50, 149],
  [10, 80, 19, 118],
  [7, 74, 7, 82],
]
const releaseAngles = [14, 53] as const
function angles(frame: number, wind: number) {
  if (frame <= 8) {
    const t = 0.5 - 0.5 * Math.cos((Math.PI * frame) / 8)
    return [16 + wind * t, 85 + wind * t]
  }
  if (frame < 13) {
    const [arm, forearm, deepArm, deepForearm] = swing[frame - 9]
    const t = wind / 90
    return [arm + (deepArm - arm) * t, forearm + (deepForearm - forearm) * t]
  }
  const t = 1 - (1 - (frame - 13) / 7) ** 3
  return [releaseAngles[0] - 70 * t, releaseAngles[1] - 83 * t]
}
const offset = (angle: number, length: number) => ({
  x: length * Math.cos(angle * rad),
  y: length * Math.sin(angle * rad),
})
function handAt(upper: number, lower: number) {
  const elbow = offset(upper, upperLength),
    forearm = offset(lower, reach)
  return { x: elbow.x + forearm.x, y: elbow.y + forearm.y }
}
const release = handAt(...releaseAngles)
export function throwPose(frame: number, wind: number) {
  const [upper, lower] = angles(frame, wind)
  const elbow = offset(upper, upperLength)
  const hand = handAt(upper, lower)
  const t = (frame - 13) / 7
  const ball = frame <= 13 ? hand : { x: release.x + 3.45 * t, y: release.y - 0.27 * t - 0.68 * t * t }
  return { upper, lower, elbow, hand, ball }
}
export function throwStage(frame: number, wind: number) {
  if (frame === 0) return 'Ready'
  if (frame <= 8) return wind ? 'Pulling back' : 'Holding still'
  if (frame < 13) return 'Swinging forward'
  if (frame === 13) return 'Release'
  return frame === 20 ? 'At the target' : 'In flight'
}
