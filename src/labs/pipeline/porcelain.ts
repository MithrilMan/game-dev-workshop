import * as T from 'three'

const size = 160
const blue = '#397fa5'

function porcelain() {
  const panel = document.createElement('canvas')
  panel.width = panel.height = size
  const ctx = panel.getContext('2d')!
  const fill = (d: string, c: string) => {
    ctx.fillStyle = c
    ctx.fill(new Path2D(d))
  }
  const stripe = (y: number, h: number, c: string) => {
    ctx.fillStyle = c
    ctx.fillRect(0, y, size, h)
  }
  const gold = '#ffc363',
    shine = '#fff0be',
    shadow = '#174264'
  const sky = ctx.createLinearGradient(0, 0, 0, 148)
  sky.addColorStop(0, '#1c1738')
  sky.addColorStop(0.8, '#884468')
  sky.addColorStop(1, '#e38963')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, size, size)
  stripe(131, 29, '#442343')
  stripe(131, 2, '#ee9d72')
  fill('M10 144 Q9 134 86 134 Q148 134 149 140 Q147 147 84 148 Q18 149 10 144', '#221932')
  // An open handle and spout frame the two high-contrast edges.
  const handle = 'M43 69 C15 44 -1 76 25 101 Q37 112 55 113'
  for (const [color, width] of [
    [shadow, 12],
    [gold, 8],
    [shine, 2],
  ] as const) {
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.stroke(new Path2D(handle))
  }
  fill('M105 85 Q126 85 134 59 L153 54 Q140 62 136 89 Q133 107 109 116 Z', shadow)
  fill('M105 85 Q126 85 134 59 L153 54 Q138 66 131 86 Q124 103 110 101 Z', blue)
  fill('M130 57 L154 51 L155 56 L132 63 Z', gold)
  fill('M49 126 H103 L108 137 Q77 143 44 137 Z', shadow)
  fill('M45 134 Q76 139 107 134 L108 138 Q75 143 44 138 Z', gold)
  const belly = new Path2D(
    'M47 54 L105 54 C110 64 127 72 127 96 Q127 120 102 132 Q77 137 50 132 Q26 120 26 96 C26 76 42 65 47 54',
  )
  ctx.fillStyle = blue
  ctx.fill(belly)
  ctx.save()
  ctx.clip(belly)
  fill('M0 50 L49 50 Q13 108 70 138 H0 Z', '#62b9cf')
  fill('M99 48 C122 82 128 115 77 136 H134 V48 Z', shadow)
  fill('M27 110 Q76 137 128 108 L128 146 H27 Z', '#215077')
  fill('M44 76 Q53 64 64 63 Q50 69 44 76', shine)
  // Two fine lines and a broad band provide local references on the blue glaze.
  stripe(101, 6, gold)
  stripe(102, 1, shine)
  stripe(110, 1, '#85c9d6')
  stripe(113, 1, '#85c9d6')
  for (let i = 0; i < 9; i++) {
    const x = 44 + 8 * i
    fill('M' + x + ' 99 l-1.6 -2 l1.6 -2 l1.6 2 Z', '#95ccdb')
  }
  fill('M80 66 A13 13 0 1 0 88 84 C72 87 69 73 80 66', shine)
  fill('M86 69 l1.6 4.5 l4.4 1.5 l-4.4 1.5 l-1.6 4.5 l-1.6 -4.5 l-4.4 -1.5 l4.4 -1.5 Z', gold)
  ctx.restore()
  fill('M44 53 Q56 37 76 37 Q98 37 109 53 Z', '#64bad3')
  fill('M59 50 Q84 28 109 53 Z', shadow)
  fill('M68 29 Q76 23 84 29 L80 39 H72 Z', gold)
  fill('M68 29 Q76 23 84 29 L82 31 H70 Z', shine)
  fill('M42 50 H111 V56 H42 Z', gold)
  fill('M42 50 H96 V52 H42 Z', shine)
  return ctx.getImageData(0, 0, size, size).data
}

// Fixed offsets let the two views and every filter setting share the very same samples.
function offsets() {
  let state = 428
  return Float32Array.from({ length: size * size }, () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296 - 0.5
  })
}

function filter(input: Uint8ClampedArray, output: Uint8ClampedArray, radius: number) {
  if (!radius) {
    output.set(input)
    return
  }
  const tone = Uint8Array.from({ length: size * size }, (_, i) =>
    Math.round(0.25 * input[4 * i] + 0.6 * input[4 * i + 1] + 0.15 * input[4 * i + 2]),
  )
  const similarity = Float32Array.from({ length: 256 }, (_, d) => Math.exp(-0.5 * (d / 63) ** 2))
  const falloff = Float32Array.from({ length: 2 * radius * radius + 1 }, (_, d) =>
    Math.exp(-d / (radius * radius)),
  )
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      let r = 0,
        g = 0,
        b = 0,
        sum = 0
      const center = y * size + x
      for (let j = Math.max(0, y - radius); j <= Math.min(size - 1, y + radius); j++)
        for (let i = Math.max(0, x - radius); i <= Math.min(size - 1, x + radius); i++) {
          const index = j * size + i
          const w = falloff[(x - i) ** 2 + (y - j) ** 2] * similarity[Math.abs(tone[index] - tone[center])]
          r += input[4 * index] * w
          g += input[4 * index + 1] * w
          b += input[4 * index + 2] * w
          sum += w
        }
      output[4 * center] = r / sum
      output[4 * center + 1] = g / sum
      output[4 * center + 2] = b / sum
      output[4 * center + 3] = 255
    }
}

// Average absolute green-channel error on plain glaze and the middle four pixels of each dot.
function error(pixels: Uint8ClampedArray, clean: Uint8ClampedArray) {
  let total = 0
  for (let y = 78; y < 90; y++)
    for (let x = 46; x < 58; x++) {
      const k = 4 * (y * size + x) + 1
      total += Math.abs(pixels[k] - clean[k])
    }
  let dots = 0
  for (let i = 0; i < 9; i++)
    for (let y = 96; y < 98; y++)
      for (let x = 43 + i * 8; x <= 44 + i * 8; x++) {
        const k = 4 * (y * size + x) + 1
        dots += Math.abs(pixels[k] - clean[k])
      }
  return { blue: (total / 144).toFixed(1), dots: (dots / 36).toFixed(1) }
}

export function teaService(root: T.Group) {
  const clean = porcelain(),
    noise = offsets()
  function pane(x: number) {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = size
    const ctx = canvas.getContext('2d')!
    const frame = ctx.createImageData(size, size)
    const map = new T.CanvasTexture(canvas)
    map.colorSpace = T.SRGBColorSpace
    map.magFilter = T.NearestFilter
    const mesh = new T.Mesh(
      new T.PlaneGeometry(3.21, 3.21),
      new T.MeshBasicMaterial({ map, side: T.DoubleSide }),
    )
    mesh.position.x = x
    root.add(mesh)
    return {
      pixels: frame.data,
      show() {
        ctx.putImageData(frame, 0, 0)
        map.needsUpdate = true
        return error(frame.data, clean)
      },
    }
  }
  const left = pane(-1.64),
    right = pane(1.64)
  return (strength: number, radius: number) => {
    for (let i = 0; i < noise.length; i++) {
      const n = noise[i] * strength * 1.1
      for (let j = 0; j < 3; j++) left.pixels[i * 4 + j] = clean[i * 4 + j] + n
      left.pixels[i * 4 + 3] = 255
    }
    filter(left.pixels, right.pixels, radius)
    const a = left.show(),
      b = right.show()
    return 'Mean error · Blue ' + a.blue + ' → ' + b.blue + ' · Dots ' + a.dots + ' → ' + b.dots
  }
}
