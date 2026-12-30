import { T } from './kit'

// Light travels along (0,-1,2). On the ground its projected coordinates
// are (x,z+2y). Along a given ray, the highest y is closest to the light.
const railZ = -2.68
const posts = Array.from({ length: 5 }, (_, i) => (i - 2) * 1.42)
type Beam = { x: number; y: number; width: number; height: number; depth: number; paint: number }
const pieces: Beam[] = [
  { x: 0, y: 1.75, width: 6.25, height: 0.13, depth: 0.17, paint: 0x9c5e36 },
  ...posts.flatMap((x) => [
    { x, y: 1, width: 0.28, height: 2, depth: 0.28, paint: 0x344961 },
    { x, y: 1.96, width: 0.28, height: 0.16, depth: 0.28, paint: 0xe9a654 },
    { x, y: 0.16, width: 0.28, height: 0.32, depth: 0.28, paint: 0x867578 },
  ]),
]
const span = 8
const pixels = 512

function depths(start: number, end: number, center: number, n: number) {
  const lightMap = new Float32Array(n * n)
  for (const beam of pieces) {
    for (let i = 0; i < n; i++) {
      const x = start + ((i + 0.5) * (end - start)) / n
      if (Math.abs(x - center - beam.x) > beam.width / 2) continue
      for (let j = 0; j < n; j++) {
        const w = ((j + 0.5) / n - 0.5) * span
        const enter = Math.min(beam.y + beam.height / 2, (w - railZ + beam.depth / 2) / 2)
        const leave = Math.max(beam.y - beam.height / 2, (w - railZ - beam.depth / 2) / 2)
        if (enter >= leave) lightMap[j * n + i] = Math.max(lightMap[j * n + i], enter)
      }
    }
  }
  return lightMap
}

function section(root: T.Group, far: boolean) {
  const center = far ? 66 : 6
  const scene = new T.Group()
  scene.position.set(far ? 1.63 : -1.63, -0.11, 0)
  scene.scale.setScalar(0.38)
  scene.rotation.x = 0.93
  root.add(scene)
  const shared = new T.BoxGeometry()
  for (const { x, y, width, height, depth, paint } of pieces) {
    const piece = new T.Mesh(shared, new T.MeshStandardMaterial({ color: paint, roughness: 0.48 }))
    piece.position.set(x, y, railZ)
    piece.scale.set(width, height, depth)
    scene.add(piece)
  }
  const bytes = new Uint8Array(pixels * pixels * 4)
  const texture = new T.DataTexture(bytes, pixels, pixels)
  texture.magFilter = T.LinearFilter
  texture.minFilter = T.LinearFilter
  texture.colorSpace = T.SRGBColorSpace
  const floor = new T.Mesh(
    new T.PlaneGeometry(span, span),
    new T.MeshBasicMaterial({ map: texture, side: T.DoubleSide }),
  )
  floor.rotation.x = -Math.PI / 2
  scene.add(floor)
  const tag = document.createElement('canvas')
  tag.width = 512
  tag.height = 64
  const ctx = tag.getContext('2d')!
  ctx.fillStyle = far ? '#c9b9ff' : '#8de5e5'
  ctx.font = 'bold 42px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(far ? 'Far · 66 m' : 'Near · 6 m', 256, 47)
  const label = new T.CanvasTexture(tag)
  label.colorSpace = T.SRGBColorSpace
  const title = new T.Mesh(
    new T.PlaneGeometry(1.95, 0.244),
    new T.MeshBasicMaterial({ map: label, transparent: true }),
  )
  title.position.set(scene.position.x, -1.47, 0)
  root.add(title)
  return (split: number, n: number) => {
    const start = far ? split : 0,
      end = far ? 72 : split
    const map = depths(start, end, center, n)
    for (let j = 0; j < pixels; j++) {
      const v = 1 - (j + 0.5) / pixels
      const row = Math.floor(v * n) * n
      for (let i = 0; i < pixels; i++) {
        const u = (i + 0.5) / pixels
        const x = center + span * (u - 0.5)
        const col = Math.floor(((x - start) * n) / (end - start))
        const inShadow = map[row + col] > 0
        const tileX = Math.floor(u * 8),
          tileZ = Math.floor(v * 8)
        const joint = i % 64 < 2 || j % 64 < 2
        const grain = ((i * 1877 + j * 4349 + i * j * 797) % 71) / 9
        const light = (joint ? 0.72 : 1) * (0.92 + 0.08 * ((tileX + tileZ) % 2))
        const k = 4 * (i + j * pixels)
        bytes[k] = light * ((inShadow ? 50 : 229) - grain)
        bytes[k + 1] = light * ((inShadow ? 64 : 192) - grain)
        bytes[k + 2] = light * ((inShadow ? 89 : 143) - grain)
        bytes[k + 3] = 255
      }
    }
    texture.needsUpdate = true
    const stripes = map.subarray(Math.floor(n * 0.42) * n, (Math.floor(n * 0.42) + 1) * n)
    return posts.filter((x) => {
      const col = Math.floor(((center + x - start) * n) / (end - start))
      const sample = start + ((col + 0.5) * (end - start)) / n
      return Math.abs(sample - center - x) <= 0.14 && stripes[col] > 0
    }).length
  }
}

export function bridgeMaps(root: T.Group) {
  const near = section(root, false),
    far = section(root, true)
  return (split: number, n: number) => {
    const a = near(split, n),
      b = far(split, n)
    return n + ' × ' + n + ' each · Posts sampled · Near ' + a + '/5 · Far ' + b + '/5'
  }
}
