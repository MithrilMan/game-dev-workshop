import { Vector3 } from 'three'
import { legPose, selectClip } from '../../labs/motion/kinematics'

export const lift = 12

function boot(tick: number, anchor: number, mark: number) {
  // A 10.9 cm ankle offset puts the lower face of the rig's boot on the tread.
  const swing = Math.max(0, (tick - lift) / 6)
  const sole = tick <= lift ? anchor : 0.18 * swing
  const hip = new Vector3(-0.15 + tick * 0.01, 1.32)
  const goal = new Vector3(sole, 0.109 + 0.26 * Math.sin((swing * Math.PI) / 2))
  const { elbow: knee, hand: ankle } = legPose(hip, goal, 1)
  const error = tick <= lift ? Math.round(Math.abs(ankle.x - mark) * 100) : null
  return { hip, knee, ankle, error }
}

export function timeline(still: boolean, brief: boolean, frequent: boolean) {
  let selected = 0
  return Array.from({ length: 19 }, (_, tick) => {
    const requested = tick > 0 && (!brief || tick < 5) ? -58 : 0
    const search = frequent || tick % 6 === 0
    if (search) selected = selectClip(requested, -100).winner.turn
    // The tread travels 2 cm each tick, reversing at tick 6 and again at lift.
    const phase = tick % lift
    const mark = still ? 0 : 0.02 * Math.min(phase, lift - phase)
    return {
      tick,
      requested,
      selected,
      search,
      mark,
      world: boot(tick, 0, mark),
      support: boot(tick, mark, mark),
    }
  })
}
export type Stance = ReturnType<typeof timeline>[number]
