import { pic, text, line, dot, solid, group, loop, plot, sin, cos, pi, rect, W, C, O, S } from './ink'

const angle = (p: number) => Math.round(120 * p - 60)
const nearest = (a: number) => (Math.abs(a) <= 30 ? 0 : Math.sign(a) * 60)
const rad = pi / 180
function preview(a: number) {
  const red = 36 * sin(a * rad),
    gold = 10 * cos(a * rad) - 29 * sin(a * rad)
  return (
    rect(-5, -28, 10, 26, '#af7349', 1) +
    loop(4, (i) => {
      const w = 32 - 5 * i,
        y = -17 - i * 14
      return solid(
        'M' + -w + ' ' + y + 'h' + w * 2 + 'L0 ' + (y - 33) + 'Z',
        ['#126654', '#187e67', '#25a788', '#67c592'][i],
      )
    }) +
    (a === 0 ? '' : group(red, -48, solid('M0 -9L7 0L0 9L-7 0Z', '#ff5264'))) +
    dot(gold, -25, 6.5, O) +
    dot(gold - 1.6, -27, 1.8, W)
  )
}
export const billboardViews = pic(
  'One photograph',
  'Three photographs',
  'Move the camera along the arc. Each white dot marks a saved view. The gold ring picks out the photo on display. At what angle does the red diamond first appear?',
  (several, p) => {
    const a = angle(p),
      selected = several ? nearest(a) : 0
    return (
      text(58, 18, 'From above', W, 12) +
      text(177, 18, 'On the card', W, 12) +
      group(
        58,
        47,
        plot(41, (i) => [50 * sin((i * 3 - 60) * rad), 50 * cos((i * 3 - 60) * rad)], S, 1.6) +
          group(
            0,
            0,
            line(0, 10, 0, 66, C, 1.5) + solid('M0 56L-6 63H6Z', C) + rect(-7, 62, 14, 9, C, 2),
            1,
            -a,
          ) +
          dot(0, 0, 15, '#166756') +
          dot(0, 0, 10, '#279878') +
          dot(0, 0, 5, '#72c474') +
          (several ? [-60, 0, 60] : [0])
            .map((v) => group(0, 0, dot(0, 50, 4, W) + (v === selected ? dot(0, 50, 7.5, O, 2) : ''), 1, -v))
            .join(''),
      ) +
      line(118, 30, 118, 113, '#425475', 1) +
      group(177, 115, preview(selected)) +
      text(58, 133, 'View ' + a + '°', C, 12) +
      text(177, 133, 'Photo ' + selected + '°', O, 12)
    )
  },
  'Camera angle',
  (p) => angle(p) + '°',
  85,
)
