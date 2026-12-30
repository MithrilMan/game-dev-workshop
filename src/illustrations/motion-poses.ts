import { mouthCorner } from './mouthCorner'
import { stride } from '../labs/motion/gaitPose'
import {
  pic,
  loop,
  sin,
  cos,
  pi,
  alpha,
  group,
  path,
  line,
  rect,
  dot,
  oval,
  text,
  arrow,
  plot,
  solid,
  V,
  C,
  O,
  P,
  W,
  B,
  D,
  S,
  hue,
  type Plates,
} from './ink'

const bearing = (x: number, y: number, r: number, c: string) =>
  dot(x, y, r + 1, B) + dot(x, y, r - 1, c, 2.4) + dot(x, y, r * 0.33, W)
const boom = (x: number, length: number, c: string) =>
  group(
    x,
    0,
    path('M0 0H' + length, D, 17) +
      rect(8, -7, length - 16, 14, c, 4) +
      rect(10, -5, length - 22, 2.2, W, 1) +
      rect(length - 21, -7, 4, 14, D, 0),
  )
function shoulder(right: boolean, p: number) {
  const angle = right ? -44 * p : 0
  const claw = group(
    0,
    0,
    boom(0, 72, V) +
      group(
        72,
        0,
        boom(0, 61, C) + path('M62 0l11 -10 12 4M62 0l11 10 12 -4', O, 4) + bearing(61, 0, 7, O),
        1,
        19,
      ) +
      bearing(72, 0, 10, C),
    1,
    angle,
  )
  return (
    path('M17 114H89', S, 3) +
    solid('M21 112L36 79H57L71 112Z', D) +
    rect(25, 106, 43, 6, S) +
    group(
      49,
      89,
      alpha(0.48, path('M0 0H72L130 20', S, 2) + dot(72, 0, 5, S, 1.5) + dot(130, 20, 5, S, 1.5)) +
        loop(11, (i) => dot(72 * cos(-i * 0.0768), 72 * sin(-i * 0.0768), 1.6, C)) +
        claw +
        bearing(0, 0, 13, V),
      0.89,
    )
  )
}
function sleeve(right: boolean, p: number) {
  const angle = right ? -p * 1.17 : 0
  const point = (i: number, side: number) => {
    const t = Math.max(0, Math.min(1, (i - 8) / 8))
    const a = angle * t
    return [
      118 + (i - 12) * 7.25 * cos(a) - side * 16 * sin(a),
      95 + (i - 12) * 7.25 * sin(a) + side * 16 * cos(a),
    ]
  }
  const col = (i: number) => hue(267 - 83 * Math.max(0, Math.min(1, (i - 8) / 8)))
  return (
    loop(24, (i) =>
      alpha(
        0.32,
        solid(
          'M' +
            [point(i, -1), point(i + 1, -1), point(i + 1, 1), point(i, 1)].map((p) => p.join(' ')).join('L') +
            'Z',
          col(i),
        ),
      ),
    ) +
    loop(25, (i) =>
      alpha(0.44, path('M' + point(i, -1).join(' ') + 'L' + point(i, 1).join(' '), col(i), 1.2)),
    ) +
    line(31, 95, 118, 95, W, 3) +
    group(118, 95, line(0, 0, 87, 0, W, 3) + dot(87, 0, 4, O), 1, (angle * 180) / pi) +
    bearing(118, 95, 8, O) +
    [-1, 1]
      .map(
        (side) =>
          plot(25, (i) => point(i, side), S, 1.4) +
          loop(25, (i) => {
            const [x, y] = point(i, side)
            return dot(x, y, 2.55, col(i))
          }),
      )
      .join('')
  )
}
function elbow(weight: number) {
  // A separate artist's correction for one fold. Both arm bones stay put.
  const y = 76 + 24 * weight
  const hem = (h: number) =>
    'M15 90H70C98 90 107 ' + h + ' 132 ' + h + 'C149 ' + h + ' 156 84 166 75L207 39'
  return (
    solid(hem(y) + 'L176 10L119 46H15Z', '#a74430') +
    solid('M60 46L124 48L179 12L184 21L133 64Z', '#e77844') +
    path(hem(100), '#56e7ce', 2) +
    path(hem(y), W, 2) +
    path('M17 66H121L188 23', B, 5) +
    bearing(121, 66, 8, O) +
    bearing(188, 23, 7, O) +
    rect(17, 44, 32, 49, '#5e3032', 1) +
    line(22, 44, 22, 93, O, 3) +
    line(44, 44, 44, 93, O, 3) +
    loop(4, (i) => dot(33, 51 + i * 11, 2, O)) +
    dot(132, y, 4.6, B) +
    dot(132, y, 2.7, W) +
    text(70, 23, 'Elbow', O, 12) +
    line(93, 26, 116, 54, O, 1.3) +
    text(120, 126, 'Seam moves ' + Number((6 * weight).toFixed(2)) + ' mm', W, 12)
  )
}
function face(smile: number, blink: number, rigged: boolean) {
  const y = (t: number) => 94 + smile * (12 - 22 * t * t)
  const shell =
    solid('M65 70Q60 17 120 12Q180 17 175 70L171 90Q150 127 120 127Q90 127 69 90Z', V) +
    solid('M66 61Q71 24 120 22Q169 24 174 61Q145 43 120 50Q95 43 66 61Z', '#cdbbff') +
    rect(61, 42, 118, 41, B, 18) +
    rect(56, 53, 8, 21, S, 3) +
    rect(176, 53, 8, 21, S, 3)
  const eyes = loop(2, (i) => {
    const x = 95 + i * 50
    const ry = 10 - 9 * blink
    return (
      oval(x, 63, 8, ry, C) +
      oval(x - 2, 63 - ry * 0.25, 2.4, ry * 0.29, W) +
      (rigged ? dot(x, 59 - ry, 4.5, O, 2) + line(x - 9, 59 - ry, x + 9, 59 - ry, O, 1.8) : '')
    )
  })
  const mouth = plot(27, (i) => [94 + 2 * i, y((i - 13) / 13)], B, 6)
  const controls = rigged
    ? dot(120, y(0), 4.4, O, 2) + dot(94, y(-1), 3, O) + dot(146, y(1), 3, O)
    : loop(7, (i) => dot(94 + (i * 52) / 6, y((i - 3) / 3), 2.7, W)) +
      (smile > 0
        ? alpha(
            0.47,
            loop(7, (i) => dot(94 + (i * 52) / 6, 94, 1.6, B)),
          )
        : '')
  return shell + eyes + mouth + controls
}
function inverse(solve: boolean, p: number) {
  const aim = 89 + p * 90
  const x = 65
  const half = (aim - x) / 2,
    h = Math.sqrt(Math.max(0, 57 ** 2 - half ** 2))
  const ex = solve ? x + half : 93.5,
    ey = solve ? 70 + h : 70 + 28.5 * Math.sqrt(3)
  const wx = solve ? aim : 93.5 + Math.sqrt(57 ** 2 - 15 ** 2),
    wy = solve ? 70 : ey - 15
  return (
    dot(x, 70, 57, S, 1.4) +
    dot(aim, 70, 57, '#b48144', 1.4) +
    alpha(0.6, line(x, 70, aim, 70, S, 1.3)) +
    (solve ? dot(ex, 70 - h, 4, S, 1.4) : '') +
    path('M65 70L' + ex + ' ' + ey + ' ' + wx + ' ' + wy, D, 12) +
    line(65, 70, ex, ey, V, 6) +
    line(ex, ey, wx, wy, V, 6) +
    bearing(x, 70, 8, W) +
    bearing(ex, ey, 7, C) +
    dot(wx, wy, 5, C) +
    dot(aim, 70, 10, O, 2.6) +
    line(aim - 4, 70, aim + 4, 70, O, 1.4) +
    line(aim, 66, aim, 74, O, 1.4)
  )
}
function pelvis(shift: number) {
  const x = 87 + 18 * shift,
    shoulder = 92 + 37 * shift
  const leg = (foot: number, sign: number) => {
    const dx = foot - x,
      dy = 44
    const h = Math.sqrt(33 * 33 - (dx * dx + dy * dy) / 4) / Math.hypot(dx, dy)
    const kx = x + dx / 2 + sign * h * dy,
      ky = 69 + dy / 2 - sign * h * dx
    return (
      path('M' + x + ' 69L' + kx + ' ' + ky + ' ' + foot + ' 113', V, 8) +
      bearing(kx, ky, 5, W) +
      rect(foot - 8, 111, 20, 7, C, 3)
    )
  }
  const hand = shoulder + 63
  return (
    line(20, 119, 221, 119, S, 2) +
    leg(62, -1) +
    leg(126, 1) +
    line(x, 69, shoulder, 41, D, 21) +
    line(x, 69, shoulder, 41, V, 13) +
    bearing(x, 69, 7, C) +
    dot(shoulder + 3, 22, 11, V) +
    rect(shoulder, 18, 14, 5, B) +
    line(shoulder, 41, hand, 33, V, 8) +
    bearing(shoulder, 41, 6, W) +
    line(hand, 33, 192, 33, P, 2) +
    dot(192, 33, 10, O, 2.6) +
    dot(hand, 33, 4, C)
  )
}
function facing(angle: number) {
  const angleRad = (angle * pi) / 180
  return (
    group(
      120,
      70,
      alpha(
        0.27,
        solid('M0 0L0 -47A47 47 0 0 1 ' + 47 * sin(angleRad) + ' ' + -47 * cos(angleRad) + 'Z', C),
      ) +
        dot(0, 0, 50, D, 1.5) +
        loop(12, (i) => group(0, 0, line(0, -50, 0, -53, S, 1.6), 1, 30 * i)) +
        rect(-26, -6, 52, 16, V, 7) +
        dot(0, 0, 11, W) +
        group(
          0,
          0,
          loop(2, (i) =>
            group(i ? 12 : -12, i ? 22 : -22, rect(-4, -8, 8, 12, C, 3) + rect(-4, 6, 8, 4, C, 1)),
          ) + arrow(3.5, 29, 3.5, -56, C, 3),
          1,
          angle,
        ) +
        arrow(-3.5, -9, -3.5, -61, O, 2.4),
    ) +
    text(30, 26, 'Aim', O, 12) +
    text(200, 121, 'Travel', C, 12)
  )
}
// Same lower-body rotations as the animated couriers, with the hips fixed to compare angles.
function gaitSketch(x: number, weight: number, offset: number, title: string) {
  const leg = (near: boolean) => {
    const { thigh, knee } = stride(near ? 0.25 : 0.75, weight, offset)
    const a = (thigh * pi) / 180,
      b = ((thigh - knee) * pi) / 180
    const u = 27 * sin(a),
      v = 27 * cos(a)
    const dx = u + 25 * sin(b),
      dy = v + 25 * cos(b)
    const color = near ? C : V
    return (
      line(0, 0, u, v, color, 10) +
      line(u, v, dx, dy, color, 7) +
      line(dx - 3, dy, dx + 8, dy, color, 6) +
      dot(u, v, 3, B) +
      dot(u, v, 1.3, W)
    )
  }
  const angle = Math.round(stride(0.25, weight, offset).thigh)
  return group(
    x,
    42,
    text(0, -24, title, W, 13) +
      line(0, -9, 0, 60, S, 1.4) +
      leg(false) +
      leg(true) +
      dot(0, 0, 7, W) +
      dot(0, 0, 4, B) +
      text(0, 83, angle + '°', C, 15),
  )
}
function runner(x: number, t: number, c: string) {
  const width = 12 + t * 19
  const spine = 6 + 10 * t
  const y = 108
  return group(
    x,
    y,
    path('M0 -34L' + -width * 0.43 + ' -18L' + -width + ' 0M0 -34L' + width + ' -16V0', c, 7) +
      line(-width, 0, -width + 8, 0, W, 4) +
      line(width, 0, width + 8, 0, W, 4) +
      path('M0 -34L' + spine + ' -58', c, 13) +
      dot(spine + 4, -74, 10, c) +
      rect(spine + 5, -78, 10, 4, B) +
      path(
        'M' +
          spine +
          ' -55L' +
          (spine - 18) +
          ' -44L' +
          (spine - 29) +
          ' -53M' +
          spine +
          ' -55L' +
          (spine + 13) +
          ' -44L' +
          (spine + 23) +
          ' -56',
        c,
        6,
      ) +
      bearing(0, -34, 5, W) +
      line(-width, 12, width, 12, c, 1.8) +
      line(-width, 8, -width, 16, c, 1.8) +
      line(width, 8, width, 16, c, 1.8),
  )
}
function scarf(stopped: boolean, t: number) {
  const end = stopped ? Math.min(1, t) : 0
  const x = 38 + 161 * end,
    y = 49 + 58 * sin(pi * end)
  const curve = 'M124 55 Q' + (71 + 80 * end) + ' ' + (46 + 36 * sin(pi * end)) + ' ' + x + ' ' + y
  return (
    line(23, 112, 218, 112, D, 3) +
    runner(117, 0.28, V) +
    (stopped
      ? alpha(
          0.46,
          plot(25, (i) => [38 + (161 * i) / 24, 49 + 58 * sin((pi * i) / 24)], P, 1.5),
        )
      : arrow(158, 45, 210, 45, W, 2)) +
    path(curve, B, 15) +
    path(curve, P, 11) +
    path(curve, '#ffb9cf', 2) +
    dot(x, y, 4.5, O) +
    bearing(124, 55, 6, W)
  )
}
export const poses: Plates = {
  147: pic(
    'Chain at rest',
    'Shoulder rotation',
    'Turn the violet link. Its cyan child rotates by the same amount, keeping the angle at the elbow fixed. Dots trace the elbow arc.',
    shoulder,
    'Shoulder angle',
    (p) => Math.round(p * 44) + '°',
  ),
  148: pic(
    'Bone influence',
    'Bent sleeve',
    'Violet vertices follow the upper arm. Cyan vertices follow the forearm. Bend the elbow and watch how the ribs turn gradually where the two bones share influence.',
    sleeve,
    'Elbow bend',
    (p) => Math.round(p * 67) + '°',
  ),
  149: mouthCorner,
  150: pic(
    'After bending',
    'After correction',
    'The white dot is a stitch on the seam. The artist wants to move it 6 mm down to the turquoise line. Try half the correction and watch the gold joints.',
    (right, p) => elbow(right ? p : 0),
    'Shape weight',
    (p) => Math.round(p * 100) + '%',
    50,
  ),
  151: pic(
    'Rest controls',
    'Blink with a smile',
    'The two gold lid handles descend as the eyes close. The three mouth controls hold a separate smile throughout the blink.',
    (b, p) => face(b ? 0.76 : 0, b ? p : 0, true),
    'Blink',
  ),
  154: pic(
    'Wrist off target',
    'Solved reach',
    'Each circle shows the reach of one bone. Either crossing can be an elbow. This solver uses the lower one. Move the gold wrist target outward until the circles touch and the arm straightens.',
    inverse,
    'Target position',
  ),
  155: pic(
    'Arm alone',
    'Hips join the reach',
    'The arm alone falls short of the gold target. Shift the hips and watch both knees adjust to keep the feet planted as the pink gap closes. This sketch illustrates a coordinated reach.',
    (b, p) => pelvis(b ? p : 0),
    'Body shift',
  ),
  157: pic(
    'Aligned stride',
    'Warped stride',
    'Turn the cyan travel arrow. The feet follow the new stride direction, but the shoulders and gold aim stay fixed. This is how a character can sidestep while aiming forward.',
    (b, p) => facing(b ? 85 * p : 0),
    'Travel angle',
    (p) => Math.round(85 * p) + '°',
  ),
  158: pic(
    'Change the timing of the run',
    'Equal weight',
    'Follow the turquoise thigh. Both clips start with this leg forward. Advance only the run by half a stride. What happens when the two poses disagree about which foot goes first?',
    (right, p) =>
      right
        ? gaitSketch(120, 0.5, p / 2, 'Blend')
        : gaitSketch(56, 0, 0, 'Walk') + gaitSketch(178, 1, p / 2, 'Run'),
    'Run offset',
    (p) => (p * 50).toFixed(1) + '% of stride',
    0,
  ),
  159: pic(
    'Moving right',
    'Just after braking',
    'When the runner stops, the scarf keeps moving. Scrub the follow-through and watch the gold tip swing past the fixed white clasp. The arc sketches the timing of the motion.',
    (b, p) => scarf(b, p),
    'Follow-through',
  ),
}
