import * as T from 'three'

type Point = [number, number, number]
type Paint = number | string
// Build one flat-shaded triangle batch per moving part. A leading * marks a light source.
export class Batch {
  tag = 0
  private tags: number[] = []
  private positions: number[] = []
  private colors: number[] = []
  private glow: number[] = []
  private cache = new Map<Paint, number[]>()

  face(c: Paint, ...points: Point[]) {
    let rgb = this.cache.get(c)
    const lamp = typeof c === 'string' && c.startsWith('*')
    if (!rgb) {
      const hex = typeof c === 'string' ? parseInt(c.slice(lamp ? 1 : 0), 16) : c
      rgb = [(hex >> 16) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255]
      this.cache.set(c, rgb)
    }
    for (let i = 2; i < points.length; i++) {
      this.positions.push(...points[0], ...points[i - 1], ...points[i])
      for (let j = 0; j < 3; j++) {
        this.colors.push(...rgb)
        this.glow.push(+lamp)
        this.tags.push(this.tag)
      }
    }
  }

  box(x: number, y: number, z: number, w: number, h: number, d: number, c: Paint) {
    const l = x - w / 2,
      r = x + w / 2,
      b = y - h / 2,
      t = y + h / 2,
      n = z + d / 2,
      f = z - d / 2
    this.face(c, [l, b, n], [r, b, n], [r, t, n], [l, t, n])
    this.face(c, [r, b, f], [l, b, f], [l, t, f], [r, t, f])
    this.face(c, [l, b, f], [l, b, n], [l, t, n], [l, t, f])
    this.face(c, [r, b, n], [r, b, f], [r, t, f], [r, t, n])
    this.face(c, [l, t, n], [r, t, n], [r, t, f], [l, t, f])
    this.face(c, [l, b, f], [r, b, f], [r, b, n], [l, b, n])
  }

  tube(a: Point, b: Point, r: number, c: Paint, top = r, sides = 8) {
    const start = new T.Vector3(...a),
      end = new T.Vector3(...b),
      dir = end.clone().sub(start).normalize()
    const u = new T.Vector3(0, Math.abs(dir.y) > 0.9 ? 0 : 1, Math.abs(dir.y) > 0.9 ? 1 : 0)
      .cross(dir)
      .normalize()
    const v = dir.clone().cross(u)
    const edge = (p: T.Vector3, radius: number, i: number): Point => {
      const t = (2 * Math.PI * i) / sides
      return p
        .clone()
        .addScaledVector(u, radius * Math.cos(t))
        .addScaledVector(v, radius * Math.sin(t))
        .toArray()
    }
    for (let i = 0; i < sides; i++) {
      const l = edge(start, r, i),
        m = edge(start, r, i + 1),
        n = edge(end, top, i + 1),
        p = edge(end, top, i)
      this.face(c, l, m, n, p)
      this.face(c, a, m, l)
      if (top) this.face(c, b, p, n)
    }
  }
  pole(x: number, y: number, z: number, height: number, r: number, c: Paint, top = r, sides = 8) {
    this.tube([x, y, z], [x, y + height, z], r, c, top, sides)
  }
  lamp(x: number, y: number, z: number, r = 0.22) {
    this.pole(x, y - r, z, 2 * r, r, '*ff9d3e', r, 10)
    for (const s of [-1, 1]) {
      this.pole(x, y + s * r, z, 0.16 * r, r * 0.82, 0x552136)
      this.pole(x, y + s * r * 0.47, z, 0.08 * r, r * 1.01, 0xda5033, r * 1.01, 10)
    }
  }
  mesh(material: T.Material) {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(this.positions, 3))
    g.setAttribute('paint', new T.Float32BufferAttribute(this.colors, 3))
    g.setAttribute('lamp', new T.Float32BufferAttribute(this.glow, 1))
    g.setAttribute('kind', new T.Float32BufferAttribute(this.tags, 1))
    g.computeVertexNormals()
    return new T.Mesh(g, material)
  }
}

export function sequence(seed: number) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
}
