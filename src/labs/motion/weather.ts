import type { Study } from '../../worlds/primitives'
import * as T from 'three'
import {
  gold,
  snow,
  v,
  mesh,
  sphere,
  glow,
  ring,
  stick,
  min,
  max,
  rand,
  deg,
  gpu,
  plane,
  texture,
} from './kit'

const forest = /*glsl*/ `
 uniform sampler2D trees;
 uniform float center,gain;
 float sky(vec2 uv){
  return texture2D(trees,uv).r;
 }
 void main(){
  vec2 sun=vec2(.5+center*.5,.78);
  vec2 dir=sun-st;
  float dist=length(dir*vec2(2.,1.));
  float glare=exp(-5.*dist);
  vec3 c=mix(vec3(.81,.37,.31),vec3(.16,.29,.51),st.y);
  c+=glare*vec3(1.,.73,.34);
  c+=vec3(.85,.76,.53)*(1.-smoothstep(.064,.071,dist));
  c=mix(vec3(.041,.114,.154),c,sky(st));
  float amount=0.;
  for(int j=0;j<32;j++){
   float t=(float(j)+.5)/32.;
   vec2 sampleUV=st+dir*t*.83;
   amount+=sky(sampleUV)*(.32+.68*t);
  }
  c+=vec3(1.,.65,.32)*gain*amount/16.*exp(-dist*1.1);
  gl_FragColor=vec4(c,1.);
 }`
function treeMask() {
  return texture(
    (ctx) => {
      ctx.fillStyle = 'white'
      ctx.fillRect(0, 0, 1024, 512)
      ctx.fillStyle = 'black'
      ctx.fillRect(0, 411, 1024, 101)
      for (let i = 0; i < 32; i++) {
        const x = i * 32 + rand(i) * 19,
          h = 145 + rand(i * 0.42) * 270
        ctx.fillRect(x - 6, 500 - h, 12, h)
        for (let j = 0; j < 5; j++) {
          const r = 19 + j * 8,
            top = 450 - h + j * h * 0.143
          ctx.beginPath()
          ctx.moveTo(x, top)
          ctx.lineTo(x - r, top + h * 0.29)
          ctx.lineTo(x + r, top + h * 0.29)
          ctx.fill()
        }
      }
    },
    1024,
    512,
  )
}
const ridges = /*glsl*/ `
 uniform float shift,tilt;
 varying vec3 p, terrainNormal;
 float cloud(vec2 q){
  float d=100.;
  d=min(d,length(q-vec2(-.43,.026))-.49);
  d=min(d,length(q-vec2(.18,.15))-.63);
  d=min(d,length(q-vec2(.77,-.01))-.28);
  return 1.-smoothstep(-.07,.08,d);
 }
 void main(){
  vec3 n=normalize(terrainNormal);
  vec2 hit=p.xz+vec2(tan(tilt)*(1.02-p.y)-shift,0.);
  float shadow=cloud(hit);
  float lighting=max(0.,dot(n,normalize(vec3(tan(tilt),1.,0.))))*(1.-shadow*.94);
  vec3 ground=mix(vec3(.13,.41,.42),vec3(.72,.79,.38),smoothstep(-.61,.14,p.y));
  vec3 color=ground*lighting+vec3(.053,.169,.24);
  gl_FragColor=vec4(color,1.);
 }`
function cloudShade({ root, sun, a, b }: Study) {
  const terrain = new T.PlaneGeometry(7.5, 6.8, 112, 104)
  const height = (x: number, z: number) =>
    -0.52 + 0.21 * Math.sin(x * 3 + z * 1.87) + 0.09 * Math.sin(z * 6.4 + x * 4)
  const vertices = terrain.attributes.position
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i)
    const z = -vertices.getY(i)
    vertices.setXYZ(i, x, height(x, z), z)
  }
  terrain.computeVertexNormals()
  const m = new T.ShaderMaterial({
    uniforms: { shift: { value: a * 0.01 }, tilt: { value: b * deg } },
    vertexShader: `
   varying vec3 p, terrainNormal;
   void main(){
    p=position;
    terrainNormal=normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,
    fragmentShader: ridges,
    side: T.DoubleSide,
  })
  const ground = mesh(root, terrain, v(0, -0.091, 0), m)
  ground.rotation.x = 0.32
  sun.position.set(Math.tan(b * deg), 1, 0).applyEuler(ground.rotation)
  plane(root, v(0, 0, -3.1), 6.6, 3.3, glow(0x4077a3))
  for (const [x, z, r] of [
    [-0.43, 0.026, 0.49],
    [0.18, 0.15, 0.63],
    [0.77, -0.01, 0.28],
  ]) {
    const cloud = sphere(ground, v(a * 0.01 + x, 1.02, z), r, snow)
    cloud.scale.y = 0.68
  }
  // Stop the blocked ray when it meets the hillside, even from a low camera angle.
  const source = v(a * 0.01 + 0.18, 1.02, 0.15)
  for (let j = 0; j < 20; j++) {
    const drop = j * 0.1
    const point = source.clone().add(v(-Math.tan(b * deg) * drop, -drop, 0))
    if (point.y < height(point.x, point.z)) break
    sphere(ground, point, 0.021, glow(gold))
  }
  return 'Flat-ground shift · ' + (-Math.tan(b * deg) * 1.54).toFixed(2) + ' m from cloud center'
}
function pollen({ root, a, b }: Study) {
  const shader = /*glsl*/ `
 uniform sampler2D trees;
 void main(){
  float mask=texture2D(trees,st).r;
  float edge=abs(st.x-.48-st.y*.29);
  float beam=1.-smoothstep(.03,.24,edge);
  vec3 field=mix(vec3(.019,.084,.109),vec3(.04,.31,.33),st.y);
  field+=beam*vec3(.23,.17,.03)*(.44+.56*st.y);
  gl_FragColor=vec4(field+mask*vec3(.24,.23,.09),1.);
 }`
  gpu(root, shader, { trees: { value: treeMask() } }, 6.6, 3.3, v(0, 0, -1.7))
  const base = new T.IcosahedronGeometry(1, 1)
  const motes = new T.InstancedMesh(base, glow(snow), a)
  for (let i = 0; i < a; i++) {
    const tracked = i < 2
    const z = tracked ? 1 + 3 * i : 1 + 3.1 * rand(i * 0.53)
    const home = tracked ? 0.5 : (rand(i * 3.86) - 0.5) * 7.4
    const x = home - (b * 0.01) / z
    const y = tracked ? -0.52 + i * 0.86 : (rand(i * 2.7) - 0.5) * 3.11
    if (tracked) {
      const current = v(x, y, 1.22 - z * 0.59)
      const origin = current.clone().setX(home)
      ring(root, current, 0.105, 0.012, glow(snow))
      if (b) stick(root, origin, current, 0.009, glow(gold))
    }
    const distance = Math.abs(x / 6.6 + 0.02 - (y / 3.3 + 0.5) * 0.29)
    const edge = max(0, min(1, (3.25 - Math.abs(x)) * 2.3))
    const radius = (edge * (tracked ? 0.055 : 0.013 + 0.033 * rand(i * 4.54))) / z
    const m = new T.Matrix4().makeScale(radius, radius, radius).setPosition(x, y, 1.22 - z * 0.59)
    motes.setMatrixAt(i, m)
    motes.setColorAt(
      i,
      new T.Color(distance < 0.18 ? gold : 0x5caea8).multiplyScalar(distance < 0.13 ? 1.46 : 0.62),
    )
  }
  root.add(motes)
  return a + ' suspended motes · ' + b + ' cm camera shift'
}
const clouds = /*glsl*/ `
 precision highp sampler3D;
 uniform sampler3D lookup;
 uniform float erosion,darkness;
 float density(vec3 p){
  float broad=texture(lookup,p*.078+.21).r;
  float detail=texture(lookup,p*.23+.54).r;
  float fine=texture(lookup,p*.63+.41).r;
  float profile=1.-smoothstep(.07,.87,abs(p.y-.05+.16*sin(1.91*p.x)));
  float band=1.-smoothstep(.89,1.43,abs(p.z));
  float field=(broad*.71+detail*.29)*profile*band;
  return clamp((field-.223-erosion*(.12+.31*fine))*4.,0.,1.);
 }
 void main(){
  vec3 color=mix(vec3(.69,.75,.91),vec3(.093,.34,.65),st.y);
  vec3 sun=normalize(vec3(-.69,.75,-.16));
  float t=1.;
  vec3 lit=vec3(0.);
  for(int j=0;j<28;j++){
   vec3 p=vec3((st-.5)*vec2(6.6,2.4),-1.42+.105*float(j));
   float d=density(p);
   if(d>.003){
    float shadow=density(p+.21*sun)+density(p+.41*sun)+density(p+.61*sun);
    float trans=exp(-darkness*shadow*.83);
    float segment=exp(-.39*d);
    lit+=t*(1.-segment)*(vec3(.29,.39,.61)+trans*vec3(.74,.61,.41));
    t*=segment;
   }
   if(t<.012)break;
  }
  gl_FragColor=vec4(lit+color*t,1.);
 }`
function cloudLayer({ root, a, b }: Study) {
  const bytes = Uint8Array.from({ length: 32 ** 3 }, (_, i) => 255 * rand(i * 0.0186))
  const texture = new T.Data3DTexture(bytes, 32, 32, 32)
  texture.minFilter = T.LinearFilter
  texture.magFilter = T.LinearFilter
  texture.format = T.RedFormat
  texture.needsUpdate = true
  texture.wrapS = T.RepeatWrapping
  texture.wrapT = T.RepeatWrapping
  texture.wrapR = T.RepeatWrapping
  gpu(root, clouds, {
    lookup: { value: texture },
    erosion: { value: a * 0.01 },
    darkness: { value: b * 0.01 },
  })
  return '28 view steps · 3 sun probes per occupied step'
}
export function weather(s: Study) {
  switch (s.id) {
    case 209:
      gpu(s.root, forest, {
        trees: { value: treeMask() },
        center: { value: s.a * 0.01 },
        gain: { value: s.b * 0.01 },
      })
      return '32 radial samples · ' + s.b + '% shaft gain'
    case 210:
      return cloudShade(s)
    case 211:
      return pollen(s)
    default:
      return cloudLayer(s)
  }
}
