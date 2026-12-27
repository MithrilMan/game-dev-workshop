import * as T from 'three'
export { random as rand } from '../../worlds/primitives'
export const { sin, cos, sqrt, PI, abs, pow, exp, max, min, atan2, hypot } = Math
export const tau = PI * 2,
  deg = PI / 180
export const ocean = 0x203755,
  ink = 0x0d1529,
  aqua = 0x48f8ea,
  amber = 0xffb560,
  gold = 0xffdc87,
  snow = 0xe6faff,
  coral = 0xff6079,
  night = 0x192345,
  sky = 0x6dafff,
  violet = 0x9887ff
export type Holder = T.Object3D
export const v = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z)
export const polar = (angle: number, length = 1, z = 0) => v(cos(angle) * length, sin(angle) * length, z)
export const sat = (n: number) => max(0, min(1, n))
export const mix = (a: number, b: number, p: number) => a + (b - a) * p
export const range = (n: number) => Array.from({ length: n }, (_, i) => i)
export function group(root: Holder, pos = v()) {
  const child = new T.Group()
  child.position.copy(pos)
  root.add(child)
  return child
}
export function surface(color: number) {
  return new T.MeshStandardMaterial({ color, roughness: 0.48, metalness: 0.18 })
}
export function glow(color: number, alpha = 1) {
  return new T.MeshBasicMaterial({
    color,
    side: T.DoubleSide,
    transparent: alpha < 1,
    opacity: alpha,
    depthWrite: alpha === 1,
  })
}
export type Finish = T.Material | number
export function mesh<G extends T.BufferGeometry>(root: Holder, g: G, pos: T.Vector3, finish: Finish) {
  const m = new T.Mesh(g, typeof finish === 'number' ? surface(finish) : finish)
  m.position.copy(pos)
  root.add(m)
  return m
}
export function sphere(root: Holder, pos: T.Vector3, r: number, col: Finish) {
  return mesh(root, new T.SphereGeometry(r, 20, 14), pos, col)
}
export function cuboid(root: Holder, pos: T.Vector3, w: number, h: number, d: number, col: Finish) {
  return mesh(root, new T.BoxGeometry(w, h, d), pos, col)
}
export function ring(root: Holder, pos: T.Vector3, r: number, t: number, col: Finish) {
  return mesh(root, new T.TorusGeometry(max(0.002, r), t, 8, 64), pos, col)
}
export function stick(root: Holder, start: T.Vector3, end: T.Vector3, r: number, col: Finish, rEnd = r) {
  const delta = end.clone().sub(start)
  const length = delta.length()
  const model = mesh(
    root,
    new T.CylinderGeometry(rEnd, r, max(0.0001, length), 12),
    start.clone().lerp(end, 0.5),
    col,
  )
  if (length > 0.0001) model.quaternion.setFromUnitVectors(v(0, 1, 0), delta.normalize())
  return model
}
export function line(root: Holder, points: T.Vector3[], r: number, col: Finish, detail = points.length * 2) {
  return mesh(root, new T.TubeGeometry(new T.CatmullRomCurve3(points), detail, r, 6, false), v(), col)
}
export function arrow(root: Holder, start: T.Vector3, end: T.Vector3, color: number, w = 0.018) {
  const length = start.distanceTo(end)
  if (length < 0.0005) return
  const neck = start.clone().lerp(end, max(0.05, 1 - (7 * w) / length))
  const mat = glow(color)
  stick(root, start, neck, w, mat)
  stick(root, neck, end, min(w * 3, length * 0.24), mat, 0)
}
export function batch(root: Holder, points: T.Vector3[], r: number, color: number, lit = false) {
  if (!points.length) return
  const m = new T.InstancedMesh(
    new T.IcosahedronGeometry(r, 1),
    lit ? surface(color) : glow(color),
    points.length,
  )
  const mat = new T.Matrix4()
  points.forEach((p, i) => m.setMatrixAt(i, mat.makeTranslation(p.x, p.y, p.z)))
  root.add(m)
}
export function buffer(vertices: T.Vector3[], faces: number[]) {
  const geo = new T.BufferGeometry().setFromPoints(vertices)
  geo.setIndex(faces)
  geo.computeVertexNormals()
  return geo
}
export function strips(points: T.Vector3[]) {
  const faces: number[] = []
  for (let i = 0; i < points.length - 2; i += 2) faces.push(i, i + 1, i + 2, i + 1, i + 3, i + 2)
  return buffer(points, faces)
}
export function tag(root: Holder, p: T.Vector3, col: number) {
  const pivot = group(root, p)
  ring(pivot, v(), 0.18, 0.016, glow(col))
  for (let i = 0; i < 4; i++)
    stick(pivot, polar((i * PI) / 2, 0.12), polar((i * PI) / 2, 0.24), 0.012, glow(col))
}
export function plate(root: Holder, p: T.Vector3, r: number, color: number) {
  const o = group(root, p)
  const disk = mesh(o, new T.CylinderGeometry(r, r * 0.92, 0.12, 48), v(), color)
  disk.scale.z = 0.55
  const edge = ring(o, v(0, 0.068), r * 0.9, 0.014, glow(aqua))
  edge.rotation.x = PI / 2
  edge.scale.y = 0.55
  return o
}
export function texture(draw: (ctx: CanvasRenderingContext2D) => void, w = 512, h = 512) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  draw(c.getContext('2d')!)
  const t = new T.CanvasTexture(c)
  t.colorSpace = T.SRGBColorSpace
  return t
}
export function plane(root: Holder, p: T.Vector3, w: number, h: number, finish: Finish) {
  return mesh(root, new T.PlaneGeometry(w, h), p, finish)
}
export function randomCurve(root: Holder, nodes: T.Vector3[], r: number, col: number) {
  const main = line(root, nodes, r, glow(col))
  line(root, nodes, r * 2.7, glow(col, 0.15))
  return main
}
export function gpu(
  root: Holder,
  fragment: string,
  values: Record<string, { value: unknown }>,
  width = 6.6,
  height = 3.3,
  pos = v(),
) {
  const m = new T.ShaderMaterial({
    uniforms: values,
    vertexShader: `varying vec2 st;
   void main(){st=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 st;
   ${fragment}
  `,
    side: T.DoubleSide,
  })
  return plane(root, pos, width, height, m)
}
