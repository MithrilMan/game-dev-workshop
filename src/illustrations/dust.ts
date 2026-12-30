import { alpha, dot, line, loop, noise, pic, rect, soft, solid, text, W } from './ink'

function trees() {
  return (
    rect(0, 0, 240, 140, '#24445a', 0) +
    loop(16, (i) => {
      const x = i * 16 - 7,
        w = 6 + noise(i) * 8
      return solid('M' + x + ' 135l5 -140h' + w + 'l6 140Z', i % 3 ? '#1a3445' : '#0e2031')
    }) +
    solid('M0 94Q104 129 240 86V140H0Z', '#0a1c2a')
  )
}
const beamX = (p: number) => -44 + 328 * p
export const dust = pic(
  'In the shade',
  'Under a moving light',
  'Keep an eye on the grain in the white ring. Move the sunbeam across the trees. The same 80 grains stay in place in both pictures.',
  (right, p) => {
    const x = beamX(p)
    let lit = 0
    const grains = loop(80, (i) => {
      const u = i ? 7 + noise(17 * i) * 226 : 120,
        v = i ? 9 + noise(11 * i) * 95 : 56
      const d = Math.abs(u - x + (v - 56) * 0.33)
      const exposure = right ? Math.max(0, Math.min(1, (32 - d) / 10)) : 0
      if (exposure > 0.5) lit++
      const r = i ? 1 + noise(9 * i) * 0.97 : 2.5
      return (
        dot(u, v, r, '#6e899e') + alpha(exposure, dot(u, v, r * 2.35, '#ffd57d38') + dot(u, v, r, '#fff2ac'))
      )
    })
    return (
      trees() +
      (right ? soft(4, alpha(0.22, line(x + 23, -14, x - 22, 122, '#ffc460', 53))) : '') +
      grains +
      dot(120, 56, 8, W, 1.3) +
      rect(0, 114, 240, 26, '#0b1725', 0) +
      text(120, 132, lit + ' bright grains', W, 13)
    )
  },
  'Light position',
  (p) => Math.round(p * 100) + '%',
  50,
)
