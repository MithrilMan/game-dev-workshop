import type { Study } from '../../worlds/primitives'
import * as T from 'three'
import {
  aqua,
  amber,
  gold,
  ink,
  ocean,
  violet,
  coral,
  v,
  mesh,
  sphere,
  cuboid,
  line,
  batch,
  glow,
  range,
  min,
  cos,
  sin,
  rand,
  deg,
  group,
  arrow,
  buffer,
} from './kit'
import type { Holder } from './kit'
function crate(root: Holder, color: number) {
  const g = group(root)
  cuboid(g, v(), 1.1, 1.08, 0.72, color)
  for (const s of [-1, 1]) {
    cuboid(g, v(s * 0.46, 0, 0.37), 0.132, 1.08, 0.11, ink)
    cuboid(g, v(0, s * 0.46, 0.37), 1.1, 0.132, 0.11, ink)
    cuboid(g, v(0, 0, 0.38), 1.28, 0.092, 0.093, amber).rotation.z = s * 0.753
  }
  sphere(g, v(0.454, 0.454, 0.48), 0.08, glow(aqua))
  return g
}
function impulse({ root, a, b }: Study) {
  const offset = 0.01 * a,
    dt = b * 0.001
  const base = v(-1.57, 0.82)
  const speed = 4.5
  const angularSpeed = (-offset * speed * 12) / (1.1 ** 2 + 1.08 ** 2)
  const path = (t: number) => base.clone().add(v(t * speed, -0.5 * 5.2 * t * t))
  const ghost = crate(root, 0x29354a)
  ghost.position.copy(base)
  ghost.position.z = -1.24
  const body = crate(root, 0x386f9c)
  body.position.copy(path(dt))
  body.rotation.z = angularSpeed * dt
  sphere(body, v(0, 0, 0.52), 0.06, glow(gold))
  const origin = base.clone().add(v(-0.58, offset, 0.62))
  arrow(root, origin.clone().add(v(-0.94)), origin, coral, 0.042)
  batch(
    root,
    range(28).map((i) => path((i * 0.74) / 27).add(v(0, 0, 0.59))),
    0.018,
    gold,
  )
  if (b > 0) {
    const marks = range(42).map((i) => {
      const t = (i * dt) / 41
      return v(0.454, 0.454, 0.58)
        .applyAxisAngle(v(0, 0, 1), angularSpeed * t)
        .add(path(t))
    })
    line(root, marks, 0.014, glow(aqua), 50)
  }
  return 'Center · ' + speed.toFixed(1) + ' m/s across · spin ' + angularSpeed.toFixed(2) + ' rad/s'
}
function rubble({ root, a, b }: Study) {
  cuboid(root, v(0, -1.34), 6.59, 0.34, 2.1, ocean)
  for (let i = 0; i < 34; i++) {
    const h = rand(i) * 0.77
    cuboid(root, v(-3.2 + i * 0.2, h * 0.5 - 1.18, -0.78), 0.18, h + 0.018, 0.31, 0x234163)
  }
  const t = a * 0.001
  let active = 0,
    settled = 0
  const chunks = new T.DodecahedronGeometry(1, 0)
  const bits = new T.TetrahedronGeometry(1)
  for (let i = 0; i < 95; i++) {
    const small = i >= 17
    if (small && t > 0.68 + rand(i * 2.7) * 0.91) continue
    const r = small ? 0.026 + rand(i) * 0.037 : 0.085 + rand(i) * 0.12
    const theta = (rand(i * 0.29) - 0.5) * 2 * b * deg
    const speed = small ? 4.8 + rand(i * 3.13) * 1.78 : 2.55 + rand(i * 3.13) * 2.1
    const y = cos(theta) * speed
    const endTime = (y + Math.sqrt(y * y + 19.6 * (0.34 - r))) / 9.8
    const age = min(t, endTime)
    const p = v(
      (rand(i * 0.16) - 0.5) * 0.4 + sin(theta) * speed * age,
      -0.83 + y * age - 4.9 * age * age,
      (rand(i * 0.26) - 0.5) * 1.25,
    )
    const model = mesh(root, small ? bits : chunks, p, small ? amber : i % 2 ? aqua : violet)
    model.scale.set(r * (0.8 + rand(i)), r, r)
    model.rotation.set(age * 4 * (1 + rand(5 * i)), theta, age * 8 * rand(i))
    active++
    if (t >= endTime) settled++
  }
  return active + ' surviving pieces · ' + settled + ' settled'
}
function grass({ root, a, b }: Study) {
  cuboid(root, v(0, -1.39), 6.1, 0.32, 1.56, 0x243b51)
  const shader = new T.ShaderMaterial({
    uniforms: { phase: { value: a * deg }, amount: { value: b * 0.01 } },
    vertexShader: `
  uniform float phase,amount;
  attribute float weight;
  varying float t;
  void main(){
   vec4 p=modelMatrix*vec4(position,1.);
   t=weight;
   float gust=sin(phase+p.x*1.35+.47*p.z);
   p.x+=.82*amount*weight*weight*gust;
   p.y-=.3*amount*weight*weight*abs(gust);
   gl_Position=projectionMatrix*viewMatrix*p;
  }
  `,
    fragmentShader: `
   varying float t;
   void main(){
    gl_FragColor=vec4(mix(vec3(.015,.16,.28),vec3(.39,.98,.69),t),1.);
   }
  `,
    side: T.DoubleSide,
  })
  const markers: T.Vector3[] = []
  const vertices: T.Vector3[] = [],
    faces: number[] = [],
    weights: number[] = []
  for (let i = 0; i < 45; i++) {
    const x = ((i % 15) - 7) * 0.33,
      z = Math.floor(i / 15) * 0.29 - 0.31
    const h = 1.09 + 1.41 * rand(i * 0.48)
    const tilt = 0.39 * (rand(i * 0.82) - 0.5)
    for (let j = 0; j <= 9; j++) {
      const t = j / 9
      const c = x + tilt * t
      const w = 0.083 * (1 - 0.98 * t)
      const start = vertices.length
      vertices.push(v(c - w, -1.22 + t * h, z), v(c + w, -1.22 + t * h, z))
      weights.push(t, t)
      if (j) faces.push(start - 2, start - 1, start, start - 1, start + 1, start)
      if (j === 9 && i >= 30) markers.push(v(c, -1.22 + h, z + 0.067))
    }
  }
  const g = buffer(vertices, faces)
  g.setAttribute('weight', new T.Float32BufferAttribute(weights, 1))
  mesh(root, g, v(), shader)
  batch(root, markers, 0.035, coral)
  return '45 blades · 900 vertices · red dots mark the front row at rest'
}
export function dynamics(s: Study) {
  if (s.id === 192) return impulse(s)
  if (s.id === 193) return rubble(s)
  return grass(s)
}
