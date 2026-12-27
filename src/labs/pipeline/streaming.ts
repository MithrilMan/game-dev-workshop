import * as T from 'three'
import { block, random, type Study } from '../../worlds/primitives'
import { v, ball, line, cyan, coral, gold, navy, steel } from './space'

function tower(root: T.Group, x: number, y: number, z: number, h: number, tint: number) {
  block(root, 0.46, h, 0.51, x, y + h / 2, z, tint)
  block(root, 0.52, 0.09, 0.56, x, y + h, z, steel)
  block(root, 0.22, 0.21, 0.23, x, y + h + 0.09, z, navy)
  for (let row = 0; row < Math.floor(h / 0.23); row++) {
    block(root, 0.33, 0.072, 0.016, x, y + 0.14 + row * 0.23, z + 0.26, row % 3 ? cyan : gold)
  }
}
export function geometry({ root, id, a, b }: Study) {
  if (id === 272) {
    root.rotation.set(0.24, b * 0.021 - 0.94, 0.06)
    for (let i = 0; i < 8; i++) {
      const x = (i - 3.5) * 0.68,
        h = 0.68 + 0.78 * Math.sin(((i + 1) * Math.PI) / 9)
      if (i < a) {
        tower(root, x, -0.85, 0, h, i % 2 ? 0x576799 : 0x374770)
        block(root, 0.55, 0.13, 0.73, x, -0.84, 0, coral)
      } else {
        const g = new T.BoxGeometry(0.52, h, 0.56)
        const wire = new T.LineSegments(new T.EdgesGeometry(g), new T.LineBasicMaterial({ color: 0x546284 }))
        wire.position.set(x, h * 0.5 - 0.85, 0)
        root.add(wire)
        g.dispose()
      }
    }
    return a + ' / 8 chunks in memory'
  }
  if (id === 273) {
    const high = a < b,
      n = high ? 48 : 6,
      r = 1.38 / (1 + 0.075 * a)
    for (const side of [-1, 1]) {
      const mesh = new T.Mesh(
        new T.SphereGeometry(r, n, n / 2),
        new T.MeshStandardMaterial({
          color: side === 1 ? cyan : gold,
          wireframe: side === 1,
          flatShading: !high,
        }),
      )
      mesh.position.x = side * 1.45
      mesh.rotation.set(0.39, 0.5, 0.21)
      root.add(mesh)
    }
    return (high ? 'Full mesh' : 'Reduced mesh') + ' · ' + n * (n - 2) + ' triangles per sphere'
  }
  if (id === 274) {
    const far = a >= b
    if (far) {
      // Preserve the silhouette with a single extruded footprint, omitting windows and trim.
      const outline = new T.Shape()
      outline.moveTo(-2.28, -0.8)
      for (let i = 0; i < 8; i++) {
        const y = 0.25 + random(i) * 0.78
        outline.lineTo(-2.28 + i * 0.57, y)
        outline.lineTo(-2.28 + (i + 1) * 0.57, y)
      }
      outline.lineTo(2.28, -0.8)
      outline.closePath()
      const proxy = new T.ExtrudeGeometry(outline, { depth: 0.51, bevelEnabled: false })
      proxy.translate(0, 0, -0.255)
      root.add(new T.Mesh(proxy, new T.MeshStandardMaterial({ color: steel })))
    } else for (let i = 0; i < 8; i++) tower(root, (i - 3.5) * 0.57, -0.8, 0, 1.05 + random(i) * 0.78, steel)
    root.scale.setScalar(1.05 / (1 + 0.044 * a))
    root.rotation.set(0.35, 0.34, 0)
    return far
      ? '1 skyline proxy · Roof trim and windows omitted'
      : '8 detailed towers · Separate roofs and windows'
  }
  if (id === 275) {
    const dir = (a * Math.PI) / 180,
      half = (b * Math.PI) / 360
    const aim = (x: number) => v(Math.sin(x) * 4.15, Math.cos(x) * 4.15 - 1.42, 0.09)
    const start = v(0, -1.42, 0.09)
    line(root, [start, aim(dir - half)], gold)
    line(root, [start, aim(dir + half)], gold)
    ball(root, start, 0.1, gold)
    let kept = 0
    for (let j = 0; j < 3; j++)
      for (let i = -6; i <= 6; i++) {
        const x = i * 0.46 + 0.07 * j,
          y = 0.69 + 0.83 * j
        const visible =
          Math.cos(dir - half) * x - Math.sin(dir - half) * y >= -0.24 &&
          Math.cos(dir + half) * x - Math.sin(dir + half) * y <= 0.24
        if (visible) kept++
        block(root, 0.31, 0.35, 0.32, x, y - 1.42, -0.19, visible ? cyan : navy)
        block(root, 0.18, 0.18, 0.12, x, y - 1.42, 0.013, visible ? gold : steel)
      }
    return kept + ' / 39 bounds intersect the side planes'
  }
  if (id === 276) {
    const eye = v((b - 50) * 0.045, -1.2, 0.06),
      gap = 0.08 + a * 0.017
    let visible = 0
    ball(root, eye, 0.119, gold)
    for (let i = -5; i <= 5; i++) {
      const x = i * 0.53,
        ratio = 1.2 / 2.36
      const reach = eye.x + (x - eye.x) * ratio
      const pass = Math.abs(reach) <= gap + 0.105 * ratio
      if (pass) visible++
      for (const side of [-1, 1]) {
        const end = v(x + 0.105 * side, 1.16, 0.06)
        line(
          root,
          [eye, Math.abs(reach + ratio * 0.105 * side) <= gap ? end : eye.clone().lerp(end, ratio)],
          pass ? cyan : steel,
          0.008,
        )
      }
      ball(root, v(x, 1.16, 0.06), 0.105, pass ? cyan : steel)
    }
    for (const side of [-1, 1]) block(root, 3 - gap, 0.18, 0.3, (side * (3 + gap)) / 2, 0, 0, coral)
    return visible + ' visible · ' + (11 - visible) + ' fully occluded'
  }
  if (id === 278) {
    const cut = b * 0.01 * 30
    let count = 0
    for (let i = 0; i < 30; i++) {
      const first = Math.floor(i / a) * a,
        active = first < cut
      const x = -2.85 + 0.19 * i,
        y = 0.38 * Math.sin(i * 0.48)
      if (active) count++
      const color = active ? (i >= cut ? gold : [cyan, 0xae86fe, 0x77a4ee][Math.floor(i / a) % 3]) : navy
      const shape = new T.PlaneGeometry(0.184, 1.43)
      const panel = new T.Mesh(shape, new T.MeshBasicMaterial({ color, side: T.DoubleSide }))
      panel.position.set(x, y, 0)
      root.add(panel)
      line(root, [v(x - 0.092, y + 0.715, 0.01), v(x + 0.092, y - 0.715, 0.01)], 0x101829, 0.009)
    }
    block(root, 0.045, 2.7, 0.12, -2.945 + cut * 0.19, 0, 0.1, coral)
    return count * 2 + ' triangles kept · ' + Math.max(0, count - Math.ceil(cut)) * 2 + ' beyond cut'
  }
  if (id === 281) {
    const patches = Array.from({ length: 12 }, (_, i) => i).sort(
      (i, j) => Math.abs(i - b * 0.11) - Math.abs(j - b * 0.11),
    )
    for (let i = 0; i < 12; i++) {
      const detail = patches.indexOf(i) < a,
        steps = detail ? 7 : 1
      const geo = new T.PlaneGeometry(0.49, 1.52, steps, steps)
      const verts = geo.attributes.position
      for (let j = 0; j < verts.count; j++) {
        const u = verts.getX(j) + i * 0.5,
          v0 = verts.getY(j)
        verts.setXYZ(
          j,
          u - 2.75,
          v0 + 0.29 * Math.sin(u * 2.7) + 0.13 * Math.sin(17 * u + 8 * v0),
          0.21 * Math.sin(u * 2) + 0.24 * Math.cos(12 * u - 5 * v0),
        )
      }
      geo.computeVertexNormals()
      const plane = new T.Mesh(
        geo,
        new T.MeshStandardMaterial({
          color: detail ? 0x38bba7 : steel,
          flatShading: true,
          side: T.DoubleSide,
        }),
      )
      root.add(plane)
    }
    ball(root, v(b * 0.055 - 2.75, -1.24, 0.15), 0.095, gold)
    return 'Detailed patches ' + a + ' / 12 · ' + (98 * a + 2 * (12 - a)) + ' triangles'
  }
  if (id === 282 || id === 285) {
    root.rotation.set(0.45, 0.1, -0.09)
    const focus = (b - 50) * 0.043,
      shadow = id === 282
    const order = Array.from({ length: 16 }, (_, i) => i).sort(
      (i, j) => Math.abs(((i % 8) - 3.5) * 0.68 - focus) - Math.abs(((j % 8) - 3.5) * 0.68 - focus),
    )
    for (let i = 0; i < 16; i++) {
      const x = ((i % 8) - 3.5) * 0.68,
        y = i < 8 ? -0.61 : 0.61,
        loaded = order.indexOf(i) < a
      block(root, 0.661, 1.19, 0.095, x, y, -0.09, loaded ? (shadow ? 0xd4b68f : 0x66aca2) : steel)
      if (loaded) {
        if (shadow) {
          for (let j = 0; j < 8; j++) {
            const u = x - 0.28 + j * 0.08
            const edge = 0.55 * Math.sin(u * 3.1) + 0.09 * u
            const h = Math.min(1.16, Math.max(0, edge - y + 0.58))
            if (h > 0) block(root, 0.079, h, 0.01, u, y - 0.58 + h * 0.5, -0.025, navy)
          }
        } else
          for (let j = 0; j < 9; j++) {
            const row = y - 0.52 + j * 0.13
            for (const sign of [-1, 1]) {
              const u = focus + 0.52 * Math.sin(1.8 * row) + 0.24 * sign
              if (Math.abs(x - u) < 0.34) block(root, 0.099, 0.075, 0.025, u, row, -0.018, 0x513b36)
            }
          }
      }
    }
    ball(root, v(focus, 0, 0.13), 0.089, gold)
    return (
      a +
      (shadow
        ? ' / 16 shadow pages · Gold lit, navy occluded'
        : ' / 16 terrain pages · Tire marks need resident tiles')
    )
  }
  if (id === 283) {
    root.rotation.set(0.24, -0.31, 0)
    block(root, 4.4, 0.15, 1.96, 0, -1.16, 0, steel)
    block(root, 0.14, 2.25, 1.94, -2.12, -0.05, 0, 0xd53546)
    let count = 0
    for (let i = 0; i < 12; i++) {
      const valid = random(i + 2) < a * 0.01,
        x = -1.85 + i * 0.335
      if (valid) count++
      const c = new T.Color(0x3c465c)
      if (valid) c.lerp(new T.Color(0xff4537), b * 0.01 * (1 - i * 0.049))
      block(root, 0.32, 2.15, 0.095, x, 0, -0.94, c.getHex())
      block(root, 0.29, 0.12, 0.19, x, -0.99, 0.79, valid ? gold : navy)
      if (valid) line(root, [v(-2, 0.35, 0), v(x, -0.62, -0.82)], 0xd25446, 0.006)
    }
    return count + ' cached strips · Gold tabs show coverage'
  }
  if (id === 284) {
    let total = 0
    for (let i = 0; i < a; i++) {
      const age = (b + 4 - (i % 3) * 1.5) / 24,
        x = (i - (a - 1) / 2) * 0.74
      for (let j = 0; j < 33; j++) {
        const phase = random(j + i * 100) * Math.PI * 2,
          fast = j % 3 === 0,
          t = age * (fast ? 1 : 0.62)
        const pos = (u: number) =>
          v(
            x + 0.82 * Math.cos(phase) * u,
            -1 + u * (3.85 + random(j + 14) * 2.05) - 4.5 * u * u,
            Math.sin(phase) * u,
          )
        if (fast) line(root, [pos(Math.max(0, t - 0.05)), pos(t)], 0xb596ff, 0.013)
        ball(root, pos(t), fast ? 0.03 : 0.039, fast ? 0xc1acff : gold)
        total++
      }
      block(root, 0.24, 0.14, 0.34, x, -1.13, 0, steel)
    }
    return 'Bursts × ' + a + ' · ' + total + ' initial particles'
  }
  if (id === 286) {
    for (let i = -2; i <= 2; i++) {
      const h = 1.09 + 0.5 * Math.cos(i * 1.35)
      const c = new T.Color(i % 2 ? 0x884234 : 0x267d59).lerp(new T.Color(0xbedfff), a * 0.01)
      tower(root, i, -0.94, 0, h, c.getHex())
      const sphere = ball(root, v(i, h - 0.58, 0), 0.128, 0x133348, true)
      if (sphere.material instanceof T.MeshStandardMaterial) {
        sphere.material.emissive.set(0x23dbff)
        sphere.material.emissiveIntensity = b * 0.02
      }
      const lamp = new T.PointLight(cyan, b * 0.025, 0.96)
      lamp.position.set(i, h - 0.53, 0.28)
      root.add(lamp)
    }
    root.rotation.set(0.22, 0.19, 0)
    return '2 shared parameters · 5 beacons'
  }
  root.rotation.set(0.18, -0.16, 0)
  root.scale.setScalar(0.79)
  let freed = 0
  for (let y = -2; y <= 2; y++)
    for (let x = -5; x <= 5; x++) {
      const index = (y + 2) * 11 + x + 5,
        energy = Math.max(0, a * 0.059 - Math.hypot(x, y * 1.25) - 0.25)
      const t = b / 20
      const mesh = block(root, 0.42, 0.4, 0.32, 0.45 * x, 0.424 * y, 0, energy > 0 ? gold : steel)
      if (energy > 0) {
        freed++
        mesh.position.add(
          v(
            x * 0.08 * t * energy,
            Math.max(-1.28 - y * 0.424, (0.145 * y + 0.38) * energy * t - 2.1 * t * t),
            t * energy * (0.22 + 0.18 * random(index)),
          ),
        )
        mesh.rotation.set(t * energy, t * random(index) * 4, t * energy * 0.57)
      }
    }
  return freed + ' released blocks · ' + (55 - freed) + ' intact blocks'
}
