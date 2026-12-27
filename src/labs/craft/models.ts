import * as T from 'three'
import { type Study } from '../../worlds/primitives'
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
  rod,
  orb,
  line,
  cyan,
  coral,
  gold,
  ink,
  milk,
  petrol,
  sky,
  canvas,
  material,
} from './kit'
import { subdivision } from './subdivision'

function sculpt(root: T.Group, a: number, b: number) {
  const g = nest(root)
  g.rotation.set(-0.83, 0, -0.12)
  const geo = new T.PlaneGeometry(5.1, 3.55, 112, 80)
  const p = geo.getAttribute('position'),
    r = 0.23 + 1.47 * a
  function depth(x: number, y: number) {
    return b * Math.max(0, 1 - (x * x + y * y) / (r * r)) ** 2 * 1.35
  }
  for (let i = 0; i < p.count; i++) p.setZ(i, depth(p.getX(i), p.getY(i)))
  geo.computeVertexNormals()
  shape(g, geo, 0xb45336)
  const paths: number[] = []
  for (let i = -8; i <= 8; i++)
    for (let j = -55; j < 55; j++) {
      const y = i * 0.21
      for (const x of [j * 0.046, (j + 1) * 0.046]) paths.push(x, y, depth(x, y) + 0.01)
    }
  const buffer = new T.BufferGeometry()
  buffer.setAttribute('position', new T.Float32BufferAttribute(paths, 3))
  g.add(new T.LineSegments(buffer, new T.LineBasicMaterial({ color: 0xffc78f })))
  shape(g, new T.RingGeometry(r - 0.022, r + 0.022, 80), flat(cyan), 0, 0, 0.03)
  return 'Brush footprint · ' + Math.round(r * 100) + ' mm radius'
}
function retopo(root: T.Group, count: number, open: number) {
  for (const j of [0, 1]) {
    const g = nest(root, j ? 1.57 : -1.57)
    const h = 0.09 + open * 0.39
    // The eyelid slides over a stationary iris during a blink.
    const iris = orb(g, cyan, 0, 0, -0.19, 0.42)
    iris.scale.z = 0.6
    disc(g, flat(ink), 0, 0, 0.07, 0.19)
    disc(g, flat(milk), 0.11, 0.11, 0.08, 0.059)
    const pt = (i: number, t: number) => {
      const v = (i * PI * 2) / count
      return [(1 + t * 0.35) * cos(v), sin(v) * (h * (1 - t) + t * 1.12), 0.23 - 0.44 * t * t]
    }
    const pos: number[] = []
    for (let k = 0; k < 4; k++)
      for (let i = 0; i < count; i++) {
        const p = pt(i, k / 4),
          q = pt(i + 1, k / 4),
          r = pt(i + 1, (k + 1) / 4),
          s = pt(i, (k + 1) / 4)
        pos.push(...p, ...q, ...r, ...p, ...r, ...s)
        if (j) {
          rod(g, flat(cyan), 0.012, p, q)
          rod(g, flat(cyan), 0.011, p, s)
          if (k === 3) rod(g, flat(cyan), 0.012, s, r)
        }
      }
    const geom = new T.BufferGeometry()
    geom.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    geom.computeVertexNormals()
    shape(g, geom, 0x476387)
    if (!j) {
      const patch = new T.PlaneGeometry(2.55, 2.13, Math.ceil(count / 2), Math.ceil(count * 0.38))
      const wires = new T.WireframeGeometry(patch)
      patch.dispose()
      const frame = new T.LineSegments(wires, new T.LineBasicMaterial({ color: gold }))
      frame.position.z = 0.29
      g.add(frame)
    }
  }
  return 'Grid overlay · ' + count + ' edges around the lid'
}

function triangulate(root: T.Group, spacing: number, error: number) {
  const half = 0.44 + spacing * 1.86
  const direction = Math.atan(half / 2.08)
  // Correspondence error deliberately changes just one camera bearing.
  const first = Math.tan(direction),
    second = Math.tan(direction + error * turn)
  const len = (2 * half) / (first + second)
  const hit = [-half + first * len, len - 1.02, 0.37]
  const g = nest(root, 0, 0.0, 0)
  // Keep the entire intersection visible even for a poor, narrow baseline.
  const scale = Math.min(1, 2.46 / len)
  g.scale.setScalar(scale)
  g.position.y = -1.02 * (1 - scale)
  shape(g, new T.DodecahedronGeometry(0.57, 0), petrol, 0, 0.83, -0.2).scale.x = 1.48
  for (const sign of [-1, 1]) {
    const camera = nest(g, sign * half, -1.02, 0.25)
    camera.rotation.z = sign * (direction + (sign === 1 ? error * turn : 0))
    box(camera, 0x536985, 0, -0.12, 0, 0.54, 0.32, 0.38, 0.04)
    tube(camera, sky, 0, 0.1, 0, 0.17, 0.1, 0.18, 12)
    box(camera, ink, 0, -0.12, 0.2, 0.29, 0.15, 0.035)
    const m = sign < 0 ? first : -second
    const extent = Math.max(2.2, len + 0.13)
    rod(
      g,
      flat(sign < 0 ? cyan : coral),
      0.016,
      [sign * half, -1.02, 0.36],
      [sign * half + m * extent, -1.02 + extent, 0.36],
    )
  }
  disc(g, flat(gold), 0, 1.06, 0.4, 0.116)
  const m = nest(g, hit[0], hit[1], 0.5)
  shape(m, new T.RingGeometry(0.119, 0.165, 32), flat(coral))
  return (
    'Intersection error · ' +
    Math.round(Math.hypot(hit[0], hit[1] - 1.06) * 100) +
    ' cm' +
    (scale < 1 ? ' · Zoom ' + Math.round(100 * scale) + '%' : '')
  )
}
function shuttle(root: T.Group, pairs: number, spread: number) {
  const g = nest(root)
  g.rotation.set(0.66, -0.19, 0.25)
  box(g, 0x758cb0, 0, 0, 0, 0.83, 0.62, 2.82, 0.22)
  tube(g, 0xb0c3d4, 0, 0, -1.38, 0.13, 0.43, 0.69, 8).rotation.x = -PI / 2
  orb(g, petrol, 0, 0.25 + 0.67 * spread, -0.4, 0.42).scale.set(0.8, 0.88, 1.41)
  for (const s of [-1, 1]) {
    const wing = nest(g, s * (0.62 + spread * 0.21), 0, 0.12)
    box(wing, 0x8cafd3, 0, 0, 0, 0.63, 0.24, 1.91, 0.08)
    box(wing, coral, 0.17 * s, 0.13, 0, 0.12, 0.02, 1.9)
    for (let i = 0; i < pairs; i++) {
      const z = 0.67 * (i - (pairs - 1) * 0.5)
      const engine = nest(g, s * (1.17 + 0.77 * spread), 0, z)
      const link = 0.72 + 0.86 * spread
      box(g, ink, s * (0.4 + link * 0.5), 0, z, link, 0.18, 0.2, 0.03)
      tube(engine, gold, 0, 0, 0, 0.27, 0.25, 0.71, 12).rotation.z = PI / 2
      tube(engine, 0x374364, s * 0.37, 0, 0, 0.27, 0.27, 0.19, 12).rotation.z = PI / 2
      tube(engine, flat(cyan), s * 0.47, 0, 0, 0.17, 0.17, 0.04, 12).rotation.z = PI / 2
      box(engine, ink, 0, 0.258, 0, 0.23, 0.043, 0.115)
    }
  }
  return pairs * 2 + ' pods · Two wings · One canopy'
}
function trims(root: T.Group, band: number, n: number) {
  const map = canvas(
    (ctx) => {
      for (let i = 0; i < 3; i++) {
        const y = 128 * i
        ctx.fillStyle = ['#a43554', '#184775', '#624c9c'][i]
        ctx.fillRect(0, y, 512, 128)
        ctx.fillStyle = '#ffcb74'
        ctx.fillRect(0, y + 7, 512, 9)
        ctx.fillRect(0, y + 112, 512, 9)
        for (let j = 0; j < 4; j++) {
          ctx.save()
          ctx.translate(64 + j * 128, y + 64)
          if (i === 2) {
            ctx.fillRect(-18, -35, 36, 70)
            ctx.fillRect(-45, -17, 90, 34)
          } else if (i) {
            ctx.rotate(PI / 4)
            ctx.fillRect(-29, -29, 58, 58)
            ctx.fillStyle = '#45d9ca'
            ctx.fillRect(-17, -17, 34, 34)
          } else {
            ctx.beginPath()
            ctx.arc(0, 0, 34, 0, 2 * PI)
            ctx.fill()
          }
          ctx.restore()
        }
      }
    },
    512,
    384,
  )
  map.wrapS = T.RepeatWrapping
  const m = material(map)
  surface(root, m, -1.78, 0, 0, 2.31, 1.92)
  const y = 0.64 * (2 - band)
  for (const s of [-1, 1]) box(root, flat(cyan), -1.78, y + s * 0.31, 0.02, 2.45, 0.04, 0.025)
  const g = nest(root, 1.41, 0, 0)
  g.rotation.set(0.12, -0.22, 0.02)
  for (let j = 0; j < 3; j++) {
    const x = j === 0 ? 0 : j === 1 ? -1.07 : 1.07
    box(g, 0x415b82, x, j ? -0.22 : 0.92, 0, j ? 0.61 : 3, j ? 1.91 : 0.66, 0.68, 0.045)
    const strip = surface(g, m, x, j ? -0.22 : 0.92, 0.35, j ? 1.88 : 2.91, 0.48)
    if (j) strip.rotation.z = PI / 2
    const uv = strip.geometry.getAttribute('uv')
    for (let k = 0; k < 4; k++) uv.setXY(k, (uv.getX(k) * n) / 4, (3 - band + 0.012 + 0.976 * uv.getY(k)) / 3)
  }
  return 'Band ' + band + ' · Motifs per span ' + n
}
function atlas(root: T.Group, selection: number, pad: number) {
  const map = canvas(
    (ctx) => {
      ctx.fillStyle = '#16253d'
      ctx.fillRect(0, 0, 256, 256)
      for (let j = 0; j < 4; j++) {
        ctx.save()
        ctx.translate(128 * (j % 2) + 64, j < 2 ? 64 : 192)
        ctx.fillStyle = ['#c55346', '#184d74', '#6a4fa8', '#146c69'][j]
        ctx.fillRect(-64 + pad, -64 + pad, 128 - 2 * pad, 128 - 2 * pad)
        ctx.beginPath()
        for (let k = 0; k < 2 * (j + 3); k++) {
          const d = (k * PI) / (j + 3),
            r = k % 2 ? 17 : 39
          ctx.lineTo(sin(d) * r, -cos(d) * r)
        }
        ctx.closePath()
        ctx.fillStyle = '#ffd175'
        ctx.fill()
        ctx.fillStyle = 'white'
        ctx.beginPath()
        ctx.arc(0, 0, 10, 0, 2 * PI)
        ctx.fill()
        ctx.restore()
      }
    },
    256,
    256,
  )
  const m = material(map)
  surface(root, m, -1.51, 0, 0, 2.58, 2.58)
  const tile = surface(root, m, 1.57, 0, 0, 2.25, 2.25)
  const x = (selection - 1) % 2,
    y = Number(selection <= 2)
  const uv = tile.geometry.getAttribute('uv')
  for (let j = 0; j < 4; j++) uv.setXY(j, (x + uv.getX(j)) / 2, (y + uv.getY(j)) / 2)
  for (const sign of [-1, 1]) {
    const X = -1.51 + (x - 0.5) * 1.29,
      Y = (y - 0.5) * 1.29
    box(root, flat(cyan), X + sign * 0.645, Y, 0.03, 0.044, 1.33, 0.02)
    box(root, flat(cyan), X, Y + sign * 0.645, 0.03, 1.33, 0.044, 0.02)
  }
  return 'Cell ' + selection + ' · ' + (128 - 2 * pad) + ' px usable width'
}
function reflect(root: T.Group, angle: number, rough: number) {
  const g = nest(root, 0, -1.14, 0)
  box(g, 0x325574, 0, 0, -0.45, 5.6, 0.18, 1.13, 0.052).rotation.x = 0.17
  const d = angle * turn
  const tip = [2.45 * sin(d), 2.45 * cos(d), 0.48]
  rod(g, flat(gold), 0.023, [0, 0, 0.48], tip)
  disc(g, flat(gold), 0.61 * sin(d), 0.61 * cos(d), 0.5, 0.118, 3).rotation.z = -PI / 2 - d
  orb(g, flat(gold), tip[0], tip[1], tip[2], 0.109)
  for (let j = 0; j < 12; j++) box(g, flat(milk), 0, 0.1 + j * 0.21, 0.43, 0.021, 0.113, 0.02)
  const n = 1 + 45 * (1 - rough) ** 2
  const path: number[][] = []
  const area = new T.Shape()
  area.moveTo(0, 0)
  for (let j = 0; j <= 90; j++) {
    const t = -PI * 0.5 + (PI * j) / 90
    const f = ((n + 2) / (2 * PI)) * Math.pow(Math.max(0, cos(t + d)), n)
    const r = (2.58 * f) / (f + 0.66)
    const x = r * sin(t),
      y = r * cos(t)
    if (r > 0.015) {
      path.push([x, y, 0.27])
      area.lineTo(x, y)
    }
  }
  shape(g, new T.ShapeGeometry(area), flat(petrol), 0, 0, 0.18)
  line(g, flat(cyan), 0.024, path)
  for (const end of [path[0], path[path.length - 1]]) rod(g, flat(cyan), 0.021, [0, 0, 0.27], end)
  const peak = (2.58 * (n + 2)) / (n + 2 + 0.66 * 2 * PI)
  rod(g, flat(cyan), 0.017, [0, 0, 0.36], [-peak * sin(d), peak * cos(d), 0.36])
  disc(g, flat(cyan), -peak * sin(d), peak * cos(d), 0.37, 0.108, 3).rotation.z = PI / 2 + d
  orb(g, flat(milk), 0, 0, 0.5, 0.083)
  return 'Reflection axis ' + -angle + '° · Lobe exponent ' + n.toFixed(1)
}
export function models({ id, a, b, root }: Study) {
  switch (id) {
    case 23:
      return sculpt(root, a / 100, b / 100)
    case 24:
      return retopo(root, a, b / 100)
    case 25:
      return subdivision(root, a, b / 100)
    case 29:
      return triangulate(root, a / 100, b)
    case 30:
      return shuttle(root, a, b / 100)
    case 31:
      return trims(root, a, b)
    case 32:
      return atlas(root, a, b)
    case 34:
      return reflect(root, a, b / 100)
    default:
      throw Error('Missing model example')
  }
}
