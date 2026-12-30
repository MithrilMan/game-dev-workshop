import { MeshBasicMaterial } from 'three'
import { plane, texture, v, type Holder } from '../motion/kit'

// Three painted keys share a drawing. Interpolate each swatch separately so the
// amber window can stay at the same value even as the rest of the hill darkens.
function paint(ctx: CanvasRenderingContext2D, warmth: number, storm: number) {
  function tone(night: number, morning: number, dusk: number) {
    const channel = (rgb: number, shift: number) => (rgb >> shift) & 255
    return (
      'rgb(' +
      [16, 8, 0]
        .map((shift) =>
          Math.round(
            channel(night, shift) * (1 - warmth - storm) +
              channel(morning, shift) * warmth +
              channel(dusk, shift) * storm,
          ),
        )
        .join(',') +
      ')'
    )
  }
  function shape(color: string | CanvasGradient, d: string) {
    ctx.fillStyle = color
    ctx.fill(new Path2D(d))
  }
  const sky = ctx.createLinearGradient(0, 0, 0, 219)
  sky.addColorStop(0, tone(0x102856, 0xbb7883, 0x1e0e35))
  sky.addColorStop(0.65, tone(0x397abd, 0xffbc66, 0x67204d))
  sky.addColorStop(1, tone(0x8cdbed, 0xffef99, 0xea5253))
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, 256, 360)
  const cloud = tone(0x27558e, 0xffdf90, 0x3e193f)
  const light = tone(0xe4fdff, 0xffffbf, 0xff9463)
  const ridge = tone(0x264f80, 0xc26c51, 0x4c1942)
  const hill = tone(0x144067, 0x788438, 0x321f42)
  const stone = tone(0x5486a6, 0xffce81, 0x764764)
  const shade = tone(0x0b2548, 0x533446, 0x150f29)
  const ink = tone(0x071932, 0x371e30, 0x0d091a)
  ctx.beginPath()
  ctx.arc(61, 99, 31, 0, Math.PI * 2)
  ctx.fillStyle = light
  ctx.fill()
  shape(
    cloud,
    'M0 117Q15 106 23 111Q35 101 49 117L93 127L0 135ZM115 61L171 44Q188 24 200 35Q233 1 256 15V37L226 48L244 49Z',
  )
  shape(ridge, 'M0 145L17 132L55 161L91 151L165 195L256 125V245H0Z')
  shape(shade, 'M0 183L53 177L104 191L239 168L256 169V246H0Z')
  shape(hill, 'M0 247Q185 165 256 213V360H0Z')
  shape(shade, 'M0 307Q55 277 100 284Q172 269 256 219V360H0Z')
  shape(stone, 'M178 196C125 208 216 218 124 246S188 284 99 360H13C153 286 15 275 120 239S114 214 172 196Z')
  for (const [x, y, size] of [
    [5, 256, 1.3],
    [27, 242, 1],
    [49, 231, 0.55],
    [224, 217, 0.56],
    [242, 222, 0.8],
    [255, 238, 1.27],
    [221, 327, 1.14],
    [245, 346, 1.67],
  ]) {
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(size, size)
    shape(ink, 'M0 -70L-13 -32H-9L-21 -10H-3V0H3V-10H21L9 -32H13Z')
    ctx.restore()
  }
  shape(ink, 'M0 306L24 293L42 294L60 315L0 356ZM126 360L149 337L178 333L197 307L256 279V360Z')
  shape(shade, 'M145 204L155 117L185 117L197 195Z')
  shape(stone, 'M145 204L155 117H167L161 201Z')
  shape(ink, 'M136 125L169 85L202 124ZM160 203V186Q169 176 178 184V199Z')
  ctx.save()
  ctx.translate(168, 117)
  ctx.rotate(-0.67)
  for (let i = 0; i < 4; i++) {
    shape(ink, 'M-2 0V-87H15V-30H2V0Z')
    shape(ridge, 'M2 -83H12V-68H2ZM2 -65H12V-50H2ZM2 -47H12V-33H2Z')
    ctx.rotate(Math.PI / 2)
  }
  ctx.restore()
  ctx.fillStyle = '#ffcb59'
  ctx.fillRect(171, 151, 13, 19)
  ctx.fillStyle = ink
  ctx.fillRect(176.5, 151, 2, 19)
  ctx.fillRect(171, 157, 13, 2)
}

export function mill(root: Holder) {
  const cards = [-2.12, 0, 2.12].map((x) => {
    const map = texture((ctx) => ctx.scale(2, 2), 512, 720)
    plane(root, v(x, 0), 2.02, 2.84, new MeshBasicMaterial({ map }))
    let value = -1
    return (warmth: number, storm: number) => {
      if (value === warmth + storm) return
      value = warmth + storm
      paint(map.image.getContext('2d')!, warmth / 100, storm / 100)
      map.needsUpdate = true
    }
  })
  cards[0](0, 0)
  return (warmth: number, darkness: number) => {
    cards[1](0, darkness)
    cards[2](warmth, 0)
    return (
      'Approach · ' +
      (darkness === 0 ? 'Clear sky' : 'Storm') +
      ' · ' +
      (warmth === 0 ? 'Return to night' : 'Arrival') +
      ' · Window unchanged'
    )
  }
}
