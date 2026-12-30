// One side of a stride in eight equally spaced poses. The other side starts half a stride later.
// Angles in degrees. The thigh is measured forward from vertical, the knee relative to the thigh.
type Key = [thigh: number, knee: number, arm: number, elbow: number]
const walk: Key[] = [
  [22, 49, -6, 32],
  [27, 26, -12, 28],
  [22, 9, -18, 24],
  [14, 17, -10, 28],
  [0, 6, 3, 33],
  [-10, 9, 10, 39],
  [-13, 21, 17, 45],
  [1, 51, 10, 45],
]
const run: Key[] = [
  [53, 99, -12, 86],
  [64, 67, -28, 68],
  [52, 24, -47, 54],
  [29, 29, -26, 76],
  [13, 25, 11, 89],
  [-6, 19, 32, 93],
  [-20, 39, 43, 86],
  [7, 98, 28, 95],
]

function sample(clip: Key[], phase: number) {
  const pos = (phase % 1) * clip.length
  const i = Math.floor(pos)
  return clip[i].map((angle, j) => angle + (clip[(i + 1) % clip.length][j] - angle) * (pos - i))
}

export function stride(phase: number, weight: number, offset = 0) {
  const a = sample(walk, phase),
    b = sample(run, phase + offset)
  const [thigh, knee, arm, elbow] = a.map((angle, i) => angle + (b[i] - angle) * weight)
  return { thigh, knee, arm, elbow }
}
