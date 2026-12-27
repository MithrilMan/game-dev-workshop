import { makeGPU } from './gpu'

const width = 112,
  height = 88
function surface(w: number, h: number) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  return canvas.getContext('2d')!
}

function frond() {
  const art = surface(width * 6, height * 6)
  art.scale(6, 6)
  art.strokeStyle = '#254930'
  art.lineWidth = 2
  art.beginPath()
  art.moveTo(6, 92)
  art.quadraticCurveTo(37, 39, 84, 4)
  art.stroke()
  function blade(x: number, y: number, endX: number, endY: number, breadth: number) {
    art.save()
    art.translate(x, y)
    art.rotate(Math.atan2(endY - y, endX - x))
    art.scale(Math.hypot(endX - x, endY - y), breadth)
    const fill = art.createLinearGradient(0, 0, 1, 0)
    fill.addColorStop(0, '#093d39')
    fill.addColorStop(0.55, '#1c7046')
    fill.addColorStop(1, '#86a932')
    art.fillStyle = fill
    art.fill(
      new Path2D(
        'M0 0 Q.14 -1 .36 -.87 L.33 -.72 Q.48 -.86 .6 -.72 L.56 -.6 Q.75 -.63 1 0 Q.83 .22 .68 .26 L.72 .36 Q.63 .47 .48 .44 L.53 .57 Q.18 .72 0 0',
      ),
    )
    art.fillStyle = '#9bce484f'
    art.fill(new Path2D('M0 0 Q.27 -.49 1 0 Q.28 -.16 0 0'))
    art.restore()
  }
  for (let i = 0; i < 10; i++) {
    const t = 0.1 + 0.093 * i,
      x = 6 + 62 * t + 16 * t * t,
      y = 92 - 106 * t + 18 * t * t
    const l = 1 - 0.56 * t * t
    blade(x, y, x - 9 * l + i * 1.6, y - 38 * l, 5.1 * l)
    blade(x, y, x + 42 * l, y - (6 + 1.6 * i) * l, 6.6 * l)
  }
  blade(76, 10, 89, 1, 3)
  const small = surface(width, height)
  small.imageSmoothingQuality = 'high'
  small.drawImage(art.canvas, 0, 0, width, height)
  return small.getImageData(0, 0, width, height).data
}

export function prepare(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!
  const pixels = frond()
  const mask = Uint8Array.from({ length: width * height }, (_, i) => pixels[4 * i + 3])
  // Pick a steep transition near the end of one leaflet for the fixed probe.
  let probe = 27 * width + 71
  for (let y = 27; y < 37; y++)
    for (let x = 71; x < 83; x++) {
      const i = y * width + x
      if (mask[i - 1] - mask[i] > mask[probe - 1] - mask[probe]) probe = i
    }
  const px = probe % width,
    py = Math.floor(probe / width)
  let gpu: ReturnType<typeof makeGPU>
  try {
    gpu = makeGPU(mask, width, height)
  } catch {
    /* The same texture also drives the CPU model. */
  }
  const buffer = surface(width * 2, height)
  const pair = buffer.createImageData(width * 2, height)
  const scale = 6
  canvas.width = width * 2 * scale
  canvas.height = height * scale
  ctx.scale(scale, scale)
  ctx.imageSmoothingEnabled = false
  return {
    draw(shift: number, samples: number) {
      const resolved = gpu?.render(shift, samples)
      const opacity = (i: number) => (mask[i] * (1 - shift) + mask[i - 1] * shift) / 255
      for (let y = 0; y < height; y++) {
        const sky = [91 + 1.74 * y, 191 + 0.69 * y, 237 + 0.16 * y]
        for (let x = 0; x < width; x++) {
          const i = y * width + x,
            prev = x ? i - 1 : i,
            a = x ? opacity(i) : mask[i] / 255
          for (let side = 0; side < 2; side++) {
            const j = 4 * (y * 2 * width + side * width + x)
            const coverage = resolved
              ? resolved[j] / 255
              : side
                ? Math.round(a * samples) / samples
                : Number(a >= 0.5)
            for (let k = 0; k < 3; k++) {
              const color =
                (pixels[i * 4 + k] * mask[i] * (1 - shift) + pixels[prev * 4 + k] * mask[prev] * shift) /
                (a * 255 || 1)
              pair.data[j + k] = sky[k] + (color - sky[k]) * coverage
            }
            pair.data[j + 3] = 255
          }
        }
      }
      buffer.putImageData(pair, 0, 0)
      ctx.drawImage(buffer.canvas, 0, 0)
      for (const x of [0, width]) {
        const left = x + px - 4,
          top = py - 4
        const bx = x + 65,
          by = 42
        ctx.strokeStyle = '#102236'
        ctx.lineWidth = 1.5
        ctx.strokeRect(left, top, 9, 9)
        ctx.beginPath()
        ctx.moveTo(left + 4.5, top + 9)
        ctx.lineTo(bx + 21, by)
        ctx.stroke()
        ctx.drawImage(buffer.canvas, left, top, 9, 9, bx, by, 42, 42)
        ctx.strokeRect(bx, by, 42, 42)
        ctx.lineWidth = 0.6
        ctx.strokeStyle = 'white'
        ctx.strokeRect(left, top, 9, 9)
        ctx.strokeRect(bx, by, 42, 42)
        ctx.strokeStyle = '#10223680'
        ctx.lineWidth = 0.18
        for (let m = 1; m < 9; m++) {
          ctx.beginPath()
          ctx.moveTo(bx + (m * 42) / 9, by)
          ctx.lineTo(bx + (m * 42) / 9, by + 42)
          ctx.moveTo(bx, by + (m * 42) / 9)
          ctx.lineTo(bx + 42, by + (m * 42) / 9)
          ctx.stroke()
        }
        ctx.strokeStyle = '#ffcf61'
        ctx.lineWidth = 0.85
        ctx.strokeRect(bx + (4 * 42) / 9, by + (4 * 42) / 9, 42 / 9, 42 / 9)
      }
      ctx.fillStyle = '#102236'
      ctx.fillRect(width - 0.4, 0, 0.8, height)
      const alpha = opacity(probe)
      const idx = 4 * (py * width * 2 + px)
      return {
        alpha,
        gpu: !!resolved,
        cutoff: resolved ? resolved[idx] / 255 : Number(alpha >= 0.5),
        coverage: resolved ? resolved[idx + 4 * width] / 255 : Math.round(alpha * samples) / samples,
      }
    },
    dispose: () => gpu?.dispose(),
  }
}
