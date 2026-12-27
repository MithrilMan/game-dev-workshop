import type { Study } from '../../worlds/primitives'
import * as T from 'three'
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
  ring,
  stick,
  cuboid,
  line,
  batch,
  glow,
  range,
  min,
  max,
  cos,
  sin,
  tau,
  rand,
  arrow,
  mix,
  gpu,
  plane,
} from './kit'
function perlin(x: number, y: number) {
  const i = Math.floor(x),
    j = Math.floor(y)
  function gradient(u: number, w: number) {
    const angle = tau * rand((i + u) * 37.13 + (j + w) * 71.71 + 0.371)
    return cos(angle) * (x - i - u) + sin(angle) * (y - j - w)
  }
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10)
  return mix(
    mix(gradient(0, 0), gradient(1, 0), fade(x - i)),
    mix(gradient(0, 1), gradient(1, 1), fade(x - i)),
    fade(y - j),
  )
}
function field({ root, a, b }: Study) {
  const rows = Math.floor(b / 2) + 1
  const nodes = range(rows * b).map((i) => {
    const x = ((i % b) / (b - 1)) * 5.5 - 2.75
    const y = (Math.floor(i / b) / (rows - 1)) * 2.5 - 1.25
    const strength = (a * 0.026) / (0.38 + x * x + y * y)
    const velocity = v(1 - y * strength, x * strength)
    const p = v(x, y)
    const arrowLength = (0.35 * 5.5) / b
    const vec = velocity.clone().multiplyScalar(arrowLength)
    vec.clampLength(0.02, arrowLength * 1.65)
    arrow(root, p.clone().addScaledVector(vec, -0.5), p.clone().addScaledVector(vec, 0.5), aqua, 0.01)
    return velocity
  })
  for (let t = 0; t < 6; t++) {
    const p = v(-2.87, -1.06 + t * 0.418, 0.1)
    const trail = [p.clone()]
    for (let i = 0; i < 130; i++) {
      const x = min(b - 1, max(0, ((p.x + 2.75) / 5.5) * (b - 1)))
      const y = min(rows - 1, max(0, ((p.y + 1.25) / 2.5) * (rows - 1)))
      const ix = min(b - 2, Math.floor(x)),
        iy = min(rows - 2, Math.floor(y))
      const row = (j: number) => nodes[ix + j * b].clone().lerp(nodes[ix + 1 + j * b], x - ix)
      p.addScaledVector(row(iy).lerp(row(iy + 1), y - iy), 0.055)
      if (Math.abs(p.x) > 3 || Math.abs(p.y) > 1.49) break
      trail.push(p.clone())
    }
    line(root, trail, 0.015, glow(gold), trail.length)
    sphere(root, trail.at(-1)!, 0.043, glow(snow))
  }
  return b + ' × ' + rows + ' velocity samples · six tracer paths'
}
function curl({ root, a, b }: Study) {
  const scale = a * 0.52
  const flow = (x: number, y: number) => {
    const potential = (u: number, w: number) => perlin(scale * u + 0.731, scale * w + 0.238) / scale
    const h = 0.003
    return v(
      (potential(x, y + h) - potential(x, y - h)) / (2 * h),
      (potential(x - h, y) - potential(x + h, y)) / (2 * h),
    )
  }
  const heads: T.Vector3[] = []
  const lines: T.Vector3[] = []
  const colors: number[] = []
  for (let i = 0; i < 460; i++) {
    const p = v(rand(i * 29.31) * 6 - 3, rand(i * 0.38) * 2.8 - 1.4)
    const color = new T.Color(flow(p.x, p.y).x < 0 ? amber : aqua)
    for (let j = 0; j < b; j++) {
      const mid = p.clone().addScaledVector(flow(p.x, p.y), 0.016)
      const start = p.clone()
      p.addScaledVector(flow(mid.x, mid.y), 0.032)
      if (Math.abs(p.x) > 3.2 || Math.abs(p.y) > 1.55) break
      lines.push(start, p.clone())
      const rgb = color
        .clone()
        .multiplyScalar(0.02 + 0.7 * (j / b) ** 2)
        .toArray()
      colors.push(...rgb, ...rgb)
    }
    heads.push(p)
  }
  const g = new T.BufferGeometry().setFromPoints(lines)
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  root.add(new T.LineSegments(g, new T.LineBasicMaterial({ vertexColors: true })))
  batch(root, heads, 0.017, snow)
  return '460 tracers · ' + b + ' steps · starts left in amber, right in cyan'
}
function terrain({ root, a, b }: Study) {
  for (const sign of [-1, 1]) {
    const n = 76
    const geometry = new T.PlaneGeometry(2.42, 2.4, n, n)
    const pts = geometry.attributes.position
    const colors: number[] = []
    for (let i = 0; i < pts.count; i++) {
      const x = pts.getX(i),
        y = pts.getY(i)
      let z = 0
      for (let j = 0; j < (sign === -1 ? 1 : a); j++) {
        const scale = 1.27 * 2 ** j
        z += perlin(x * scale + 0.54, y * scale + 0.08) * (b * 0.01) ** j * 0.89
      }
      pts.setZ(i, z)
      const color = new T.Color(0x10385d)
        .lerp(new T.Color(aqua), max(0, min(1, 0.46 + z * 0.65)))
        .lerp(new T.Color(snow), max(0, min(1, (z - 0.23) * 3)))
      colors.push(...color.toArray())
    }
    geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    geometry.computeVertexNormals()
    const terrain = mesh(
      root,
      geometry,
      v(sign * 1.53, 0),
      new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 0.7 }),
    )
    terrain.rotation.set(-0.86, 0.11, -0.16)
  }
  return (
    'One octave → ' + a + ' · finest lattice spacing ' + (1 / (1.27 * 2 ** (a - 1))).toFixed(3) + ' units'
  )
}
function voronoi({ root, a, b }: Study) {
  const sites = range(12).map(
    (i) =>
      new T.Vector2(
        -2.25 + (i % 4) * 1.52 + 0.55 * (rand(i) - 0.5),
        Math.floor(i / 4) - 1 + 0.47 * (rand(i * 0.38) - 0.5),
      ),
  )
  sites[5].set(-0.68 + a * 0.008, 0.18 + a * 0.003)
  gpu(
    root,
    `
 uniform vec2 seeds[12];
 uniform float width;
 void main(){
  vec2 p=(st-.5)*vec2(6.6,3.3);
  float nearD=100.,secondD=100.,idx=0.;
  for(int i=0;i<12;i++){
   float d=distance(p,seeds[i]);
   if(d<nearD){secondD=nearD;nearD=d;idx=float(i);}
   else if(d<secondD)secondD=d;
  }
  float seam=secondD-nearD;
  vec3 tile=.33+.2*cos(vec3(2.,.7,-.4)+idx*.38);
  if(idx==5.)tile=vec3(.91,.42,.09);
  vec3 color=tile*(1.-nearD*.55);
  color=mix(vec3(.29,1.,.96),color,smoothstep(.01,width+.023,seam));
  color+=.26*exp(-seam*22.);
  gl_FragColor=vec4(color,1.);
 }`,
    { seeds: { value: sites }, width: { value: b * 0.01 } },
  )
  sites.forEach((s, i) => {
    const p = v(s.x, s.y, 0.08)
    sphere(root, p, 0.092, glow(ink))
    sphere(root, p.clone().add(v(0, 0, 0.071)), 0.05, glow(i === 5 ? gold : snow))
  })
  return '12 sites · F₂ − F₁ near zero along each shared edge'
}
function points({ root, a, b }: Study) {
  const gaps: string[] = []
  for (const side of [-1, 1]) {
    const samples: T.Vector2[] = []
    let gap = Infinity
    let closest: T.Vector2[] = []
    for (let i = 0; i < a; i++) {
      let best = -1,
        point = new T.Vector2(),
        neighbor = point
      for (let j = 0; j < (side < 0 ? 1 : b); j++) {
        const seed = 13.37 * i + 27.1 * j
        const x = rand(seed + 0.223),
          y = rand(seed + 1.03)
        let nearest = 2
        let nearestPoint = point
        for (const s of samples) {
          const u = Math.abs(x - s.x),
            w = Math.abs(y - s.y)
          const distance = min(u, 1 - u) ** 2 + min(w, 1 - w) ** 2
          if (distance < nearest) {
            nearest = distance
            nearestPoint = s
          }
          if (nearest <= best) break
        }
        if (nearest > best) {
          best = nearest
          point = new T.Vector2(x, y)
          neighbor = nearestPoint
        }
      }
      if (i && best < gap) {
        gap = best
        closest = [point, neighbor]
      }
      samples.push(point)
    }
    gaps.push((100 * Math.sqrt(gap)).toFixed(2) + '%')
    const pos = v(side * 1.54)
    cuboid(root, v(pos.x, 0, -0.14), 2.85, 2.85, 0.13, side < 0 ? ocean : violet)
    plane(root, v(pos.x, 0, -0.054), 2.78, 2.78, glow(ink))
    const marker = (p: T.Vector2) => v(pos.x + p.x * 2.7 - 1.35, p.y * 2.7 - 1.35)
    for (const p of closest) ring(root, marker(p).setZ(0.06), 0.074, 0.012, glow(snow))
    batch(root, samples.map(marker), 0.039, side < 0 ? amber : aqua)
  }
  return 'Closest pair · ' + gaps.join(' → ') + ' of tile width'
}
function volume({ root, a, b }: Study) {
  const n = 32,
    bytes = new Uint8Array(n ** 3)
  for (let i = 0; i < bytes.length; i++) {
    const x = ((i % n) - 15.5) / 16,
      y = ((Math.floor(i / n) % n) - 15.5) / 16,
      z = (Math.floor(i / (n * n)) - 15.5) / 16
    const radius = (x: number, y: number, z: number) => Math.sqrt(x * x + y * y + z * z)
    const value = 1 - min(radius(x + 0.34, y - 0.22, z + 0.3), radius(x - 0.31, y + 0.24, z - 0.36))
    bytes[i] = 255 * max(0, value)
  }
  const tex = new T.Data3DTexture(bytes, n, n, n)
  tex.format = T.RedFormat
  tex.minFilter = T.LinearFilter
  tex.magFilter = T.LinearFilter
  tex.needsUpdate = true
  const shader = /*glsl*/ `
  precision highp sampler3D;
  uniform sampler3D density;
  uniform float threshold,z;
  void main(){
   float d=texture(density,vec3(st,z)).r;
   vec3 tint=mix(vec3(.05,.13,.21),vec3(.27,.96,.91),d);
   tint+=vec3(.68,.24,.0)*(1.-smoothstep(.0,.018,abs(d-threshold)));
   if(d<threshold)tint*=.53;
   gl_FragColor=vec4(tint,1.);
  }`
  const u = { density: { value: tex }, threshold: { value: b * 0.01 }, z: { value: (a + 0.5) / 32 } }
  gpu(root, shader, u, 2.43, 2.43, v(1.6))
  const box = new T.Group()
  box.position.set(-1.5, 0, 0)
  box.rotation.set(0.34, -0.53, 0.03)
  root.add(box)
  const edge = 1.86
  for (let i = 0; i < 3; i++)
    for (const p of [-1, 1])
      for (const q of [-1, 1]) {
        const pt = (s: number) =>
          v(p, q, 0)
            .setComponent((i + 1) % 3, p)
            .setComponent((i + 2) % 3, q)
            .setComponent(i, s)
            .multiplyScalar(edge / 2)
        stick(box, pt(-1), pt(1), 0.012, glow(snow))
      }
  gpu(box, shader, u, edge, edge, v(0, 0, edge * ((a + 0.5) / 32 - 0.5)))
  return 'Slice index ' + a + ' · 32 layers · 32,768 voxels'
}
export function sampling(s: Study) {
  switch (s.id) {
    case 175:
      return field(s)
    case 176:
      return curl(s)
    case 177:
      return terrain(s)
    case 178:
      return voronoi(s)
    case 179:
      return points(s)
    default:
      return volume(s)
  }
}
