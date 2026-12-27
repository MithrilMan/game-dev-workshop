import type { Study } from '../../worlds/primitives'
import * as T from 'three'
import {
  aqua,
  gold,
  ocean,
  snow,
  v,
  sphere,
  ring,
  cuboid,
  glow,
  range,
  cos,
  deg,
  gpu,
  mesh,
  polar,
  arrow,
} from './kit'
const sunlight = /* glsl */ `
 const float planet=6371.;
 const float shell=6441.;
 uniform float elevation,aerosol;
 const vec3 blue=vec3(.0058,.0135,.0331);
 float untilExit(vec3 p,vec3 ray){
  float t=dot(p,ray);
  return max(0.,sqrt(t*t+shell*shell-dot(p,p))-t);
 }
 vec2 density(vec3 p){
  return exp(-max(.0,length(p)-planet)/vec2(8.,1.4));
 }
 void main(){
  vec3 start=vec3(0.,planet+.06,0.);
  float pitch=(st.y-.14)*1.59;
  float yaw=(st.x-.59)*2.76;
  vec3 view=vec3(cos(pitch)*sin(yaw),sin(pitch),cos(pitch)*cos(yaw));
  vec3 sun=vec3(.0,sin(elevation),cos(elevation));
  float mu=dot(view,sun);
  vec3 haze=vec3(.019*aerosol);
  float rayleigh=3.*(1.+mu*mu)/50.265;
  float phase=.4375/(12.566*pow(1.5625-1.5*mu,1.5));
  vec3 radiance=vec3(0.);
  vec2 path=vec2(0.);
  float ds=untilExit(start,view)/14.;
  for(int j=0;j<14;j++){
   vec3 q=start+view*(float(j)+.5)*ds;
   vec2 segment=density(q)*ds;
   float stepSun=untilExit(q,sun)/6.;
   vec2 light=vec2(.0);
   for(int i=0;i<6;i++)light+=stepSun*density(q+sun*(float(i)+.5)*stepSun);
   vec2 total=light+path+.5*segment;
   vec3 transmission=exp(-blue*total.x-haze*total.y);
   radiance+=(blue*rayleigh*segment.x+haze*phase*segment.y)*transmission;
   path+=segment;
  }
  vec3 solar=exp(-blue*path.x-haze*path.y);
  radiance+=solar*1.6*smoothstep(.9982,.9988,mu);
  vec3 c=pow(1.-exp(-15.*radiance),vec3(.48));
  if(st.y<.14+.022*sin(18.*yaw)+.024*cos(26.*yaw)+.013*sin(42.*yaw))
    c=vec3(.043,.079,.13)+.12*sin(elevation);
  gl_FragColor=vec4(c,1.);
 }`
function direct({ root, a, b }: Study) {
  const factors = [0.0058, 0.0135, 0.0331]
  const trans = (coefficient: number, t: number) => Math.exp(-t * (coefficient + b * 0.000087))
  const disk = new T.Color(...(factors.map((c) => trans(c, a)) as [number, number, number]))
  const material = new T.MeshBasicMaterial({ color: disk })
  sphere(root, v(2.31), 0.713, material)
  ring(root, v(2.31), 0.759, 0.021, glow(0x5782ae))
  for (let i = 0; i < 3; i++) {
    const y = 0.73 - 0.73 * i
    const channel = [0xff302e, 0x33f263, 0x368cff][i]
    const color = new T.Color(channel)
    sphere(root, v(-2.87, y), 0.194, glow(channel))
    const geometry = new T.PlaneGeometry(3.96, 0.29, 72, 1)
    const pos = geometry.attributes.position
    const rgb = range(pos.count).flatMap((j) =>
      color
        .clone()
        .multiplyScalar(trans(factors[i], a * (0.5 + pos.getX(j) / 3.96)))
        .toArray(),
    )
    geometry.setAttribute('color', new T.Float32BufferAttribute(rgb, 3))
    const band = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide })
    cuboid(root, v(-0.63, y, -0.083), 4.09, 0.39, 0.09, 0x192640)
    mesh(root, geometry, v(-0.63, y), band)
  }
  return 'Direct RGB transmission · ' + factors.map((c) => (100 * trans(c, a)).toFixed(1) + '%').join(' / ')
}
function phase({ root, a, b }: Study) {
  const g = a * 0.01
  const value = (mu: number) => (1 - g * g) / (1 + g * g - 2 * g * mu) ** 1.5
  const peak = value(Math.sign(g))
  const geo = new T.SphereGeometry(1, 72, 46)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const p = v().fromBufferAttribute(pos, i)
    p.multiplyScalar((value(p.x) / peak) * 1.08)
    pos.setXYZ(i, p.x, p.y, p.z)
  }
  geo.computeVertexNormals()
  mesh(
    root,
    geo,
    v(),
    new T.MeshStandardMaterial({
      color: aqua,
      transparent: true,
      opacity: 0.46,
      depthWrite: false,
      side: T.DoubleSide,
    }),
  )
  mesh(
    root,
    geo,
    v(),
    new T.MeshBasicMaterial({
      color: aqua,
      wireframe: true,
      opacity: 0.13,
      transparent: true,
      depthWrite: false,
    }),
  )
  ring(root, v(), 1.08, 0.012, glow(ocean))
  arrow(root, v(-2.97), v(-1.32), snow, 0.044)
  arrow(root, v(), polar(b * deg, 1.36), gold, 0.03)
  sphere(root, v(), 0.065, glow(snow))
  const measured = polar(b * deg, (1.08 * value(cos(b * deg))) / peak, 0.05)
  ring(root, measured, 0.088, 0.022, glow(snow))
  ring(root, measured, 0.114, 0.013, glow(ocean))
  return 'Observer at ' + b + '° · ' + value(cos(b * deg)).toFixed(2) + '× isotropic intensity'
}
export function atmosphere(s: Study) {
  if (s.id === 216) return direct(s)
  if (s.id === 217) return phase(s)
  gpu(s.root, sunlight, { elevation: { value: s.a * deg }, aerosol: { value: s.b * 0.01 } })
  return s.a + '° sun elevation · 14 view steps × 6 sun samples'
}
