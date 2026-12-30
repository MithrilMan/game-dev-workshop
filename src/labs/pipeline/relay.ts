import * as T from 'three'

// The extra strip to the left covers the earlier view, even at 24 input pixels.
const size = 720,
  pad = size / 3,
  pan = 8

function station() {
  const page = document.createElement('canvas')
  page.width = size + pad
  page.height = size
  const c = page.getContext('2d')!
  c.translate(pad, 0)
  const line = (x: number, y: number, u: number, v: number, tint: string, w: number) => {
    c.strokeStyle = tint
    c.lineWidth = w
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(u, v)
    c.stroke()
  }
  const disk = (x: number, y: number, r: number, tint: string) => {
    c.fillStyle = tint
    c.beginPath()
    c.arc(x, y, r, 0, Math.PI * 2)
    c.fill()
  }
  const dark = '#142342',
    steel = '#394269',
    sun = '#ffce80',
    white = '#ffefd5',
    red = '#da3837'
  const sky = c.createLinearGradient(0, 0, 0, size)
  sky.addColorStop(0, '#1c478e')
  sky.addColorStop(0.49, '#7cbeeb')
  sky.addColorStop(0.77, '#ffe7ba')
  sky.addColorStop(1, '#ed8183')
  c.fillStyle = sky
  c.fillRect(-pad, 0, page.width, size)
  disk(555, 187, 78, '#f9eabc')
  disk(532, 170, 45, '#fadaae')
  for (const [x, y, length] of [
    [-60, 176, 278],
    [43, 202, 198],
    [472, 247, 113],
    [586, 231, 236],
    [83, 425, 141],
    [365, 359, 206],
  ]) {
    line(x, y, x + length, y, '#ffffff6b', 9)
    line(x + length * 0.2, y + 14, x + 0.58 * length, y + 14, '#ffffff80', 4)
  }
  for (const [n, tint] of ['#8776a1', '#504973', '#232649'].entries()) {
    c.beginPath()
    c.moveTo(-pad, 720)
    for (let i = -12; i <= 36; i++) {
      c.lineTo(
        20 * i,
        477 + n * 84 + 54 * Math.sin(0.28 * i + 2 * n) + 30 * Math.sin(0.65 * i) + 18 * Math.cos(2.2 * i + n),
      )
    }
    c.lineTo(720, 720)
    c.fillStyle = tint
    c.fill()
  }
  // Paired stays run from the mast to the two ridges.
  for (const s of [-1, 1]) {
    line(360, 165, 360 + s * 384, 553, steel, 4.5)
    line(360, 220, 360 + s * 346, 581, dark, 5)
    line(360, 292, 360 + s * 307, 652, dark, 7)
    for (const j of [1, 2, 3]) {
      disk(360 + s * 96 * j, 165 + 97 * j, 9, red)
      disk(359 + s * 96 * j, 163 + 97 * j, 4, sun)
    }
  }
  line(360, 60, 360, 540, dark, 13)
  for (let i = 0; i < 6; i++) {
    const y = 120 + 74 * i,
      r = 21 + i * 10
    const color = i % 2 ? white : red
    line(360 - r, y, 360 + r, y, steel, 9)
    for (const side of [-1, 1]) {
      const x = 360 + side * r,
        end = 360 + side * (r + 10)
      line(x, y, 720 - end, y + 74, steel, 7)
      line(x, y, end, y + 74, dark, 19)
      line(x - 1, y, end - 1, y + 74, color, 13)
    }
  }
  for (const s of [-1, 1]) {
    line(360 + s * 40, 245, 360 + s * 111, 245, dark, 12)
    line(360 + s * 104, 180, 360 + s * 104, 258, dark, 10)
    disk(360 + s * 104, 180, 12, red)
    disk(360 + s * 104, 179, 5, white)
  }
  disk(360, 57, 38, '#ff815a55')
  disk(360, 57, 24, red)
  disk(360, 57, 11, white)
  for (let i = -7; i <= 7; i++) line(360 + 25 * i, 493, 360 + 25 * i, 550, dark, 6)
  line(182, 492, 538, 492, dark, 8)
  line(168, 541, 552, 541, dark, 30)
  line(171, 534, 549, 534, red, 9)
  c.fillStyle = dark
  c.fillRect(233, 551, 254, 180)
  c.fillRect(100, 644, 490, 80)
  for (let i = 0; i < 6; i++) line(251 + 40 * i, 584, 282 + 40 * i, 584, i % 3 ? sun : '#6da7cb', 29)
  for (let i = 0; i < 11; i++) line(118 + 42 * i, 681, 146 + 42 * i, 681, i % 3 === 0 ? red : steel, 24)
  return new Uint32Array(c.getImageData(0, 0, page.width, size).data.buffer)
}

function display(root: T.Group, x: number, label: string) {
  const panel = (canvas: HTMLCanvasElement, y: number, w: number, h: number) => {
    const map = new T.CanvasTexture(canvas)
    map.colorSpace = T.SRGBColorSpace
    map.minFilter = map.magFilter = T.NearestFilter
    map.generateMipmaps = false
    const plane = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map, side: T.DoubleSide }))
    plane.position.set(x, y, 0)
    root.add(plane)
    return map
  }
  const strip = document.createElement('canvas')
  strip.width = 512
  strip.height = 64
  const c = strip.getContext('2d')!
  c.fillStyle = '#101829'
  c.fillRect(0, 0, 512, 64)
  c.fillStyle = '#eff4ff'
  c.textAlign = 'center'
  c.font = 'bold 47px sans-serif'
  c.fillText(label, 256, 49)
  panel(strip, 1.46, 2.88, 0.36)
  const image = document.createElement('canvas')
  const tex = panel(image, -0.18, 2.88, 2.88)
  const ink = image.getContext('2d')!
  return (frame: ImageData) => {
    if (image.width !== frame.width) {
      tex.dispose()
      image.width = image.height = frame.width
    }
    ink.putImageData(frame, 0, 0)
    tex.needsUpdate = true
  }
}

// Four point-sampled frames. The camera moves right before the last one.
// In each output block the current observation owns the upper left pixel.
function observations(picture: Uint32Array, width: number) {
  return [0, 1, 2, 3].map((phase) => {
    const dx = phase ? pan : 0
    const u = ((phase % 2) + 0.5) / 2,
      v = (Math.floor(phase / 2) + 0.5) / 2
    const frame = new Uint32Array(width * width)
    for (let y = 0; y < width; y++) {
      const row = Math.floor(((y + v) * size) / width) * (size + pad)
      for (let x = 0; x < width; x++)
        frame[y * width + x] = picture[row + pad + Math.floor(((x + u - dx) * size) / width)]
    }
    return frame
  })
}

export function relay(root: T.Group) {
  const picture = station()
  const current = display(root, -1.58, 'Current only')
  const combine = display(root, 1.58, 'Four frames')
  let frames: Uint32Array[] = []
  return (a: number, b: number) => {
    const width = 2 * a
    const out = new ImageData(width, width)
    const dst = new Uint32Array(out.data.buffer)
    if (frames[0]?.length !== a * a) {
      frames = observations(picture, a)
      for (let i = 0; i < dst.length; i++)
        dst[i] = frames[0][Math.floor(i / (width * 2)) * a + ((i % width) >> 1)]
      current(out)
    }
    const bytes = frames.map((frame) => new Uint8Array(frame.buffer))
    const shift = (pan * (100 - b)) / 100
    const whole = Math.floor(shift),
      f = shift - whole
    for (let y = 0; y < width; y++)
      for (let x = 0; x < width; x++) {
        const i = y * width + x
        const phase = (y % 2) * 2 + (x % 2)
        const col = x >> 1,
          j = (y >> 1) * a + col
        // The new strip on the right has no earlier view. Use the current color there.
        if (phase === 0 || col >= a - pan) dst[i] = frames[0][j]
        else {
          const row = frames[phase]
          const from = row[j + whole]
          dst[i] = from
          if (f > 0) {
            const pixels = bytes[phase]
            for (let k = 0; k < 3; k++) {
              const start = 4 * (j + whole) + k,
                lo = pixels[start],
                hi = pixels[start + 4]
              out.data[4 * i + k] = lo + (hi - lo) * f
            }
          }
        }
      }
    combine(out)
    return a + ' → ' + width + ' columns · Missed motion ' + (pan - shift).toFixed(2) + ' px'
  }
}
