import * as T from 'three'
import { block, type Study } from '../../worlds/primitives'
export const cyan = 0x44ded9,
  gold = 0xffac47,
  coral = 0xf76070,
  steel = 0x425475,
  navy = 0x202e51
export const v = (x: number, y: number, z = 0) => new T.Vector3(x, y, z)
export function line(root: T.Group, pts: T.Vector3[], color: number, width = 0.014) {
  const material = new T.MeshBasicMaterial({ color })
  const geo = new T.TubeGeometry(chain(pts), Math.max(1, pts.length - 1) * 5, width, 6, false)
  root.add(new T.Mesh(geo, material))
}
function chain(pts: T.Vector3[]) {
  const curve = new T.CurvePath<T.Vector3>()
  for (let i = 1; i < pts.length; i++) curve.add(new T.LineCurve3(pts[i - 1], pts[i]))
  return curve
}
export function ball(root: T.Group, pos: T.Vector3, r: number, color: number, lit = false) {
  const mesh = new T.Mesh(
    new T.SphereGeometry(r, 28, 18),
    lit ? new T.MeshStandardMaterial({ color }) : new T.MeshBasicMaterial({ color }),
  )
  mesh.position.copy(pos)
  root.add(mesh)
  return mesh
}
export function border(root: T.Group, w: number, h: number, x: number, y: number, color: number, z = 0) {
  const geo = new T.PlaneGeometry(w, h)
  const outline = new T.LineSegments(new T.EdgesGeometry(geo), new T.LineBasicMaterial({ color }))
  outline.position.set(x, y, z)
  root.add(outline)
  geo.dispose()
}
export function inspect({ root, id, a, b }: Study) {
  if (id === 246) {
    root.rotation.x = 0.39
    root.rotation.y = -0.09
    block(root, 6, 0.1, 3.8, 0, -0.66, 0, navy)
    for (let i = -3; i <= 3; i++) {
      const x = i * (0.37 + 0.005 * b),
        z = Math.cos(i * 1.1) * 0.52
      const tower = new T.Mesh(
        new T.CylinderGeometry(0.14, 0.26, 0.88, 10),
        new T.MeshStandardMaterial({ color: 0x9fabc3 }),
      )
      tower.position.set(x, -0.17, z)
      root.add(tower)
      ball(root, v(x, 0.38, z), 0.19, steel, true)
    }
    for (let i = 0; i < a; i++) {
      const x = 2.3 * Math.sin(i * 2.4),
        color = [cyan, coral, gold][i % 3]
      const light = new T.PointLight(color, 6, 2.4)
      light.position.set(x, 0.94, 0.3 + 0.72 * Math.sin(i))
      root.add(light)
      ball(root, light.position, 0.076, color)
    }
    return '7 columns × ' + a + (a === 1 ? ' light · ' : ' lights · ') + 7 * a + ' candidate pairs'
  }
  if (id === 247) {
    // Encode the visible hemisphere once for both the inspection and lighting passes.
    const size = 256
    const pixels = new Uint8Array(size * size * 4)
    for (let j = 0; j < size; j++)
      for (let i = 0; i < size; i++) {
        const x = (2 * i + 1) / size - 1,
          y = (2 * j + 1) / size - 1
        const z2 = 1 - x * x - y * y
        if (z2 >= 0)
          pixels.set([127.5 * (1 + x), 127.5 * (1 + y), 127.5 * (1 + Math.sqrt(z2)), 255], 4 * (i + j * size))
      }
    const buffer = new T.DataTexture(pixels, size, size)
    buffer.needsUpdate = true
    for (const sign of [-1, 1]) {
      const shader = new T.ShaderMaterial({
        uniforms: {
          normals: { value: buffer },
          lights: { value: a },
          shift: { value: b * 0.04 - 2 },
          raw: { value: sign < 0 },
        },
        vertexShader:
          'varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: `varying vec2 p;uniform sampler2D normals;uniform float lights,shift;uniform bool raw;
     void main(){
     vec4 stored=texture2D(normals,p);
     if(stored.a<.5)discard;
     vec3 normal=normalize(stored.rgb*2.-1.),color=vec3(.03,.07,.15);
     for(int i=0;i<6;i++){
      if(float(i)>=lights)break;
      float w=float(i)*2.399+shift;
      vec3 direction=normalize(vec3(cos(w),sin(w),.38));
      vec3 tint=.5+.5*cos(vec3(0.,2.,4.)+float(i)*2.);
      color+=tint*pow(max(0.,dot(normal,direction)),3.);
     }
     gl_FragColor=vec4(raw?normal*.5+.5:color,1.);}`,
      })
      const sphere = new T.Mesh(new T.PlaneGeometry(2.22, 2.22), shader)
      sphere.position.x = sign * 1.55
      root.add(sphere)
    }
    return 'Normal buffer / Accumulated lights × ' + a
  }
  if (id === 248) {
    let active = 0
    const radius = 0.23 + b * 0.012
    for (let j = 0; j < a; j++) {
      const start = j / a,
        end = (j + 1) / a,
        x = -2.7 + 5.4 * start,
        w = 5.4 / a
      const wide = 0.21 + 1.25 * end
      for (let i = 0; i < 8; i++) {
        const y = ((i - 4) * wide) / 4,
          h = wide / 4
        const hit =
          Math.hypot(Math.max(0, x - 0.89, 0.89 - x - w), Math.max(0, y - 0.12, 0.12 - y - h)) <= radius
        if (hit) active++
        block(root, w - 0.02, h - 0.02, 0.055, x + w / 2, y + h / 2, 0, hit ? 0x087c89 : navy)
      }
    }
    line(
      root,
      Array.from({ length: 49 }, (_, i) =>
        v(0.89 + radius * Math.cos((i * Math.PI) / 24), 0.12 + radius * Math.sin((i * Math.PI) / 24), 0.1),
      ),
      gold,
      0.022,
    )
    ball(root, v(0.89, 0.12, 0.1), 0.075, gold)
    return active + ' of ' + 8 * a + ' cells include this light'
  }
  if (id === 250) {
    const mirrors = [
      [-1.42, 0.84, 0.54],
      [0.32, 0.19, 0.68],
      [1.84, -0.81, 0.49],
      [-0.81, -0.99, 0.37],
    ]
    const spheres = mirrors.map(([x, y, r]) => {
      ball(root, v(x, y), r, 0x307487, true)
      return new T.Sphere(v(x, y), r)
    })
    const walls = [
      new T.Plane(v(1, 0), 3),
      new T.Plane(v(-1, 0), 3),
      new T.Plane(v(0, -1), 1.46),
      new T.Plane(v(0, 1), 1.46),
    ]
    border(root, 6, 2.92, 0, 0, 0xa7bbe3)
    const start = v(-2.87, -0.25)
    ball(root, start, 0.073, gold)
    const ray = new T.Ray(start, v(Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)))
    let hits = 0
    for (let i = 0; i <= b; i++) {
      let dist = Infinity,
        normal = v(0, 1)
      function consider(pos: T.Vector3 | null, n: T.Vector3) {
        if (!pos) return
        const d = pos.distanceTo(ray.origin)
        if (d < dist && d > 0.0001) {
          dist = d
          normal = n
        }
      }
      for (const sphere of spheres) {
        const p = ray.intersectSphere(sphere, v(0, 0))
        if (p) consider(p, p.clone().sub(sphere.center).normalize())
      }
      for (const plane of walls) consider(ray.intersectPlane(plane, v(0, 0)), plane.normal)
      if (!Number.isFinite(dist)) break
      const hit = ray.at(dist, v(0, 0))
      line(root, [ray.origin.clone(), hit], gold, 0.021)
      ball(root, hit, 0.047, 0xffeee0)
      line(root, [hit, hit.clone().addScaledVector(normal, 0.25)], cyan, 0.012)
      ray.direction.reflect(normal)
      ray.origin.copy(hit).addScaledVector(ray.direction, 0.001)
      hits++
    }
    return 'Intersections ' + hits + ' · Gold path / Cyan normals'
  }
  if (id === 251) {
    let hit = 0
    for (let i = 0; i < 60; i++) {
      const h = (i > 23 && i < 28 ? 2.08 : i > 42 && i < 52 ? 1.18 : 0.57) + 0.1 * Math.cos(i * 0.83)
      block(root, 0.102, h, 0.12, -2.95 + i * 0.1, -1.47 + h / 2, -0.12, steel)
    }
    const pos = (i: number) => v(-2.9 + (5.8 * i) / b, 1.27 - ((0.62 + a * 0.021) * i) / b, 0.12)
    line(root, [pos(0), pos(b)], gold)
    for (let i = 0; i <= b; i++) {
      const pt = pos(i),
        k = Math.min(59, Math.floor((pt.x + 3) * 10))
      const y = -1.47 + (k > 23 && k < 28 ? 2.08 : k > 42 && k < 52 ? 1.18 : 0.57) + 0.1 * Math.cos(k * 0.83)
      const crossed = pt.y < y && pt.y > y - 0.36
      if (!hit && crossed) hit = i
      ball(root, pt, hit === i && hit ? 0.105 : 0.052, hit === i && hit ? coral : hit ? steel : cyan)
    }
    return hit ? 'First accepted hit · step ' + hit : 'No sample inside the surface band'
  }
  const body = new T.Group()
  root.add(body)
  body.rotation.set(0.36, (b * Math.PI) / 180, 0.2)
  const palette = [gold, coral, steel]
  const shades = palette.map((color) =>
    a === 0
      ? new T.MeshBasicMaterial({ color })
      : a === 1
        ? new T.MeshNormalMaterial()
        : a === 2
          ? new T.ShaderMaterial({
              vertexShader:
                'varying float z;void main(){vec4 p=modelViewMatrix*vec4(position,1.);z=clamp(.5+(p.z+10.)*.4,0.,1.);gl_Position=projectionMatrix*p;}',
              fragmentShader: 'varying float z;void main(){gl_FragColor=vec4(vec3(z),1.);}',
            })
          : new T.MeshStandardMaterial({ color, roughness: 0.38 }),
  )
  for (let i = 0; i < 14; i++) {
    const angle = (i * Math.PI) / 7
    const tooth = new T.Mesh(new T.BoxGeometry(0.37, 0.26, 0.46), shades[0])
    tooth.position.set(1.16 * Math.cos(angle), 1.16 * Math.sin(angle), 0)
    tooth.rotation.z = angle
    body.add(tooth)
  }
  for (const [i, r] of [1.12, 0.83, 0.47].entries()) {
    const ring = new T.Mesh(new T.CylinderGeometry(r, r, 0.4 + i * 0.22, 48), shades[i])
    ring.rotation.x = Math.PI / 2
    body.add(ring)
  }
  return ['Base color', 'View normals', 'Linear depth around the hub', 'Shaded output'][a]
}
