import * as T from 'three'
import type { Study } from '../../worlds/primitives'
import {
  aqua,
  amber,
  gold,
  ink,
  ocean,
  snow,
  violet,
  v,
  mesh,
  sphere,
  stick,
  ring,
  line,
  glow,
  buffer,
  range,
  cos,
  sin,
  deg,
  texture,
  rand,
  group,
} from './kit'

function cloth({ root, a, b }: Study) {
  const cols = 23,
    rows = 14
  const gap = 0.172
  const n = cols * rows
  const p = range(n).map((i) =>
    v(((i % cols) - 11) * gap, 1.21 - Math.floor(i / cols) * gap, 0.06 * sin(i * 0.27)),
  )
  const previous = p.map((x) => x.clone())
  const fixed = (i: number) => i === 0 || i === cols - 1 || i === 11
  const faces: number[] = [],
    edges: number[][] = []
  for (let i = 0; i < n; i++) {
    const right = i % cols < cols - 1,
      down = i + cols < n
    if (right) edges.push([i, i + 1, gap])
    if (down) edges.push([i, i + cols, gap])
    if (right && down) {
      faces.push(i, i + cols, i + 1, i + 1, i + cols, i + cols + 1)
      edges.push([i, i + cols + 1, gap * Math.SQRT2], [i + 1, i + cols, gap * Math.SQRT2])
    }
  }
  const d = v()
  for (let step = 0; step < 48; step++) {
    for (let i = 0; i < n; i++) {
      if (fixed(i)) continue
      d.subVectors(p[i], previous[i])
      previous[i].copy(p[i])
      p[i].addScaledVector(d, 0.948)
      p[i].y -= 0.003
      p[i].x += a * 0.000043
      p[i].z += 0.003 * sin(6 * p[i].x - step * 0.22) + a * 0.00002
    }
    for (let k = 0; k < b; k++) {
      for (const [i, j, rest] of edges) {
        d.subVectors(p[j], p[i])
        const shift = (1 - rest / d.length()) * (fixed(i) || fixed(j) ? 1 : 0.5)
        if (!fixed(i)) p[i].addScaledVector(d, shift)
        if (!fixed(j)) p[j].addScaledVector(d, -shift)
      }
    }
  }
  stick(root, v(-2.51, 1.26), v(2.51, 1.26), 0.072, ocean)
  for (const i of [0, 11, 22]) sphere(root, p[i], 0.105, gold)
  const geo = buffer(p, faces)
  const colors = p.flatMap((_, i) =>
    new T.Color(
      i % cols < 2 || i % cols >= cols - 2
        ? amber
        : (Math.floor(i / cols) + Math.floor((i % cols) / 3)) % 5 === 0
          ? aqua
          : 0x106b84,
    ).toArray(),
  )
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  mesh(
    root,
    geo,
    v(),
    new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 0.72 }),
  )
  mesh(
    root,
    geo,
    v(0, 0, 0.005),
    new T.MeshBasicMaterial({ wireframe: true, color: ink, opacity: 0.46, transparent: true }),
  )
  const error = Math.max(...edges.map(([i, j, r]) => Math.abs(p[i].distanceTo(p[j]) / r - 1)))
  return '3 pinned points · peak stretch error ' + (100 * error).toFixed(1) + '%'
}
function hair({ root, a, b }: Study) {
  root.scale.setScalar(0.92)
  const guide = (x: number, t: number) =>
    v(
      x * (1.02 + 0.46 * t) + 0.014 * a * t * t + 0.31 * sin(t * 5 + x) * t,
      1.23 - 2.43 * t + 0.23 * x * x * t,
      0.51 * cos(x * 0.86 + t * 4),
    )
  const walk = (x: number) => range(22).map((i) => guide(x, i / 21))
  for (let i = 0; i < 130; i++) {
    const x = (i / 129) * 2 - 1,
      lo = Math.floor(x)
    const path = range(22).map((j) => {
      const t = j / 21
      const pt = guide(lo, t).lerp(guide(lo + 1, t), x - lo)
      pt.x += 0.0033 * b * t * sin(i * 0.911 + j * 0.84)
      pt.y += 0.0013 * b * t * cos(i * 0.72 + j * 0.63)
      pt.z += 0.07 * rand(i) + 0.08 * t * sin(i + j * 0.51)
      return pt
    })
    line(root, path, 0.014, [0x2ba6c8, 0x3784a9, 0x187b8a, 0x64dec6, 0x629bd8][i % 5], 22)
  }
  for (const x of [-1, 0, 1]) {
    const curve = walk(x).map((p) => p.add(v(0, 0, 0.21)))
    line(root, curve, 0.024, glow(gold))
    for (let j = 0; j < 22; j += 7) sphere(root, curve[j], 0.047, glow(snow))
  }
  return '3 guides · 130 generated strands'
}
function cards({ root, a, b }: Study) {
  const map = texture(
    (ctx) => {
      for (let i = 0; i < a; i++) {
        const x = 27 + (201 * (i + 0.35)) / a
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.bezierCurveTo(x + 36, 130, x - 34, 308, x + 27 * rand(i * 6), 412 + 100 * rand(i))
        ctx.lineWidth = 7 + 6 * rand(i)
        ctx.strokeStyle = ['#7df6de', '#65a5d9', '#3a85bf', '#b5ddff'][i % 4]
        ctx.stroke()
      }
    },
    256,
    512,
  )
  const mat = new T.MeshStandardMaterial({ map, alphaTest: 0.39, side: T.DoubleSide })
  for (const x of [-1.56, 1.35]) {
    const lock = group(root, v(x, 0, 0))
    lock.rotation.y = deg * b
    for (let i = 0; i < (x < 0 ? 1 : 7); i++) {
      const g = group(
        lock,
        v(
          i === 0 ? 0 : cos(i * 1.04) * 0.55,
          i === 0 ? 0 : 0.087 * sin(7 * i),
          i === 0 ? 0 : sin(i * 1.04) * 0.43,
        ),
      )
      g.rotation.y = i * 0.45
      g.rotation.z = ((i % 3) - 1) * 0.14
      const geo = new T.PlaneGeometry(1.09, 2.4, 1, 14)
      const pos = geo.attributes.position
      for (let j = 0; j < pos.count; j++) {
        const t = pos.getY(j)
        pos.setXYZ(j, pos.getX(j) * (0.87 + t * 0.1) + 0.19 * sin(t * 2.7), t, 0.18 * cos(2 * t))
      }
      geo.computeVertexNormals()
      mesh(g, geo, v(), mat)
      if (x < 0) {
        for (let k = 0; k < 2; k++)
          line(
            g,
            range(15).map((j) => v().fromBufferAttribute(pos, j * 2 + k)),
            0.011,
            glow(violet),
          )
      }
      stick(g, v(-0.43, 1.2, -0.12), v(0.56, 1.2, -0.12), 0.03, amber)
    }
    const halo = ring(root, v(x, 0, -0.96), 1.33, 0.012, glow(ocean))
    halo.scale.x = 0.94
  }
  return '1 card → 7 cards · ' + a + ' strokes per texture'
}
export function fibres(study: Study) {
  if (study.id === 160) return cloth(study)
  if (study.id === 161) return hair(study)
  return cards(study)
}
