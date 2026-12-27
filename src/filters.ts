function noise(x: number, y: number) {
  const n = Math.sin(x * 12.98 + y * 73.157) * 12457.11
  return n - Math.floor(n)
}
function smooth(x: number, y: number, s: number) {
  const a = Math.floor(x / s),
    b = Math.floor(y / s),
    u = x / s - a,
    v = y / s - b
  return (
    (1 - v) * ((1 - u) * noise(a, b) + u * noise(a + 1, b)) +
    v * ((1 - u) * noise(a, b + 1) + u * noise(a + 1, b + 1))
  )
}
export function renderFilter(
  img: HTMLImageElement,
  target: HTMLCanvasElement,
  left: HTMLCanvasElement | null,
  id: number,
  p: number,
) {
  const c = target.getContext('2d', { willReadFrequently: true })!
  const w = target.width,
    h = target.height
  c.drawImage(img, 0, 0, w, h)
  const base = c.getImageData(0, 0, w, h),
    result = c.createImageData(w, h)
  const source = base.data,
    out = result.data
  const get = (x: number, y: number, k: number) =>
    source[
      4 * (Math.min(w - 1, Math.max(0, Math.round(x))) + w * Math.min(h - 1, Math.max(0, Math.round(y)))) + k
    ]
  const exposure = Array.from({ length: 256 }, (_, i) => {
    const x = i / 255,
      linear = (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4) * 2 ** p
    return 255 * (linear <= 0.0031308 ? linear * 12.92 : 1.055 * linear ** (1 / 2.4) - 0.055)
  })
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = 4 * (y * w + x),
        u = (x / w) * 2 - 1,
        v = (y / h) * 2 - 1,
        r = u * u + v * v
      const gray = source[i] * 0.2126 + source[i + 1] * 0.7152 + source[i + 2] * 0.0722
      const n = noise(x, y) - 0.5
      const distance =
        id === 170
          ? 0.54 * smooth(x, y, 96) +
            0.25 * smooth(x, y, 45) +
            0.15 * smooth(x, y, 13) +
            0.06 * smooth(x, y, 3) -
            p / 100
          : 0
      for (let k = 0; k < 3; k++) {
        const value = source[i + k]
        let next = value
        switch (id) {
          case 3:
            next = (Math.round((gray * (p - 1)) / 255) * 255) / (p - 1)
            break
          case 60: {
            const step = 255 / (p - 1)
            source[i + k] = Math.round(value / step) * step
            next = Math.round(value / step + n) * step
            break
          }
          case 170:
            next = distance < 0 ? [20, 15, 37][k] : distance < 0.022 ? [255, 151, 35][k] : value
            break
          case 180:
            next = get(x + Math.sin(y * 0.066) * p, y + Math.sin(x * 0.042) * p, k)
            break
          case 228:
            next = get(x + u * r * (k - 1) * p, y + v * r * (k - 1) * p, k)
            break
          case 229:
            next = value * (1 - (p / 100) * Math.min(1, r * 0.67))
            break
          case 230:
            next = value + n * p
            break
          case 233:
            next = value + (gray - 117) * p * 0.005 * (1 - k)
            break
          case 235:
            next = exposure[value]
            break
          case 241:
            next = value * (1 + (1 - k) * p * 0.005)
            break
          case 244:
            next = (value - 128) * (1 + p / 100) + 128
            break
          case 269:
            next =
              value +
              (p / 100) *
                (value - (get(x + 1, y, k) + get(x - 1, y, k) + get(x, y + 1, k) + get(x, y - 1, k)) / 4)
        }
        out[i + k] = next
      }
      out[i + 3] = 255
    }
  left?.getContext('2d')?.putImageData(base, 0, 0)
  c.putImageData(result, 0, 0)
}
