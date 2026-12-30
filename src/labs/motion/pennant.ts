import * as T from 'three'
import { amber, gold, glow, mesh, ocean, range, sphere, stick, texture, v, type Holder } from './kit'

const cols = 23,
  rows = 14,
  gap = 0.172,
  half = (cols - 1) / 2
const pins = [0, half, cols - 1]
const start = range(cols * rows).map((i) =>
  v(((i % cols) - half) * gap, 1.21 - Math.floor(i / cols) * gap, 0),
)
const free = start.map((_, i) => !pins.includes(i))
const hem = start.length - 1 - half

const faces: number[] = []
const links: [number, number, number][] = []
for (let i = 0; i < start.length; i++) {
  const right = i % cols < cols - 1,
    down = i + cols < start.length
  if (right) links.push([i, i + 1, gap])
  if (down) links.push([i, i + cols, gap])
  if (right && down) {
    faces.push(i, i + cols, i + 1, i + 1, i + cols, i + cols + 1)
    links.push([i, i + cols + 1, gap * Math.SQRT2], [i + 1, i + cols, gap * Math.SQRT2])
  }
}

// Start each comparison from a flat banner. More passes never buy extra time.
export function drape(wind: number, passes: number) {
  const p = start.map((q) => q.clone()),
    old = start.map((q) => q.clone()),
    d = v()
  for (let step = 0; step < 48; step++) {
    for (let i = 0; i < p.length; i++) {
      if (!free[i]) continue
      d.subVectors(p[i], old[i])
      old[i].copy(p[i])
      p[i].addScaledVector(d, 0.948)
      p[i].y -= 0.003
      p[i].x += wind * 0.000043
      p[i].z += wind * (0.00002 + 0.00003 * Math.sin(6 * p[i].x - step * 0.22))
    }
    for (let k = 0; k < passes; k++) {
      for (const [i, j, rest] of links) {
        d.subVectors(p[j], p[i])
        const shift = (1 - rest / Math.max(1e-8, d.length())) * (free[i] && free[j] ? 0.5 : 1)
        if (free[i]) p[i].addScaledVector(d, shift)
        if (free[j]) p[j].addScaledVector(d, -shift)
      }
    }
  }
  const stretch = Math.max(...links.map(([i, j, rest]) => p[i].distanceTo(p[j]) / rest - 1))
  const drop = (start[hem].y - p[hem].y) / gap
  return { p, stretch, drop }
}

function banner() {
  return texture(
    (c) => {
      const dye = c.createLinearGradient(0, 0, 0, 520)
      dye.addColorStop(0, '#542787')
      dye.addColorStop(0.7, '#372169')
      dye.addColorStop(1, '#211342')
      c.fillStyle = dye
      c.fillRect(0, 0, 880, 520)
      c.strokeStyle = '#e7ae60'
      c.lineWidth = 11
      c.strokeRect(10, 10, 860, 500)
      c.lineWidth = 3
      c.strokeRect(27, 27, 826, 466)
      c.translate(440, 260)
      for (const size of [166, 152]) {
        c.beginPath()
        c.moveTo(0, -size)
        c.lineTo(size, 0)
        c.lineTo(0, size)
        c.lineTo(-size, 0)
        c.closePath()
        c.stroke()
      }
      c.fillStyle = '#ffcb73'
      for (let i = 0; i < 8; i++) {
        c.beginPath()
        c.moveTo(-14, -14)
        c.lineTo(0, i % 2 ? -94 : -134)
        c.lineTo(14, -14)
        c.lineTo(0, 0)
        c.fill()
        c.rotate(Math.PI / 4)
      }
      c.translate(-440, -260)
      for (const x of [140, 740]) {
        for (let i = 0; i < 7; i++) {
          c.beginPath()
          c.arc(x, 80 + 60 * i, i === 3 ? 10 : 5, 0, 2 * Math.PI)
          c.fill()
        }
      }
      c.strokeStyle = 'rgba(232,222,255,.35)'
      c.lineWidth = 2.2
      for (let x = 40; x < 880; x += 40) {
        c.beginPath()
        c.moveTo(x, 0)
        c.lineTo(x, 520)
        c.stroke()
      }
      for (let y = 40; y < 520; y += 40) {
        c.beginPath()
        c.moveTo(0, y)
        c.lineTo(880, y)
        c.stroke()
      }
    },
    880,
    520,
  )
}

export function pennant(root: Holder) {
  stick(root, v(-2.51, 1.21, -0.09), v(2.51, 1.21, -0.09), 0.072, ocean)
  for (const x of [-2.51, 2.51]) sphere(root, v(x, 1.21, -0.09), 0.11, amber)
  for (const pin of pins) sphere(root, start[pin], 0.095, gold)

  const guide = glow(0x66eee0)
  for (const side of [-1, 1]) {
    const y = start[hem].y
    stick(root, v(2.05 * side, y), v(2.48 * side, y), 0.015, guide)
    for (const s of [-1, 1]) stick(root, v(2.05 * side, y), v(2.14 * side, y + 0.065 * s), 0.015, guide)
  }
  const marker = sphere(root, start[hem], 0.052, guide)
  const geo = new T.BufferGeometry().setFromPoints(start)
  geo.setIndex(faces)
  geo.setAttribute(
    'uv',
    new T.Float32BufferAttribute(
      start.flatMap((_, i) => [(i % cols) / (cols - 1), 1 - Math.floor(i / cols) / (rows - 1)]),
      2,
    ),
  )
  mesh(root, geo, v(), new T.MeshStandardMaterial({ map: banner(), side: T.DoubleSide, roughness: 0.85 }))

  return (wind: number, passes: number) => {
    const { p, stretch, drop } = drape(wind, passes)
    const pos = geo.getAttribute('position')
    p.forEach(({ x, y, z }, i) => pos.setXYZ(i, x, y, z))
    pos.needsUpdate = true
    geo.computeVertexNormals()
    geo.computeBoundingSphere()
    marker.position.copy(p[hem])
    return (
      'Hem ' +
      Math.abs(drop).toFixed(2) +
      ' rows ' +
      (drop < 0 ? 'above' : 'below') +
      ' start · Most stretched link +' +
      (stretch * 100).toFixed(1) +
      '%'
    )
  }
}
