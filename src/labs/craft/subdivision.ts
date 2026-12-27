import * as T from 'three'
import { box, cyan, flat, gold, ink, nest, orb, rod, shape } from './kit'
type Cage = { points: T.Vector3[]; faces: number[][] }
const average = (points: T.Vector3[]) =>
  points.reduce((sum, p) => sum.add(p), new T.Vector3()).divideScalar(points.length)
function control(support: number): Cage {
  const points: T.Vector3[] = [],
    faces: number[][] = []
  const height = 0.18 + support * 0.68
  for (const y of [-0.97, -height, height, 0.97]) {
    for (const [x, z] of [
      [-0.94, 0.82],
      [0.94, 0.82],
      [0.94, -0.82],
      [-0.94, -0.82],
    ]) {
      points.push(new T.Vector3(x, y, z))
    }
  }
  for (let r = 0; r < 3; r++)
    for (let j = 0; j < 4; j++) {
      const i = r * 4 + j,
        k = r * 4 + ((j + 1) % 4)
      faces.push([i, k, k + 4, i + 4])
    }
  faces.push([3, 2, 1, 0], [12, 13, 14, 15])
  return { points, faces }
}
function refine({ points, faces }: Cage): Cage {
  const centers = faces.map((f) => average(f.map((i) => points[i])))
  const next = [...points, ...centers]
  const links = points.map(() => ({ neighbors: new Set<number>(), centers: [] as T.Vector3[] }))
  const edges = new Map<number, { midpoint: T.Vector3; index: number; adjacent: T.Vector3[] }>()
  function edge(i: number, j: number) {
    const key = Math.min(i, j) * points.length + Math.max(i, j)
    let e = edges.get(key)
    if (e) return e
    const p = points[i].clone().lerp(points[j], 0.5)
    e = { index: next.length, midpoint: p, adjacent: [] }
    edges.set(key, e)
    next.push(p)
    links[i].neighbors.add(j)
    links[j].neighbors.add(i)
    return e
  }
  const cells: number[][] = []
  faces.forEach((f, j) =>
    f.forEach((i, k) => {
      const after = edge(i, f[(k + 1) % 4]),
        before = edge(i, f[(k + 3) % 4])
      after.adjacent.push(centers[j])
      links[i].centers.push(centers[j])
      cells.push([i, after.index, points.length + j, before.index])
    }),
  )
  for (const e of edges.values()) next[e.index] = e.midpoint.clone().lerp(average(e.adjacent), 0.5)
  links.forEach(({ neighbors, centers }, i) => {
    const n = neighbors.size
    const middle = average([...neighbors].map((j) => edge(i, j).midpoint))
    next[i] = points[i]
      .clone()
      .multiplyScalar(n - 3)
      .addScaledVector(middle, 2)
      .add(average(centers))
      .divideScalar(n)
  })
  return { points: next, faces: cells }
}
export function subdivision(root: T.Group, steps: number, support: number) {
  const cage = control(support)
  let refined = cage
  for (let i = 0; i < steps; i++) refined = refine(refined)
  for (const [j, mesh] of [cage, refined].entries()) {
    const g = nest(root, j ? 1.54 : -1.54)
    g.rotation.set(0.27, -0.46, 0)
    const geo = new T.BufferGeometry().setFromPoints(mesh.points)
    geo.setIndex(mesh.faces.flatMap(([a, b, c, d]) => [a, b, c, a, c, d]))
    geo.computeVertexNormals()
    shape(
      g,
      geo,
      new T.MeshStandardMaterial({
        color: j ? cyan : ink,
        flatShading: true,
        polygonOffset: true,
        polygonOffsetUnits: 1,
        polygonOffsetFactor: 2,
      }),
    )
    const edges: number[] = []
    for (const f of mesh.faces)
      for (let k = 0; k < 4; k++) {
        const i = f[k],
          u = f[(k + 1) % 4]
        if (i > u) continue
        edges.push(...mesh.points[i].toArray(), ...mesh.points[u].toArray())
      }
    if (!j) {
      for (let i = 0; i < edges.length; i += 6)
        rod(g, flat(cyan), 0.014, edges.slice(i, i + 3), edges.slice(i + 3, i + 6))
      mesh.points.forEach((p) => orb(g, flat(gold), p.x, p.y, p.z, 0.046, 8))
    } else {
      const lines = new T.BufferGeometry()
      lines.setAttribute('position', new T.Float32BufferAttribute(edges, 3))
      const opacity = steps <= 2 ? 1 : steps === 3 ? 0.58 : 0.28
      g.add(new T.LineSegments(lines, new T.LineBasicMaterial({ color: ink, transparent: true, opacity })))
    }
  }
  box(root, flat(0x466583), 0, 0, -1.8, 0.019, 2.7, 0.025)
  return cage.faces.length + ' control quads · ' + refined.faces.length + ' refined quads'
}
