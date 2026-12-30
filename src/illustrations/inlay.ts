import { dot, grid, pic, rect, text, W } from './ink'

const samples = (p: number) => 1 + Math.round(7 * p)
const paint = [255, 201, 87],
  stone = [34, 54, 76]

export const inlay = pic(
  'One square',
  'A row of small squares',
  'Look straight down at the texture. Each cell is one texel. The white outline marks the area we average for one screen pixel. Stretch the patch along the gold stripe and compare the resulting colors.',
  (right, p) => {
    const n = samples(p)
    const span = 12 * n,
      height = right ? 12 : span
    const gold = right ? 1 : 1 / n
    const color = 'rgb(' + stone.map((v, i) => Math.round(v + (paint[i] - v) * gold)).join(' ') + ')'
    return (
      grid(18, 18, (x, y) =>
        rect(6 + x * 6, 16 + y * 6, 5.6, 5.6, y === 8 || y === 9 ? '#ffc957' : '#22364c', 0),
      ) +
      '<g fill="none" stroke="#fff" stroke-width="1.5">' +
      '<rect x="' +
      (60 - span / 2) +
      '" y="' +
      (70 - height / 2) +
      '" width="' +
      span +
      '" height="' +
      height +
      '"/>' +
      '</g>' +
      Array.from({ length: right ? n : 1 }, (_, i) =>
        dot(60 + (right ? (i - (n - 1) / 2) * 12 : 0), 70, 2.4, '#211731'),
      ).join('') +
      text(174, 35, 2 * n + ' × ' + height / 6 + ' texels', W, 13) +
      rect(155, 49, 38, 38, W, 3) +
      rect(156, 50, 36, 36, color, 2) +
      text(174, 108, Math.round(100 * gold) + '% gold', '#ffc957', 14)
    )
  },
  'Length on the path',
  (p) => 2 * samples(p) + ' texels',
  100,
)
