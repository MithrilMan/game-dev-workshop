import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
export const { PI, sin, cos, sqrt } = Math
export const turn = PI / 180,
  gold = 0xffc15d,
  cyan = 0x5aeed3,
  petrol = 0x267893,
  coral = 0xf76164,
  ink = 0x101833,
  milk = 0xeef4ea,
  sky = 0x97e9f9
export type Shade = number | T.Material
export const mix = (a: number, b: number, t: number) => new T.Color(a).lerp(new T.Color(b), t).getHex()
export const flat = (color: number) => new T.MeshBasicMaterial({ color, side: T.DoubleSide })
export function nest(parent: T.Object3D, x = 0, y = 0, z = 0) {
  const g = new T.Group()
  g.position.set(x, y, z)
  parent.add(g)
  return g
}
export function shape<G extends T.BufferGeometry>(
  parent: T.Object3D,
  geom: G,
  material: Shade,
  x = 0,
  y = 0,
  z = 0,
) {
  const m = new T.Mesh(
    geom,
    typeof material === 'number'
      ? new T.MeshStandardMaterial({ color: material, roughness: 0.57, side: T.DoubleSide })
      : material,
  )
  m.position.set(x, y, z)
  parent.add(m)
  return m
}
export function box(
  parent: T.Object3D,
  c: Shade,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d = 0.08,
  r = 0,
) {
  return shape(parent, r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d), c, x, y, z)
}
export function orb(parent: T.Object3D, c: Shade, x: number, y: number, z: number, r: number, detail = 24) {
  return shape(parent, new T.SphereGeometry(r, detail, Math.ceil(detail * 0.67)), c, x, y, z)
}
export function disc(parent: T.Object3D, c: Shade, x: number, y: number, z: number, r: number, detail = 48) {
  return shape(parent, new T.CircleGeometry(r, detail), c, x, y, z)
}
export function tube(
  parent: T.Object3D,
  c: Shade,
  x: number,
  y: number,
  z: number,
  t: number,
  b: number,
  h: number,
  n = 24,
) {
  return shape(parent, new T.CylinderGeometry(t, b, h, n), c, x, y, z)
}
export function rod(parent: T.Object3D, c: Shade, r: number, a: number[], b: number[]) {
  const from = new T.Vector3().fromArray(a),
    to = new T.Vector3().fromArray(b),
    mid = from.clone().lerp(to, 0.5)
  const m = tube(parent, c, mid.x, mid.y, mid.z, r, r, Math.max(0.00001, from.distanceTo(to)), 8)
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), to.sub(from).normalize())
  return m
}
export function line(parent: T.Object3D, c: Shade, r: number, points: number[][]) {
  const path = new T.CatmullRomCurve3(points.map((q) => new T.Vector3().fromArray(q)))
  return shape(parent, new T.TubeGeometry(path, Math.max(14, points.length * 2), r, 5), c)
}
export function surface(parent: T.Object3D, c: Shade, x: number, y: number, z: number, w: number, h: number) {
  return shape(parent, new T.PlaneGeometry(w, h), c, x, y, z)
}
export function canvas(draw: (ctx: CanvasRenderingContext2D) => void, w = 512, h = 512) {
  const el = document.createElement('canvas')
  el.width = w
  el.height = h
  draw(el.getContext('2d')!)
  const tex = new T.CanvasTexture(el)
  tex.colorSpace = T.SRGBColorSpace
  return tex
}
export function material(map: T.Texture, cut = 0) {
  return new T.MeshBasicMaterial({ map, side: T.DoubleSide, alphaTest: cut })
}
export function glsl(code: string, a: number, b: number, side = 0) {
  return new T.ShaderMaterial({
    uniforms: { a: { value: a }, b: { value: b }, side: { value: side } },
    side: T.DoubleSide,
    vertexShader: `
   varying vec2 coord;
   varying vec3 localPos,worldPos,n;
   void main(){
    coord=uv;
    localPos=position;worldPos=(modelMatrix*vec4(position,1.)).xyz;n=normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
    fragmentShader: `
   varying vec2 coord;
   varying vec3 localPos,worldPos,n;
   uniform float a,b,side;
   ${code}
   void main(){
    gl_FragColor=vec4(clamp(paint(coord),0.,1.),1.);
    #include <colorspace_fragment>
   }`,
  })
}
