import {
  BufferGeometry,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Quaternion,
  TetrahedronGeometry,
  type Vector3,
} from 'three'
import { cuboid, deg, group, mesh, plane, rand, tau, texture, v, type Holder } from './kit'

// Each band is a height, radius and glaze color. Matching cut angles keep
// neighboring sectors together before launch.
const profile = [
  [0, 0.28, 0x542522],
  [0.06, 0.32, 0xc66338],
  [0.1, 0.29, 0x7d2820],
  [0.16, 0.33, 0xce592c],
  [0.33, 0.47, 0xdf6835],
  [0.52, 0.535, 0xf5a445],
  [0.57, 0.54, 0x153753],
  [0.63, 0.55, 0x1d7f8e],
  [0.76, 0.55, 0x123959],
  [0.82, 0.54, 0xffbb60],
  [0.87, 0.53, 0xe06f38],
  [1.02, 0.475, 0xd8602f],
  [1.16, 0.32, 0xba432b],
  [1.22, 0.264, 0x913022],
  [1.29, 0.264, 0x1d5165],
  [1.31, 0.33, 0xd77831],
  [1.38, 0.33, 0xfab74a],
  [1.415, 0.31, 0xb35c2e],
]
function pottery(section: number, sector: number) {
  const points: number[] = [],
    colors: number[] = []
  const start = [0, 5, 11][section],
    end = [5, 11, profile.length - 1][section]
  const cut = (j: number, k: number) => (tau * (k + (rand(19 * j + 7 * (k % 6) + 0.52) - 0.5) * 0.37)) / 6
  function point(j: number, u: number, inside: boolean) {
    const [height, r] = profile[j]
    const radius = inside ? r - 0.048 : r
    const a = cut(j, sector) * (1 - u) + cut(j, sector + 1) * u
    return v(Math.sin(a) * radius, height, Math.cos(a) * radius)
  }
  function quad(a: Vector3, b: Vector3, c: Vector3, d: Vector3, paint: number) {
    const color = new Color(paint)
    for (const p of [a, b, c, a, c, d]) {
      points.push(p.x, p.y, p.z)
      colors.push(color.r, color.g, color.b)
    }
  }
  for (let j = start; j < end; j++) {
    for (let i = 0; i < 6; i++) {
      const u = i / 6,
        r = (i + 1) / 6
      const color = j === 7 && (i === 1 || i === 4) ? 0xffc15e : profile[j][2]
      for (const inside of [false, true])
        quad(
          point(j, u, inside),
          point(j, r, inside),
          point(j + 1, r, inside),
          point(j + 1, u, inside),
          inside ? 0x9c422b : color,
        )
      for (const k of [start, end])
        if (j === start)
          quad(point(k, u, false), point(k, r, false), point(k, r, true), point(k, u, true), 0xffbd81)
    }
    for (const u of [0, 1])
      quad(point(j, u, true), point(j, u, false), point(j + 1, u, false), point(j + 1, u, true), 0xfba472)
  }
  const shape = new BufferGeometry()
  shape.setAttribute('position', new Float32BufferAttribute(points, 3))
  shape.setAttribute('color', new Float32BufferAttribute(colors, 3))
  shape.computeVertexNormals()
  shape.computeBoundingBox()
  const center = shape.boundingBox!.getCenter(v())
  shape.translate(-center.x, -center.y, -center.z)
  return { shape, center }
}

export function potteryYard(root: Holder) {
  const yard = group(root, v(0, -0.7))
  yard.rotation.x = 0.36
  for (let row = 0; row < 8; row++) {
    for (let i = 0; i < 12; i++) {
      const shade = [0x343448, 0x39374c, 0x313247, 0x3c394f][Math.floor(4 * rand(i + row * 12))]
      cuboid(
        yard,
        v((i - 5.75 + (row % 2) * 0.5) * 0.74, -0.08, (row - 3.5) * 0.69),
        0.726,
        0.16,
        0.677,
        shade,
      )
    }
  }
  const compass = texture(
    (ctx) => {
      ctx.translate(128, 128)
      ctx.strokeStyle = '#ffe3a3'
      ctx.fillStyle = '#ffcd75'
      for (const r of [88, 115]) {
        ctx.lineWidth = r === 88 ? 4 : 8
        ctx.beginPath()
        ctx.arc(0, 0, r, 0, tau)
        ctx.stroke()
      }
      for (let i = 0; i < 16; i++) {
        ctx.fillRect(-3, -107, 6, i % 4 ? 11 : 35)
        ctx.rotate(tau / 16)
      }
    },
    256,
    256,
  )
  plane(
    yard,
    v(0, 0.003, 0),
    1.32,
    1.32,
    new MeshBasicMaterial({ map: compass, transparent: true, opacity: 0.8, depthWrite: false }),
  ).rotation.x = -Math.PI / 2
  const shade = new MeshBasicMaterial({
    transparent: true,
    depthWrite: false,
    map: texture(
      (ctx) => {
        const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
        g.addColorStop(0, '#10051ae0')
        g.addColorStop(1, '#10051a00')
        ctx.fillStyle = g
        ctx.fillRect(0, 0, 128, 128)
      },
      128,
      128,
    ),
  })
  const glaze = new MeshStandardMaterial({ vertexColors: true, side: DoubleSide, roughness: 0.55 })
  const up = v(0, 1)
  const pieces = Array.from({ length: 96 }, (_, i) => {
    const chip = i >= 18
    const direction = (((i % 6) + 0.5) * tau) / 6
    const { shape, center } = chip
      ? {
          shape: new TetrahedronGeometry(0.021 + 0.044 * rand(i * 3.1)),
          center: v(0.26 * Math.cos(i), 0.58 + 0.32 * rand(i), 0.26 * Math.sin(i)),
        }
      : pottery(Math.floor(i / 6), i % 6)
    const body = mesh(yard, shape, center, chip ? (i % 2 ? 0xffba57 : 0xd85435) : glaze)
    const shadow = plane(yard, v(0, 0.006, 0), 1, 1, shade)
    shadow.rotation.x = -Math.PI / 2
    const rest = new Quaternion().setFromUnitVectors(v(Math.sin(direction), 0, Math.cos(direction)), up)
    const verts = shape.attributes.position
    const q = v()
    function lift(rotation: Quaternion) {
      let low = 0
      for (let j = 0; j < verts.count; j++)
        low = Math.min(low, q.fromBufferAttribute(verts, j).applyQuaternion(rotation).y)
      return -low
    }
    const base = lift(rest)
    const angle = chip ? i * 2.4 : direction + (rand(i + 0.32) - 0.5) * 0.48
    const speed = chip ? 3.7 + 1.24 * rand(i + 0.13) : 2.32 + 1.32 * rand(i * 3.7)
    const fraction = chip ? 0.15 + 0.85 * rand(i * 2.3) : 0.35 + 0.59 * rand(i + 0.23)
    const life = chip ? 0.82 + 0.73 * rand(i * 2.7) : Infinity
    return (time: number, cone: number) => {
      body.visible = shadow.visible = chip ? time > 0 && time < life : true
      if (!body.visible) return 0
      const theta = cone * deg * fraction
      const vy = speed * Math.cos(theta),
        horizontal = speed * Math.sin(theta)
      const end = (vy + Math.sqrt(vy * vy + 19.6 * (center.y - base))) / 9.8
      const t = Math.min(time, end),
        travel = horizontal * t
      body.quaternion.identity().slerp(rest, t / end)
      body.rotateOnWorldAxis(up, t * (chip ? 19 : 3) * (i % 2 ? 1 : -1))
      const y = Math.max(lift(body.quaternion), center.y + vy * t - 4.9 * t * t)
      body.position.set(center.x + Math.sin(angle) * travel, y, center.z + Math.cos(angle) * travel)
      shadow.position.set(body.position.x, 0.006, body.position.z)
      shadow.scale.setScalar((chip ? 0.18 : 0.96) / (1 + y * 0.85))
      return time >= end ? 2 : 1
    }
  })
  return (ms: number, cone: number) => {
    let settled = 0,
      chips = 0
    pieces.forEach((move, i) => {
      const state = move(ms / 1000, cone)
      if (state === 2) settled++
      if (i >= 18 && state) chips++
    })
    if (ms === 0) return 'One vase · 18 fitted pieces'
    return '18 large pieces · ' + chips + ' small chips · ' + settled + ' on the ground'
  }
}
