import { throwPose, throwStage } from '../labs/motion/throwPose'
import { pic, line, dot, rect, loop, text, path, C, O, W, B, S } from './ink'

const frameAt = (p: number) => Math.round(p * 20)
const project = (u: number) => 70 + 36 * u
const vertical = (v: number) => 68 - 36 * v
export const throws = pic(
  'No wind-up',
  'Deep wind-up',
  'The dots mark where the ball has been. Slide back to frame 0, then follow the two hands to frame 8. When do the balls first meet again? The drawing follows the throwing arm alone.',
  (right, p) => {
    const frame = frameAt(p),
      wind = right ? 90 : 0
    const { elbow, hand, ball } = throwPose(frame, wind)
    const target = throwPose(20, 0).ball
    const ex = project(elbow.x),
      ey = vertical(elbow.y)
    return (
      line(15, 107, 225, 107, S, 1) +
      dot(project(target.x), vertical(target.y), 10, '#ff7388', 2) +
      dot(project(target.x), vertical(target.y), 5, '#ff7388', 1) +
      path('M51 104L64 88L82 104', S, 8) +
      line(64, 88, 70, 68, S, 13) +
      dot(72, 55, 8, S) +
      rect(72, 53, 10, 4, B) +
      line(70, 68, ex, ey, C, 6) +
      line(ex, ey, project(hand.x), vertical(hand.y), W, 5) +
      dot(ex, ey, 3.8, C) +
      loop(frame, (i) => {
        const b = throwPose(i, wind).ball
        return dot(project(b.x), vertical(b.y), 1.6, O)
      }) +
      dot(project(ball.x), vertical(ball.y), 6, '#ffcb40') +
      text(120, 130, throwStage(frame, wind), W, 14)
    )
  },
  'Throw frame',
  (p) => String(frameAt(p)),
  40,
)
