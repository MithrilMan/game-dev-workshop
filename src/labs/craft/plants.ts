import * as T from 'three'
import { random } from '../../worlds/primitives'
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
  mix,
  coral,
  gold,
  ink,
  milk,
  canvas,
  material,
  line,
} from './kit'
const smooth = (t: number) => t * t * (3 - 2 * t)
const lerp = (a: number, b: number, t: number) => a + t * (b - a)
function patch(x: number, y: number) {
  const i = Math.floor(x),
    j = Math.floor(y),
    u = smooth(x - i),
    v = smooth(y - j)
  const at = (a: number, b: number) => random(i + a + 127 * (j + b))
  return lerp(lerp(at(0, 0), at(1, 0), u), lerp(at(0, 1), at(1, 1), u), v)
}

export function meadow(root: T.Group, id: number, a: number, b: number) {
  const g = nest(root, 0, id === 73 ? -0.26 : -0.43)
  // Leave room for the influence ring and the tips at full deflection.
  g.scale.setScalar(id === 67 ? 0.88 : 0.9)
  g.rotation.x = id === 73 ? 0.78 : id === 67 ? 0.68 : 0.43
  const zSpan = id === 73 ? 3.47 : 2.41
  box(g, 0x263957, 0, -0.157, 0, 5.74, 0.34, zSpan + 0.17, 0.089)
  box(g, 0x3e7661, 0, 0.01, 0, 5.65, 0.098, zSpan + 0.11, 0.04)
  const vertices: number[] = [],
    colors: number[] = [],
    indices: number[] = []
  const walker = a * 0.019,
    reach = 0.38 + b * 0.012
  let bent = 0
  for (let i = 0; i < 580; i++) {
    const x = (random(1 + i) - 0.5) * 5.48,
      z = (random(i + 414) - 0.5) * zSpan
    const h = (0.69 + 0.61 * random(i + 870)) * (id === 73 ? 0.56 : 1)
    const d = Math.hypot(x - walker, z)
    const contact = Math.max(0, 1 - d / reach)
    const influence = id === 67 ? smooth(contact) : 0
    if (influence > 0) bent++
    const dx =
      id === 66
        ? 0.83 * b * 0.01 * sin(x * 1.17 + z * 1.6 + a * turn)
        : (0.98 * influence * (x - walker)) / Math.max(d, 0.001)
    const dz = id === 67 ? (0.85 * influence * z) / Math.max(d, 0.001) : 0
    const brightness = 0.77 + 0.23 * random(i + 727)
    const tint =
      id === 73 ? a * 0.01 * smooth(patch(x * b * 0.43 + 7, z * b * 0.61 + 9)) : 0.17 * random(i + 252)
    const tip = new T.Color(mix(0x71edb0, 0xff9637, tint)),
      base = new T.Color(mix(0x0e5056, 0x995329, tint))
    for (let k = 0; k <= 5; k++) {
      const t = k * 0.2
      const c = base.clone().lerp(tip, t).multiplyScalar(brightness)
      const v = vertices.length / 3,
        lean = t * t
      for (const s of [-1, 1]) {
        vertices.push(
          x + lean * dx + s * 0.058 * (1 - t * t) + t * (random(i + 20) - 0.5) * 0.24,
          0.024 + h * t * (1 - 0.79 * influence * t - 0.21 * Math.abs(dx) * t),
          z + lean * dz + s * 0.035 * (1 - t),
        )
        colors.push(...c.toArray())
      }
      if (k) indices.push(v - 2, v - 1, v, v, v - 1, v + 1)
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.setIndex(indices)
  shape(g, geo, new T.MeshBasicMaterial({ side: T.DoubleSide, vertexColors: true }))
  if (id === 67) {
    const hero = nest(g, walker, 0)
    tube(hero, coral, 0, 0.64, 0, 0.31, 0.36, 1.05, 9)
    orb(hero, gold, 0, 1.24, 0, 0.39)
    box(hero, ink, 0, 1.25, 0.285, 0.62, 0.2, 0.26, 0.055)
    for (const s of [-1, 1]) orb(hero, flat(milk), 0.11 * s, 1.29, 0.418, 0.045)
    const boundary = flat(gold)
    boundary.depthTest = false
    boundary.depthWrite = false
    const ring = shape(g, new T.RingGeometry(reach - 0.018, reach + 0.018, 64), boundary, walker, 0.06, 0)
    ring.rotation.x = PI / 2
    ring.renderOrder = 1
    hero.renderOrder = 2
    return bent + ' roots inside the gold circle'
  }
  if (id === 66) {
    for (let j = 0; j < 7; j++) {
      const x = (j - 3) * 0.74
      const w = sin(1.17 * x + a * turn) * b * 0.01
      if (Math.abs(w) < 0.08) continue
      const to = x + 0.43 * w
      rod(g, flat(gold), 0.018, [x, 1.98, 0], [to, 1.98, 0])
      disc(g, flat(gold), to, 1.98, 0.02, 0.078, 3).rotation.z = w > 0 ? 0 : PI
    }
    return 'Gold arrows · Wind at the center row'
  }
  return '580 fixed blades · ' + a + '% color variation'
}

function pine(g: T.Group, x: number, z: number, s: number) {
  const t = nest(g, x, 0, z)
  t.scale.setScalar(s)
  tube(t, 0x9f5938, 0, 0.3, 0, 0.087, 0.126, 0.59, 7)
  for (let j = 0; j < 3; j++)
    tube(t, [0x097273, 0x1d9877, 0x4ab982][j], 0, 0.56 + j * 0.29, 0, 0.012, 0.48 - 0.075 * j, 0.75, 7)
  return t
}
export function forest(root: T.Group, seed: number, gap: number) {
  const g = nest(root, 0, -0.27)
  g.scale.setScalar(0.94)
  g.rotation.x = 0.91
  box(g, 0x2d8469, 0, -0.151, 0, 5.78, 0.31, 3.04, 0.082)
  const path = (x: number) => 0.63 * sin(x * 1.65)
  const trail = Array.from({ length: 60 }, (_, i) => [
    -2.8 + (5.6 * i) / 59,
    0.012,
    path(-2.8 + (5.6 * i) / 59),
  ])
  line(g, flat(0xffcd86), 0.114, trail)
  const buffer = 0.17 + gap * 0.81
  const segments = trail.slice(1).map(([x, , z], index) => {
    const [sx, , sz] = trail[index]
    return new T.Line3(new T.Vector3(sx, 0, sz), new T.Vector3(x, 0, z))
  })
  const closest = new T.Vector3()
  const rejected: number[] = []
  let placed = 0
  for (let j = 0; j < 121; j++) {
    const i = seed * 323 + j
    const x = (random(i) - 0.5) * 5.31,
      z = (random(i + 125) - 0.5) * 2.8
    const candidate = new T.Vector3(x, 0, z)
    if (
      segments.some(
        (segment) =>
          segment.closestPointToPoint(candidate, true, closest).distanceToSquared(candidate) <
          buffer * buffer,
      )
    ) {
      for (const sign of [-1, 1])
        rejected.push(x - 0.044, 0.135, z + sign * 0.044, x + 0.044, 0.135, z - sign * 0.044)
      continue
    }
    pine(g, x, z, 0.19 + random(i + 212) * 0.57)
    placed++
  }
  const marks = new T.BufferGeometry()
  marks.setAttribute('position', new T.Float32BufferAttribute(rejected, 3))
  g.add(new T.LineSegments(marks, new T.LineBasicMaterial({ color: 0x7f2239 })))
  for (const s of [-1, 1]) {
    const gate = nest(g, 2.7 * s, 0, path(2.7 * s))
    shape(gate, new T.OctahedronGeometry(0.15), flat(gold), 0, 0.41, 0)
    tube(gate, ink, 0, 0.17, 0, 0.04, 0.05, 0.33)
  }
  return placed + ' pines · ' + (121 - placed) + ' rejected positions'
}
export function impostor(root: T.Group, angle: number, amount: number) {
  const ornaments = Array.from({ length: 4 }, (_, i) => {
    const t = PI * i * 0.5 + 0.74
    return { x: 0.37 * sin(t), y: 0.89 + 0.12 * i, z: 0.37 * cos(t) }
  })
  const card = canvas(
    (ctx) => {
      // Draw the same dimensions and visible ornaments from a fixed front view.
      ctx.setTransform(224, 0, 0, -224, 160, 512)
      ctx.fillStyle = '#885239'
      ctx.fillRect(-0.15, 0, 0.3, 0.71)
      for (let i = 0; i < 3; i++) {
        const y = (0.185 + 0.29 * i) * 1.37
        const width = (0.48 - 0.075 * i) * 1.37
        for (const s of [-1, 1]) {
          ctx.beginPath()
          ctx.moveTo(0, y)
          ctx.lineTo(s * width, y)
          ctx.lineTo(0, y + 0.75 * 1.37)
          ctx.closePath()
          ctx.fillStyle = s < 0 ? ['#0b5b67', '#068675', '#20a772'][i] : ['#0e4547', '#005354', '#078469'][i]
          ctx.fill()
        }
      }
      for (const { x, y, z } of ornaments) {
        if (z < 0) continue
        ctx.fillStyle = '#ffc15d'
        ctx.beginPath()
        ctx.arc(x, y, 0.089, 0, 2 * PI)
        ctx.fill()
      }
    },
    320,
    512,
  )
  for (const s of [-1, 1]) {
    const slot = nest(root, s * 1.46, -1.15)
    const spin = nest(slot)
    spin.rotation.y = angle * turn
    tube(slot, 0x314969, 0, -0.08, 0, 0.93, 1.05, 0.19, 32)
    if (s < 0) {
      pine(spin, 0, 0, 1.37)
      for (const { x, y, z } of ornaments) orb(spin, gold, x, y, z, 0.089)
    } else {
      surface(spin, material(card, 0.45), 0, 256 / 224, 0, 320 / 224, 512 / 224).rotation.y =
        -angle * amount * turn
    }
    rod(spin, flat(coral), 0.041, [0, -0.075, 0], [0, -0.075, 1.21])
  }
  return 'Faceted mesh · ' + Math.round(Math.abs(angle) * (1 - amount)) + '° card error'
}
export function pivots(root: T.Group, phase: number, strength: number) {
  const tree = nest(root, 0, 0.05)
  tree.scale.setScalar(0.91)
  tube(tree, 0x93553e, 0, -0.07, 0, 0.125, 0.246, 2.62, 12)
  const shader = new T.ShaderMaterial({
    uniforms: { phase: { value: phase * turn }, strength: { value: strength } },
    vertexShader: `
    attribute vec3 pivot;
    attribute float angleSeed;
    uniform float phase,strength;
    varying float shade;
    void main(){
      float t=sin(phase+angleSeed)*strength*.29;
      vec3 p=position-pivot;
      mat2 spin=mat2(cos(t),sin(t),-sin(t),cos(t));
      p.xy=spin*p.xy;
      vec3 n=vec3(spin*normal.xy,normal.z);
      shade=.28+.64*max(0.,dot(n,normalize(vec3(-.2,.7,1.))));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p+pivot,1.);
    }`,
    fragmentShader: `
    varying float shade;
    void main(){
      gl_FragColor=vec4(vec3(.084,.86,.54)*shade,1.);
      #include <colorspace_fragment>
    }`,
  })
  for (let j = 0; j < 3; j++)
    for (const sign of [-1, 1]) {
      const h = -0.72 + j * 0.72,
        seed = j * 1.2 + sign * 1.7
      const start = [sign * 0.14, h, 0.2],
        arm = 1.99 - 0.29 * j
      const twig = nest(tree, start[0], h, start[2])
      twig.rotation.z = sin(phase * turn + seed) * strength * 0.29
      rod(twig, 0x9b682a, 0.058, [0, 0, 0], [sign * (arm + 0.27), 0.07, 0])
      orb(tree, flat(gold), start[0], h, 0.37, 0.11)
      for (let i = 0; i < 6; i++)
        for (const tip of [-1, 1]) {
          const geometry = new T.OctahedronGeometry(1, 0)
          geometry.scale(0.391, 0.123, 0.16).rotateZ(sign * tip * 0.62)
          geometry.translate(start[0] + sign * (0.39 + (i * arm) / 6), h + tip * 0.18 + 0.049, 0.21)
          const v = geometry.getAttribute('position').count
          geometry.setAttribute(
            'pivot',
            new T.Float32BufferAttribute(Array.from({ length: v }, () => start).flat(), 3),
          )
          geometry.setAttribute('angleSeed', new T.Float32BufferAttribute(new Float32Array(v).fill(seed), 1))
          shape(tree, geometry, shader).frustumCulled = false
        }
    }
  return 'Six fixed pivots · 72 leaves'
}
