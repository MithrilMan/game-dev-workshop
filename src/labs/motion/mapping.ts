import type { Study } from '../../worlds/primitives'
import * as T from 'three'
import {
  amber,
  gold,
  ink,
  ocean,
  snow,
  v,
  sphere,
  cuboid,
  batch,
  glow,
  cos,
  sin,
  rand,
  deg,
  gpu,
  plane,
  texture,
} from './kit'
import { noise } from './noise'
const portal = /* glsl */ `
 uniform float spokes,twist;
 void main(){
  vec2 p=(st-.5)*vec2(4.,2.);
  bool wrapped=p.x>0.;
  p.x-=wrapped?1.:-1.;
  float r=wrapped?length(p):p.y+.5;
  float u=wrapped?atan(p.y,p.x)/6.2831853:p.x*.5;
  float wave=spokes*(u+r*twist/6.2831853);
  float mask=wrapped?smoothstep(.03,.24,r)*(1.-smoothstep(.74,.87,r)):smoothstep(.01,.08,r)*(1.-smoothstep(.92,1.,r));
  float band=pow(.5+.5*cos(wave*6.2831853),6.);
  vec3 c=mix(vec3(.08,.27,.39),vec3(.2,.94,.96),band);
  c=mix(c,vec3(1.,.72,.35),pow(.5+.5*cos(24.*r),5.));
  gl_FragColor=vec4((vec3(.055,.078,.15)+mask*c)*smoothstep(.0,.018,abs(st.x-.5)),1.);
 }`
const soft = /* glsl */ `
 uniform float center,depth;
 void main(){
  vec2 p=(st-.5)*vec2(4.,2.);
  bool softSide=p.x>0.;
  p.x-=softSide?1.:-1.;
  p *= 1.35;
  float gap=p.y+.25+.14*p.x;
  vec3 color=mix(vec3(.09,.13,.22),vec3(.026,.05,.13),st.y);
  if(gap<=0.)color=vec3(.12,.22,.33)+.025*floor(fract(p.x*4.+.8*gap)*3.);
  vec2 uv=p-vec2(0.,center);
  float puff=1.-smoothstep(.06,.72,length(uv)+.37*(fbm(uv*5.)-.46));
  puff*=step(0.,gap)*(softSide?smoothstep(0.,depth,gap):1.);
  color=mix(color,vec3(1.,.74,.35)+vec3(.0,.27,.48)*fbm(uv*8.),puff);
  gl_FragColor=vec4(color,1.);
 }`
const flow = /* glsl */ `
 uniform float phase,power;
 vec3 water(vec2 pos){
  float veins=sin(26.*pos.x+3.*fbm(pos*5.)+1.4*pos.y);
  float foam=pow(max(veins,0.),6.);
  return mix(vec3(.05,.18,.27)+fbm(pos*9.)*vec3(.05,.35,.32),vec3(1.,.82,.38),foam);
 }
 void main(){
  vec2 p=(st-.5)*vec2(4.,2.);
  bool blend=p.x>0.;
  p.x-=blend?1.:-1.;
  vec2 velocity=vec2(-p.y,p.x)*exp(-dot(p,p)*2.)*power;
  float t=fract(phase+.5);
  vec3 c=water(p-velocity*phase);
  if(blend)c=mix(c,water(p-velocity*t),abs(2.*phase-1.));
  gl_FragColor=vec4(c,1.);
 }`
const shimmer = /* glsl */ `
 uniform float amount,phase;
 uniform sampler2D rails;
 void main(){
  vec2 q=st;
  float mask=exp(-92.*(q.x-.5)*(q.x-.5))*smoothstep(.11,.26,q.y)*(1.-smoothstep(.54,.98,q.y));
  vec2 turb=vec2(fbm(q*vec2(15.,4.)-vec2(.0,phase)),fbm(q*vec2(21.,7.)-vec2(.0,phase)))-.5;
  vec3 color=texture2D(rails,clamp(q+turb*mask*amount*vec2(.14,.11),.001,.999)).rgb;
  gl_FragColor=vec4(color+mask*vec3(.14,.035,.01),1.);
  #include <colorspace_fragment>
 }`
function furnace({ root, a, b }: Study) {
  const backdrop = texture(
    (ctx) => {
      const sky = ctx.createLinearGradient(0, 0, 0, 512)
      sky.addColorStop(0, '#1b284d')
      sky.addColorStop(1, '#ffb355')
      ctx.fillStyle = sky
      ctx.fillRect(0, 0, 1024, 512)
      for (let i = 0; i < 32; i++) {
        const h = 87 + rand(i * 0.15) * 198
        ctx.fillStyle = '#24466a'
        ctx.fillRect(i * 32, 512 - h, 32, h)
        ctx.fillStyle = '#7ed6d8'
        for (let j = 0; j < h - 20; j += 19)
          if (rand(i * 0.18 + j) > 0.4) ctx.fillRect(i * 32 + 4, 512 - j - 12, 9, 7)
      }
      ctx.fillStyle = '#101c2f'
      for (let i = 0; i < 16; i++) ctx.fillRect(i * 64 + 25, 91, 9, 422)
      for (let i = 0; i < 4; i++) ctx.fillRect(0, 92 + i * 90, 1024, 14)
      ctx.fillStyle = '#a5e8f0'
      ctx.fillRect(0, 94, 1024, 3)
    },
    1024,
    512,
  )
  gpu(root, noise + shimmer, {
    amount: { value: a * 0.01 },
    phase: { value: b * 0.01 },
    rails: { value: backdrop },
  })
  cuboid(root, v(0, -1.47, 0.15), 3.21, 0.36, 0.33, ocean)
  for (let i = 0; i < 7; i++) cuboid(root, v((i - 3) * 0.255, -1.22, 0.37), 0.19, 0.095, 0.15, glow(gold))
  return 'UV disturbance · ' + a + '% strength'
}
function stone({ root, sun }: Study) {
  sun.intensity = 0.24
  for (let i = 0; i < 7; i++)
    for (let j = 0; j < 13; j++) {
      const depth = 0.18 + rand(i * 32 + j) * 0.11
      cuboid(
        root,
        v((j - 6) * 0.61 + (i % 2) * 0.3, (i - 3) * 0.57, -0.22 + depth / 2),
        0.595,
        0.555,
        depth,
        0x33465a,
      )
    }
}
function cookie(study: Study) {
  const { root, a, b } = study
  stone(study)
  for (const x of [-1.25, 1.52]) {
    cuboid(root, v(x, 0, 0.37), 0.39, 3.8, 0.74, 0x455b70)
    for (const y of [-1.18, 1.18]) cuboid(root, v(x, y, 0.37), 0.56, 0.31, 0.89, 0x4a6179)
  }
  const map = texture((ctx) => {
    ctx.fillStyle = 'black'
    ctx.fillRect(0, 0, 512, 512)
    ctx.fillStyle = '#fff'
    ctx.translate(256, 256)
    ctx.rotate(b * deg)
    const period = 512 / a
    for (let i = -a; i <= a; i++) ctx.fillRect(period * (i - 0.31), -450, period * 0.62, 900)
  })
  const spot = new T.SpotLight(0xffbf70, 415, 10, 0.53, 0.19)
  spot.position.set(-2.31, 0.84, 3.86)
  spot.target.position.set(0.13, -0.11, 0)
  spot.map = map
  root.add(spot, spot.target)
  cuboid(root, v(-2.76, 0.99, 0.67), 0.81, 0.81, 0.095, ink)
  plane(root, v(-2.76, 0.99, 0.729), 0.73, 0.73, new T.MeshBasicMaterial({ map, color: amber }))
  return 'Cookie preview at top left · ' + b + '° rotation'
}
function fireflies(study: Study) {
  const { root, a, b } = study
  stone(study)
  const t = a * 0.01
  const small: T.Vector3[] = []
  for (let i = 0; i < 46; i++) {
    const bright = i < 3
    const p = v(
      bright ? (i - 1) * 1.83 + 0.28 * sin(i * 7 + 4 * t) : rand(7.11 * i) * 5.78 - 2.89,
      bright ? -0.98 + 1.95 * t + 0.37 * cos(4.21 * i) : ((rand(i * 0.18) + 0.37 * t) % 1) * 2.7 - 1.35,
      0.41 + 0.24 * rand(i),
    )
    if (bright) {
      sphere(root, p, 0.078, glow(snow))
      sphere(root, p, 0.153, glow(gold, 0.27))
      const light = new T.PointLight(0xff9a34, b * 0.14 * (1 - 0.83 * t), 2.6)
      light.position.copy(p)
      light.position.z += 0.09
      root.add(light)
    } else small.push(p)
  }
  batch(root, small, 0.026, gold)
  return '46 embers · 3 lamps · ' + Math.round(b * (1 - 0.83 * t)) + '% remaining power'
}
export function mapping(s: Study) {
  const { id, root, a, b } = s
  if (id === 184) return furnace(s)
  if (id === 186) return cookie(s)
  if (id === 187) return fireflies(s)
  if (id === 181) {
    gpu(root, portal, { spokes: { value: a }, twist: { value: b * deg } })
    return 'Flat UV bands → ' + a + ' radial repetitions'
  }
  cuboid(root, v(0, 0, 0.08), 0.035, 3.32, 0.04, ink)
  if (id === 182) {
    gpu(root, noise + soft, { center: { value: a * 0.01 }, depth: { value: b * 0.01 } })
    return 'Center gap ' + (25 + a) + ' cm · right fades over ' + b + ' cm'
  }
  gpu(root, noise + flow, { phase: { value: a * 0.01 }, power: { value: b * 0.01 } })
  return (
    'Right blend · ' + (100 - Math.abs(2 * a - 100)) + '% first cycle · ' + Math.abs(2 * a - 100) + '% second'
  )
}
