import { group, loop, pic, rect, solid, text } from './ink'

// Each cutout sits at one depth. Mix its colors with the same air light in linear RGB.
const air = [255, 213, 192]
function paint(meters: number, loss: number) {
  const transmission = (1 - loss) ** (meters / 10)
  const linear = (v: number) => (v <= 10.31475 ? v / 3294.6 : ((v / 255 + 0.055) / 1.055) ** 2.4)
  return (...rgb: [number, number, number]) => {
    const channels = rgb.map((v, i) => {
      const light = linear(v) * transmission + linear(air[i]) * (1 - transmission)
      return Math.round(255 * (light <= 0.0031308 ? 12.92 * light : 1.055 * light ** (1 / 2.4) - 0.055))
    })
    return 'rgb(' + channels.join(',') + ')'
  }
}

function outpost(x: number, y: number, meters: number, loss: number) {
  const ink = paint(meters, loss)
  const dark = ink(39, 26, 68),
    shade = ink(89, 55, 94),
    sun = ink(255, 174, 101)
  return group(
    x,
    y,
    solid('M-305 147L-216 61L-195 78L-170 53L-161 54L-136 43L-107 32L-71 22L-43 5L-29 8L-23 0H19L29 5L44 4L58 17L85 25L111 64L146 44L169 50L212 22V165H-305Z', shade) +
      solid('M-221 155L-163 103L-124 89L-114 63L-83 70L-34 25L-20 23L6 2L-5 29L23 14L30 6L54 33L77 44L104 83L137 60L161 71L180 45V155H-221Z', dark) +
      solid('M-24 0L-19 -12H18L23 0Z', sun) +
      rect(-17, -62, 34, 58, shade, 0) +
      rect(-17, -62, 21, 58, sun, 0) +
      solid('M-17 -55V-64H17V-55L-17 -48Z', dark) +
      rect(-21, -69, 42, 10, shade, 0) +
      rect(-21, -69, 26, 10, sun, 0) +
      loop(5, (i) => rect(-21 + 9 * i, -75, 6, 7, i > 2 ? shade : sun, 0)) +
      solid('M-12 -4V-29Q-7 -45 -2 -29V-4Z', dark) +
      rect(9, -41, 4, 12, dark, 1) +
      rect(-19, -8, 39, 4, shade, 0) +
      rect(-4, -95, 2, 23, dark, 0) +
      solid('M-2 -94L24 -91L17 -87L24 -83L-2 -84Z', ink(191, 35, 68)),
    10 / meters,
  )
}

export const valley = pic(
  'Clear air',
  'Through the haze',
  'Both towers use the same stone. The numbers tell you how much of the original light difference between the door and the wall survives the trip.',
  (right, p) => {
    const loss = right ? p : 0
    const far = paint(60, loss)
    const label = (x: number, d: number) =>
      text(x, 131, d + ' m  ·  ' + +(100 * (1 - loss) ** (d / 10)).toFixed(1) + '%', '#fff5e3', 12)
    return (
      rect(0, 0, 240, 140, '#ffd5c0', 0) +
      solid('M0 60L28 50L60 57L96 42L111 47L140 19L159 39L173 60L201 78L240 37V140H0Z', far(79, 67, 109)) +
      solid('M103 51L140 19L154 34L140 28L135 37L133 32Z', far(255, 210, 164)) +
      outpost(184, 75, 30, loss) +
      outpost(56, 106, 10, loss) +
      rect(0, 115, 240, 25, '#241e3a', 0) +
      label(56, 10) +
      label(184, 30)
    )
  },
  'Lost per 10 m',
  (p) => Math.round(p * 100) + '%',
  50,
)
