import { texture, rand, tau } from './kit'

// Paint the distant tree line once. Only the dust moves across this backdrop.
export function glade() {
  return texture(
    (ctx) => {
      const sky = ctx.createLinearGradient(0, 0, 0, 600)
      sky.addColorStop(0, '#468187')
      sky.addColorStop(0.64, '#dea369')
      sky.addColorStop(1, '#0e2031')
      ctx.fillStyle = sky
      ctx.fillRect(0, 0, 1200, 600)
      for (let layer = 0; layer < 4; layer++) {
        const count = [29, 20, 13, 7][layer],
          step = 1200 / count
        ctx.fillStyle = ['#34656b66', '#2347588e', '#123341cd', '#091e2a'][layer]
        for (let i = 0; i < count; i++) {
          const seed = i + layer * 52 + 12
          const x = i * step + rand(seed) * step
          if (layer > 0 && Math.abs(x - 580) < layer * 65) continue
          const w = (8 + rand(seed + 9) * 12) * (1 + layer * 0.86)
          ctx.save()
          ctx.translate(x, 600)
          ctx.rotate((rand(seed + 22) - 0.5) * 0.24)
          ctx.beginPath()
          ctx.moveTo(-w, 0)
          ctx.lineTo(-0.45 * w, -210)
          ctx.lineTo(-0.36 * w, -720)
          ctx.lineTo(0.35 * w, -720)
          ctx.lineTo(0.5 * w, -170)
          ctx.lineTo(w, 0)
          ctx.fill()
          for (let j = 0; j < 12; j++) {
            ctx.save()
            const sign = j % 2 ? 1 : -1
            ctx.translate(0, -360 - rand(seed + j * 0.32) * 302)
            ctx.scale(sign, 1)
            ctx.beginPath()
            ctx.moveTo(0, 0)
            ctx.lineTo(w * 1.1, -40)
            ctx.lineTo(w * 2.7, -88)
            ctx.lineTo(w, -61)
            ctx.lineTo(0, -32)
            ctx.fill()
            ctx.restore()
          }
          ctx.restore()
        }
      }
      const sun = ctx.createRadialGradient(665, 30, 4, 665, 30, 380)
      sun.addColorStop(0, '#ffecb4')
      sun.addColorStop(0.3, '#ffb44c80')
      sun.addColorStop(1, '#ffb44c00')
      ctx.fillStyle = sun
      ctx.fillRect(0, 0, 1200, 600)
      for (let j = 0; j < 16; j++) {
        const x = 542 + rand(0.4 * j + 7) * 245
        ctx.fillStyle = '#ffdc7f10'
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x + 38, 0)
        ctx.lineTo(x - 102, 600)
        ctx.lineTo(x - 204, 600)
        ctx.fill()
      }
      const shade = ctx.createLinearGradient(0, 30, 0, 600)
      shade.addColorStop(0, '#07233630')
      shade.addColorStop(0.5, '#08182995')
      shade.addColorStop(1, '#071625')
      ctx.fillStyle = shade
      ctx.fillRect(0, 0, 1200, 600)
      for (let j = 0; j < 390; j++) {
        const x = rand(j + 1) * 1200,
          y = 577 - 0.00021 * (x - 600) ** 2 + 70 * rand(j * 0.39)
        ctx.fillStyle = j % 3 ? '#143f43' : '#25605b'
        ctx.beginPath()
        ctx.ellipse(x, y, 6, 8 + rand(j) * 40, rand(j * 4.1) * 2 - 1, 0, tau)
        ctx.fill()
      }
    },
    1200,
    600,
  )
}
