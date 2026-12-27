import * as T from 'three'
import { random, type Study } from '../../worlds/primitives'
import {
  PI,
  turn,
  cos,
  sin,
  box,
  surface,
  shape,
  tube,
  disc,
  nest,
  flat,
  orb,
  cyan,
  coral,
  gold,
  ink,
  milk,
  petrol,
  canvas,
  material,
} from './kit'
import { meadow, pivots, forest, impostor } from './plants'

function palace(root: T.Group, count: number, slot: number) {
  const g = nest(root)
  g.rotation.set(0.16, -0.13, 0)
  const w = 0.76,
    door = Math.round(((slot - 1) * (count - 1)) / 6)
  for (let j = 0; j < count; j++) {
    const bay = nest(g, w * (j - (count - 1) / 2))
    const active = j === door
    if (active) {
      box(bay, flat(0xff9c49), 0, -0.55, -0.08, w, 1.04, 0.07)
      for (let side of [-1, 1]) box(bay, 0xb87854, 0.33 * side, -0.55, 0.0, 0.13, 0.98, 0.46, 0.025)
      disc(bay, flat(gold), 0, -0.05, -0.042, 0.28)
      box(bay, 0x8c5841, 0, 0.49, 0, w, 0.57, 0.53)
      for (let i = 0; i < 9; i++) {
        const t = (i * PI) / 8
        box(bay, 0xedc898, 0.35 * cos(t), 0.35 * sin(t), 0.29, 0.19, 0.139, 0.24, 0.02).rotation.z = t
      }
      for (let i = 0; i < 3; i++)
        box(bay, 0xa68777, 0, -1.06 - 0.064 * i, 0.36 + 0.17 * i, 0.88 + 0.09 * i, 0.073, 0.25)
    } else {
      box(bay, 0x515e80, 0, -0.09, 0, w - 0.015, 1.82, 0.48, 0.033)
      box(bay, ink, 0, 0.06, 0.26, 0.15, 0.65, 0.035, 0.01)
      box(bay, flat(0xea9735), 0, 0.06, 0.28, 0.078, 0.54, 0.028)
      box(bay, 0x7991a6, 0, -0.83, 0.23, w - 0.03, 0.21, 0.24, 0.024)
    }
    box(bay, 0x9691a4, 0, 0.82, 0, w - 0.01, 0.16, 0.71, 0.023)
    box(bay, 0xb8a6a4, 0, 0.99, -0.03, 0.36, 0.25, 0.49, 0.032)
  }
  for (const s of [-1, 1]) {
    const t = nest(g, s * (w * count * 0.5 + 0.165), 0)
    tube(t, 0x3e567c, 0, 0.02, 0, 0.34, 0.39, 2.18, 8)
    tube(t, 0xbf9674, 0, 1.03, 0, 0.433, 0.36, 0.195, 8)
    tube(t, coral, 0, 1.23, 0, 0.044, 0.41, 0.36, 8)
    box(t, gold, 0, 0.12, 0.34, 0.09, 0.43, 0.04)
  }
  return 'Entrance ' + (door + 1) + ' of ' + count + ' bays'
}
function vertexPaint(root: T.Group, n: number, radius: number) {
  const g = nest(root)
  g.rotation.set(-0.56, -0.07, 0)
  const geometry = new T.PlaneGeometry(5.43, 2.98, n, Math.ceil(n * 0.55))
  const p = geometry.getAttribute('position'),
    colors: number[] = []
  const r = 0.19 + radius * 1.42
  let touched = 0
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i)
    const f = Math.max(0, 1 - Math.hypot(x - 0.32, y + 0.14) / r)
    if (f > 0) touched++
    const c = new T.Color(0x543a89).lerp(new T.Color(0x95fb51), Math.sqrt(f))
    colors.push(...c.toArray())
    orb(g, flat(milk), x, y, 0.04, 0.028, 7)
  }
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  shape(g, geometry, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }))
  const mesh = new T.LineSegments(
    new T.WireframeGeometry(geometry),
    new T.LineBasicMaterial({ color: 0x182338 }),
  )
  mesh.position.z = 0.012
  g.add(mesh)
  shape(g, new T.RingGeometry(r - 0.016, r + 0.016, 72), flat(gold), 0.32, -0.14, 0.056)
  return 'Painted vertices · ' + touched + ' of ' + p.count
}

function stamp(root: T.Group, jitter: number, n: number) {
  const map = canvas(
    (ctx) => {
      ctx.fillStyle = '#283047'
      ctx.fillRect(0, 0, 1024, 512)
      for (let i = 0; i < 800; i++) {
        ctx.fillStyle = i % 3 ? '#344358' : '#1c263b'
        ctx.fillRect(random(i) * 1024, random(i + 1) * 512, 3, 3)
      }
      const size = 512 / n
      ctx.strokeStyle = '#b7e5ff94'
      ctx.lineWidth = 2.5
      ctx.setLineDash([5, 6])
      ctx.beginPath()
      for (let x = 1; x < n * 2; x++) {
        ctx.moveTo(x * size, 0)
        ctx.lineTo(x * size, 512)
      }
      for (let y = 1; y < n; y++) {
        ctx.moveTo(0, y * size)
        ctx.lineTo(1024, y * size)
      }
      ctx.stroke()
      for (let y = -1; y <= n; y++)
        for (let x = -1; x <= 2 * n; x++) {
          const j = (y + 1) * 22 + x + 2
          ctx.save()
          ctx.translate(
            (x + 0.5 + jitter * (random(j) - 0.5)) * size,
            (y + 0.5 + jitter * (random(j + 56) - 0.5)) * size,
          )
          ctx.rotate(jitter * PI * 2 * random(j + 91))
          const r = size * (0.35 + 0.35 * jitter * (random(j + 223) - 0.5))
          ctx.scale(r, r)
          for (let i = 0; i < 11; i++) {
            const radius = 0.32 + random(i + 18) * 0.46,
              dx = random(i + 10) * 1.48 - 0.92,
              dy = random(i + 16) * 1.54 - 0.68
            ctx.fillStyle = ['#24846a', '#79bb64', '#b1d362', '#f9b250'][i % 4]
            ctx.beginPath()
            ctx.arc(dx, dy, radius, 0, 2 * PI)
            ctx.fill()
            ctx.fillStyle = '#ffe294'
            ctx.beginPath()
            ctx.arc(dx + 0.07, dy - 0.14, radius * 0.46, 0, 2 * PI)
            ctx.fill()
          }
          ctx.restore()
        }
    },
    1024,
    512,
  )
  surface(root, material(map), 0, 0, 0, 5.76, 2.88)
  return n * 2 + ' × ' + n + ' base cells · Unclipped stamps'
}
function tape(root: T.Group, width: number, height: number) {
  const g = nest(root)
  g.rotation.set(0.18, -0.21, 0.034)
  tube(g, petrol, 0, 0, 0, 1.17, 1.17, 2.28, 56)
  for (const s of [-1, 1]) {
    tube(g, ink, 0, s * 1.11, 0, 1.245, 1.245, 0.19, 56)
    tube(g, 0x749bb6, 0, s * 0.985, 0, 1.212, 1.212, 0.049, 56)
  }
  for (let i = 0; i < 16; i++) {
    const t = (i * PI) / 8
    orb(g, gold, 1.24 * sin(t), 1.08, 1.24 * cos(t), 0.045, 10)
  }
  const map = canvas(
    (ctx) => {
      ctx.fillStyle = '#ffbd40'
      ctx.fillRect(0, 0, 512, 126)
      ctx.fillStyle = '#151a34'
      for (let i = -1; i < 9; i++) {
        ctx.beginPath()
        ctx.moveTo(i * 66, 12)
        ctx.lineTo(i * 66 + 29, 12)
        ctx.lineTo(i * 66 + 68, 114)
        ctx.lineTo(i * 66 + 39, 114)
        ctx.closePath()
        ctx.fill()
      }
    },
    512,
    128,
  )
  shape(
    g,
    new T.CylinderGeometry(1.184, 1.184, 0.404, 48, 1, true, -width * turn * 0.5, width * turn),
    material(map),
    0,
    height,
    0,
  )
  return 'Tape covers ' + width + '° · ' + Math.round(width / 3.6) + '% circumference'
}

function pages(root: T.Group, column: number, count: number) {
  const texture = canvas(
    (ctx) => {
      for (let y = 0; y < 4; y++)
        for (let x = 0; x < 7; x++) {
          const i = y * 7 + x
          ctx.save()
          ctx.translate(x * 64, y * 64)
          ctx.fillStyle = 'hsl(' + ((i * 31 + 145) % 360) + ',47%,34%)'
          ctx.fillRect(0, 0, 64, 64)
          ctx.fillStyle = '#ffffc9'
          ctx.font = 'bold 34px sans-serif'
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillText(String(i + 1), 32, 34)
          ctx.strokeStyle = '#12203c'
          ctx.lineWidth = 3
          ctx.strokeRect(0, 0, 64, 64)
          ctx.restore()
        }
    },
    448,
    256,
  )
  const x = column - 1,
    unit = 0.523
  const front = nest(root, -1.212, 0)
  const plate = material(texture)
  let requested = ''
  for (let i = 0; i < 28; i++) {
    const xx = i % 7,
      y = Math.floor(i / 7),
      sx = (xx - 3) * unit,
      sy = (1.5 - y) * unit
    const wanted = xx >= x && xx <= x + 1 && y >= 1 && y <= 2
    const slot = wanted ? (y - 1) * 2 + xx - x : -1
    const geo = new T.PlaneGeometry(unit, unit)
    const uv = geo.getAttribute('uv')
    for (let j = 0; j < 4; j++) uv.setXY(j, (xx + uv.getX(j)) / 7, (3 - y + uv.getY(j)) / 4)
    if (wanted && slot >= count) {
      const c = new T.Color().setHSL(((i * 31 + 145) % 360) / 360, 0.32, 0.28, T.SRGBColorSpace)
      shape(front, geo, flat(c.getHex()), sx, sy, 0)
      box(root, flat(0x212f47), 1.54 + (slot % 2) * 0.98, 0.49 - Math.floor(slot / 2) * 0.98, 0, 0.95, 0.95)
    } else {
      shape(front, geo, plate, sx, sy, 0)
      if (wanted) {
        const clone = shape(root, geo, plate, 1.54 + (slot % 2) * 0.98, 0.49 - Math.floor(slot / 2) * 0.98, 0)
        clone.scale.setScalar(0.96 / unit)
        requested += ' ' + (i + 1)
      }
    }
  }
  const center = (x - 2.5) * unit
  for (const sign of [-1, 1]) {
    box(front, flat(gold), center + sign * unit, 0, 0.05, 0.068, unit * 2.08, 0.04)
    box(front, flat(gold), center, sign * unit, 0.05, unit * 2.08, 0.068, 0.04)
  }
  return 'Resident IDs ·' + requested + ' · Missing ' + (4 - count)
}
function road(root: T.Group, bend: number, width: number) {
  const g = nest(root)
  g.rotation.x = -0.36
  const path = new T.CatmullRomCurve3(
    [-1, -0.53, 0, 0.53, 1].map((x, i) => new T.Vector3(x * 2.61, [0, 0.86, 0, -0.86, 0][i] * bend, 0)),
  )
  const points: number[] = [],
    triangles: number[] = []
  const normal = (d: T.Vector3) => new T.Vector3(-d.y, d.x, 0)
  for (let i = 0; i <= 120; i++) {
    const t = i / 120,
      p = path.getPointAt(t),
      n = normal(path.getTangentAt(t))
    for (const sign of [-1, 1])
      points.push(
        ...p
          .clone()
          .addScaledVector(n, sign * width * 0.5)
          .toArray(),
      )
    const j = 2 * i
    if (i) triangles.push(j - 2, j, j + 1, j + 1, j - 1, j - 2)
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  geo.setIndex(triangles)
  geo.computeVertexNormals()
  shape(g, geo, flat(0x3c546c))
  for (let i = 0; i < 2; i++) {
    const outline = new T.CatmullRomCurve3(
      Array.from({ length: 121 }, (_, j) => new T.Vector3().fromArray(points, 6 * j + 3 * i)),
    )
    shape(g, new T.TubeGeometry(outline, 120, 0.024, 6), flat(i ? cyan : gold), 0, 0, 0.029)
  }
  const steps = Math.floor(path.getLength() / 0.325)
  for (let i = 0; i < steps; i++) {
    const t = (i + 0.5) / steps,
      p = path.getPointAt(t),
      d = path.getTangentAt(t)
    box(g, flat(milk), p.x, p.y, 0.04, 0.16, 0.032, 0.018).rotation.z = Math.atan2(d.y, d.x)
  }
  for (const p of path.points) orb(g, coral, p.x, p.y, 0.145, 0.072)
  return path.getLength().toFixed(2) + ' m · ' + steps + ' center dashes'
}
export function land({ root, id, a, b }: Study) {
  switch (id) {
    case 61:
      return palace(root, a, b)
    case 62:
      return vertexPaint(root, a, b / 100)
    case 64:
      return stamp(root, a / 100, b)
    case 66:
    case 67:
    case 73:
      return meadow(root, id, a, b)
    case 74:
      return tape(root, a, b / 100)
    case 75:
      return pages(root, a, b)
    case 77:
      return road(root, a / 100, b / 100)
    case 78:
      return forest(root, a, b / 100)
    case 80:
      return impostor(root, a, b / 100)
    case 81:
      return pivots(root, a, b / 100)
    default:
      throw Error('Missing world example')
  }
}
