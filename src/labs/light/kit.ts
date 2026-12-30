import * as T from 'three'
import type { Study } from '../../worlds/primitives'
export { T }
export const mint = 0x5be7d4,
  sunGold = 0xffbc53,
  rose = 0xf65e65,
  paper = 0xe7eeff,
  slate = 0x3c517a
export type Point = [number, number, number]
export const rad = Math.PI / 180
export const pct = (fraction: number) => Math.round(fraction * 100) + '%'
export function shape(
  root: T.Group,
  geometry: T.BufferGeometry,
  x: number,
  y: number,
  z: number,
  color: number,
  lit = true,
) {
  const m = new T.Mesh(
    geometry,
    lit ? new T.MeshStandardMaterial({ color, roughness: 0.48 }) : new T.MeshBasicMaterial({ color }),
  )
  m.position.set(x, y, z)
  root.add(m)
  return m
}
export function ball(root: T.Group, p: Point, r: number, color: number, lit = true) {
  return shape(root, new T.SphereGeometry(r, 20, 14), ...p, color, lit)
}
export function bar(root: T.Group, p: Point, q: Point, r: number, color: number, lit = false) {
  const v = new T.Vector3(...q).sub(new T.Vector3(...p))
  const m = shape(
    root,
    new T.CylinderGeometry(r, r, v.length(), 10),
    (p[0] + q[0]) / 2,
    (p[1] + q[1]) / 2,
    (p[2] + q[2]) / 2,
    color,
    lit,
  )
  if (v.lengthSq() > 0) m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize())
  return m
}
export function arrow(root: T.Group, p: Point, q: Point, color: number) {
  const dir = new T.Vector3(...q).sub(new T.Vector3(...p)).normalize()
  const head = new T.Vector3(...q).addScaledVector(dir, -0.1)
  bar(root, p, [head.x, head.y, head.z], 0.022, color)
  shape(
    root,
    new T.ConeGeometry(0.083, 0.2, 16),
    head.x,
    head.y,
    head.z,
    color,
    false,
  ).quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir)
}
export function arc(root: T.Group, p: Point, r: number, color: number, width = 0.012) {
  return shape(root, new T.TorusGeometry(r, width, 6, 64), ...p, color, false)
}
export function guide(root: T.Group, p: Point, q: Point, color: number) {
  const line = new T.Line(
    new T.BufferGeometry().setFromPoints([new T.Vector3(...p), new T.Vector3(...q)]),
    new T.LineDashedMaterial({ color, dashSize: 0.08, gapSize: 0.055 }),
  )
  root.add(line.computeLineDistances())
  return line
}
const common = /* glsl */ `
 varying vec2 st;
 uniform float a,b;
 const float pi=3.14159265;
 const vec3 ink=vec3(.008,.015,.04),sea=vec3(.005,.14,.24),foam=vec3(.83,.94,1.),gold=vec3(1.,.51,.06),teal=vec3(.03,.81,.76);
 float sat(float x){return clamp(x,0.,1.);}
 float sq(float x){return x*x;}
 float hash(vec2 p){
   vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
 }
 float noise(vec2 p){
   vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
 }
 float cloud(vec2 p){return .57*noise(p)+.28*noise(p*2.35+6.)+.15*noise(p*5.2);}
 float rect(vec2 p,vec2 size){vec2 d=abs(p)-size; return 1.-smoothstep(-.006,.006,max(d.x,d.y));}
 float ridge(float d,float w){return 1.-smoothstep(w-.005,w+.005,abs(d));}
 float grid(vec2 p,float width){vec2 uv=abs(fract(p)-.5);return smoothstep(.5-width,.5,max(uv.x,uv.y));}
 vec3 sky(vec3 r){
   vec3 rgb=mix(vec3(.016,.03,.085),vec3(.33,.56,.82),sat(.65+r.y*.7));
   rgb=mix(rgb,vec3(.06,.17,.22),smoothstep(.2,.8,r.y));
   return rgb+foam*pow(sat(dot(normalize(vec3(-.6,.6,.48)),r)),35.);
 }
 float sphere(vec3 org,vec3 ray,vec3 center,float radius){
   vec3 m=org-center;
   float t=-dot(m,ray);
   float d=t*t-dot(m,m)+radius*radius;
   return d>0.&&t>0.?t-sqrt(d):-1.;
 }
`
// Work in linear light. The shared renderer draws directly into an sRGB canvas.
export function panel(
  { root, a, b }: Pick<Study, 'root' | 'a' | 'b'>,
  code: string,
  functions = '',
  values: Record<string, T.IUniform> = {},
) {
  const shader = new T.ShaderMaterial({
    uniforms: { a: { value: a }, b: { value: b }, ...values },
    vertexShader: `varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:
      common +
      functions +
      `
   void main(){
    vec2 p=(st-.5)*vec2(6.4,3.2);
    vec3 rgb=ink;
    ${code}
    gl_FragColor=vec4(max(rgb,vec3(0.)),1.);
    #include <colorspace_fragment>
   }`,
  })
  const m = new T.Mesh(new T.PlaneGeometry(6.4, 3.2), shader)
  root.add(m)
  return m
}
export function field(w: number, h: number, fn: (x: number, y: number) => [number, number, number]) {
  const data = new Float32Array(w * h * 4)
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      data.set(fn(x, y), (x + y * w) * 4)
      data[(x + y * w) * 4 + 3] = 1
    }
  const tex = new T.DataTexture(data, w, h, T.RGBAFormat, T.FloatType)
  tex.needsUpdate = true
  return tex
}
