import { pic, loop, text, line, dot, plot, O, W, S, C } from './ink'

const mm = (offset: number) => Number(offset.toFixed(2)) + ' mm'
const rise = (x: number) => 8 * x * x + 2.2 * Math.sqrt(1 - x * x)
const point = (x: number, w: number): [number, number] => [
  120 + 4.8 * x * (15.6 + 4 * w),
  90 - 4.8 * w * rise(x),
]

export const mouthCorner = pic(
  'Upper lip',
  'Right corner up close',
  'The white dots are points on the lip. The gold ring shows where the right corner ends up in a full smile. Move Smile weight and follow the right corner along the dotted line.',
  (right, p) => {
    if (!right)
      return (
        line(45, 90, 195, 90, S, 1.3) +
        plot(41, (i) => point((i - 20) / 20, 1), O, 1.5) +
        loop(9, (i) => line(...point((i - 4) / 4, 0), ...point((i - 4) / 4, 1), '#667692', 1)) +
        plot(41, (i) => point((i - 20) / 20, p), C, 4) +
        dot(...point(1, 1), 9, O, 2) +
        loop(9, (i) => dot(...point((i - 4) / 4, p), 0.7 * Math.abs(i - 4) + 3, W)) +
        text(120, 126, 'Smile ' + Math.round(p * 100) + '%', C, 14)
      )
    const x = 58 + 44 * p,
      y = 111 - 88 * p
    return (
      loop(9, (i) => line(58, 111 - i * 11, 102, 111 - i * 11, '#364761', 1)) +
      loop(5, (i) => line(58 + 11 * i, 111, 58 + 11 * i, 23, '#364761', 1)) +
      loop(12, (i) => dot(58 + i * 4, 111 - i * 8, 1.5, W)) +
      line(58, 111, x, 111, C, 3) +
      line(x, 111, x, y, C, 3) +
      dot(102, 23, 9, O, 2) +
      dot(58, 111, 4, S) +
      dot(x, y, 5.5, W) +
      text(175, 38, 'Up', C, 12) +
      text(175, 56, mm(8 * p), W, 15) +
      text(175, 85, 'Out', C, 12) +
      text(175, 103, mm(4 * p), W, 15) +
      text(80, 131, '1 square = 1 mm', W, 11)
    )
  },
  'Smile weight',
  (p) => Math.round(p * 100) + '%',
  50,
)
