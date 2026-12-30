import * as T from 'three'
import { loadScenery, type Scenery } from './models'
import { base } from '../catalog'
import { loadActors, skinning, type Cast } from './actors'
import { Batch } from './geometry'
import type { View } from './sequence'
import { applyView, comparison } from './comparison'
import { screenVertex, compare } from './shaders'

export type P = [number, number, number]
export type SetPiece = {
  build: (b: Batch) => void
  camera: (t: number, shot: number) => [P, P]
  vista?: string
  ground?: 'terrain' | 'shops'
  prop?: Cast
  scenery?: Scenery
  // Leave unset when surface detail is part of the scene at every step.
  normalLayer?: number
  sky: number
  fragment: string
  vertex?: string
  post?: string
  extra?: (b: Batch) => void
  // Additional geometry can be captured alone for an occluded silhouette or water normals.
  buffer?: boolean
  update?: (g: T.BufferGeometry, t: number) => void
  functions?: string
  // Only permanent casters. A skinned caster refreshes the map on pose changes.
  sunlight?: { direction: P; span: number; lastTag: number }
  lens?: number
}
export function oval(b: Batch, p: P, r: P, c: string | number, m = 10, n = 6) {
  const point = (i: number, j: number): P => {
    const a = (i * 2 * Math.PI) / m,
      h = (j / n - 0.5) * Math.PI
    return [
      p[0] + r[0] * Math.cos(a) * Math.cos(h),
      p[1] + r[1] * Math.sin(h),
      p[2] + r[2] * Math.sin(a) * Math.cos(h),
    ]
  }
  for (let j = 0; j < n; j++)
    for (let i = 0; i < m; i++) b.face(c, point(i, j), point(i, j + 1), point(i + 1, j + 1), point(i + 1, j))
}
export function hoop(
  b: Batch,
  x: number,
  y: number,
  z: number,
  r: number,
  w: number,
  c: string | number,
  n = 36,
) {
  const point = (i: number): P => [
    x + r * Math.cos((i * 2 * Math.PI) / n),
    y + r * Math.sin((i * 2 * Math.PI) / n),
    z,
  ]
  for (let i = 0; i < n; i++) b.tube(point(i), point(i + 1), w, c, w, 6)
}
// Ridged, irregular background geology. Rings share vertices so the silhouette
// holds up when the player switches to the side or high cameras.
export function crag(b: Batch, p: P, scale: P, color: number, seed: number, sides = 13) {
  const point = (i: number, j: number): P => {
    const a = (2 * Math.PI * (i % sides)) / sides
    const h = j / 6
    const r =
      (1 - 0.84 * h ** 3) * (0.83 + 0.12 * Math.sin(a * 5 + seed) + 0.08 * Math.sin(a * 3 + seed * 3 + h * 4))
    return [
      p[0] + scale[0] * (r * Math.cos(a) + 0.21 * Math.sin(seed) * h),
      p[1] + scale[1] * h * (0.96 + 0.05 * Math.sin(a * 4 + seed)),
      p[2] + scale[2] * r * Math.sin(a),
    ]
  }
  for (let i = 0; i < sides; i++) {
    for (let j = 0; j < 6; j++)
      b.face(color, point(i, j), point(i, j + 1), point(i + 1, j + 1), point(i + 1, j))
    b.face(
      color,
      point(i, 6),
      [p[0] + scale[0] * 0.21 * Math.sin(seed), p[1] + scale[1], p[2]],
      point(i + 1, 6),
    )
  }
}
const common = `
uniform sampler2D vista,ground;
vec3 panorama(vec3 ray, float width, float level) {
 vec2 uv=vec2(atan(ray.x,-ray.z),asin(clamp(ray.y,-1.,1.))*2.4)/width+vec2(.5,level);
 return texture2D(vista,uv).rgb;
}
uniform float t;
uniform int mask;
uniform vec2 size;
uniform vec3 eye;
uniform mat4 vp,invVP;
bool on(int bit){return (mask & bit)!=0;}
float sat(float v){return clamp(v,0.,1.);}
float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
float grain(vec2 q){
 return .55*noise(q)+.27*noise(q*2.13)+.13*noise(q*4.32)+.05*noise(q*9.41);
}
vec2 projectUV(vec3 p){vec4 q=vp*vec4(p,1.);return .5+.5*q.xy/q.w;}
vec3 unproject(vec2 q,float d){vec4 v=invVP*vec4(vec3(q,d)*2.-1.,1.);return v.xyz/v.w;}
`
const varying = 'varying vec3 world,n,tint; varying vec2 st;flat varying float tag,lit,isActor;'
export async function createStage(canvas: HTMLCanvasElement, scene: SetPiece) {
  const context = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    powerPreference: 'high-performance',
  })
  if (!context) throw Error('WebGL 2 unavailable')
  const load = (name: string) => new T.TextureLoader().loadAsync(base + '/scenery/' + name + '.webp')
  const [vista, ground, prop, scenery] = await Promise.all([
    scene.vista ? load(scene.vista) : null,
    scene.ground ? load(scene.ground) : null,
    scene.prop ? loadActors(scene.prop) : null,
    scene.scenery ? loadScenery(scene.scenery) : null,
  ])
  if (vista) vista.wrapS = T.MirroredRepeatWrapping
  if (ground) ground.anisotropy = 4
  const renderer = new T.WebGLRenderer({ canvas, context })
  const size = new T.Vector2(),
    camera = new T.PerspectiveCamera(scene.lens ?? 48, 16 / 9, 0.15, 160)
  const vp = new T.Matrix4(),
    invVP = vp.clone()
  const before = new T.WebGLRenderTarget(),
    after = before.clone(),
    image = before.clone(),
    aux = before.clone()
  image.depthTexture = new T.DepthTexture(1, 1)
  aux.depthTexture = new T.DepthTexture(1, 1)
  const sun = scene.sunlight
  const lightVP = new T.Matrix4()
  const shadow = sun
    ? new T.WebGLRenderTarget(1536, 1536, {
        depthTexture: new T.DepthTexture(1536, 1536),
      })
    : null
  const uniforms = {
    skin: { value: prop?.color ?? scenery?.color ?? null },
    skinDetail: { value: prop?.normal ?? scenery?.normal ?? null },
    poses: { value: prop?.poses ?? null },
    mouth: { value: prop?.origin ?? null },
    vista: { value: vista },
    ground: { value: ground },
    lightVP: { value: lightVP },
    relief: { value: shadow?.depthTexture ?? null },
    t: { value: 0 },
    mask: { value: 0 },
    size: { value: size },
    eye: { value: camera.position },
    vp: { value: vp },
    invVP: { value: invVP },
  }
  const head = common + (scene.functions ?? '')
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms,
    vertexShader:
      head +
      skinning +
      varying +
      `
 attribute vec3 paint;attribute float lamp,kind;
 void main(){
 isActor=0.;vec3 p=position;tag=kind;tint=paint;lit=lamp;n=normal;st=uv;
 #ifdef USE_INSTANCING
 isActor=1.;mat4 actor=actorMatrix();p=(actor*vec4(p,1.)).xyz;
 n=mat3(actor)*normal;lit=0.;
 #else
 if(kind<0.){p=(modelMatrix*vec4(p,1.)).xyz;n=mat3(modelMatrix)*normal;lit=0.;}
 #endif
 ` +
      (scene.vertex ?? '') +
      `
 world=p;gl_Position=vp*vec4(p,1.);}`,
    fragmentShader:
      head +
      varying +
      `
// The four quarters share mip levels. Mirror each tile before looking up its
// inset rectangle, keeping the gradient continuous along the repeat seams.
vec3 tile(vec2 q,vec2 cell){
 vec2 st=abs(fract(q*.5)*2.-1.);
 return textureGrad(ground,(cell+.016+.968*st)*.5,dFdx(q)*.484,dFdy(q)*.484).rgb;
}
 uniform mat4 lightVP;
 uniform sampler2D relief,skin,skinDetail;
 // Derive a local frame from the deformed surface, including mirrored UVs.
 vec3 detail(vec3 N){
 vec3 x=dFdx(world), y=dFdy(world);
 vec2 s=dFdx(st),t=dFdy(st);
 vec3 a=cross(y,N),b=cross(N,x);
 vec3 T=a*s.x+b*t.x,B=a*s.y+b*t.y;
 float scale=inversesqrt(max(1.e-16,max(dot(T,T),dot(B,B))));
 vec3 m=texture2D(skinDetail,st).xyz*2.-1.;
 return normalize(N*max(.35,m.z)+.68*scale*(T*m.x+B*m.y));
 }
 float shade(vec3 pos,vec3 normal){
 vec3 uvz=(lightVP*vec4(pos+normal*.019,1.)).xyz*.5+.5;
 if(any(greaterThan(abs(uvz-.5),vec3(.497))))return 1.;
 float v=0.;
 for(int i=0;i<8;i++){
 float a=float(i)*2.39996;
 vec2 offset=vec2(cos(a),sin(a))*sqrt(float(i)+.25)*.00057;
 v+=step(uvz.z-.00036,texture2D(relief,uvz.xy+offset).r);
 }
 return v*.125;
 }
 void main(){vec3 p=world,N=normalize(n)*(gl_FrontFacing?1.:-1.),V=normalize(eye-p);
 if(isActor>0.)N=detail(N);
 vec3 painted=tag<0.?texture2D(skin,st).rgb:tint;
 vec3 c=painted;float a=1.;
 ${scenery?.normal ? `if(tag<0.${scene.normalLayer ? '&&on(' + scene.normalLayer + ')' : ''})N=detail(N);` : ''}
 ` +
      scene.fragment +
      `
 gl_FragColor=vec4(c,a);}`,
  })
  const terrain = new T.Scene(),
    extra = new T.Scene()
  function mesh(build: SetPiece['build']) {
    const b = new Batch()
    build(b)
    const obj = b.mesh(material)
    obj.frustumCulled = false
    return obj
  }
  const main = mesh(scene.build),
    second = scene.extra && mesh(scene.extra)
  terrain.add(main)
  scenery?.place(terrain, material)
  if (prop && scene.prop) {
    prop.place(terrain, material, scene.prop.placements.length)
    if (scene.prop.isolateFirst) prop.place(extra, material, 1)
  }
  let refreshShadow: (() => void) | undefined
  let shadowMaterial: T.ShaderMaterial | undefined
  if (sun && shadow) {
    const r = sun.span
    const light = new T.OrthographicCamera(-r, r, r, -r, 0.1, 80)
    light.position
      .set(...sun.direction)
      .normalize()
      .multiplyScalar(36)
    light.position.z -= 3
    light.lookAt(0, 0, -3)
    light.updateMatrixWorld()
    lightVP.multiplyMatrices(light.projectionMatrix, light.matrixWorldInverse)
    const depthOnly = new T.ShaderMaterial({
      uniforms: { poses: uniforms.poses },
      vertexShader:
        skinning +
        `attribute float kind; void main(){
 vec4 local=vec4(position,1.);
 #ifdef USE_INSTANCING
 local=actorMatrix()*local;
 #endif
 gl_Position=kind< -1.||kind>${sun.lastTag.toFixed(1)}?vec4(3.,3.,3.,1.):projectionMatrix*modelViewMatrix*local;}`,
      fragmentShader: 'void main(){gl_FragColor=vec4(1.);}',
      side: T.DoubleSide,
    })
    shadowMaterial = depthOnly
    function drawDepth() {
      terrain.overrideMaterial = depthOnly
      renderer.setRenderTarget(shadow)
      renderer.render(terrain, light)
      renderer.setRenderTarget(null)
      terrain.overrideMaterial = null
    }
    if (prop && sun.lastTag >= 1) refreshShadow = drawDepth
    else drawDepth()
  }
  if (second) (scene.buffer ? extra : terrain).add(second)
  const finish = new T.ShaderMaterial({
    uniforms: {
      ...uniforms,
      image: { value: image.texture },
      depth: { value: image.depthTexture },
      aux: { value: aux.texture },
      auxZ: { value: aux.depthTexture },
    },
    vertexShader: screenVertex,
    fragmentShader:
      head +
      `
 varying vec2 coord;uniform sampler2D image,depth,aux,auxZ;
 vec3 at(vec2 q){return unproject(q,texture2D(depth,q).r);}
 void main(){vec2 uv=coord;vec3 p=at(uv);vec4 raw=texture2D(image,uv);vec3 c=raw.rgb;float diagnostic=1.;
 ` +
      (scene.post ?? '') +
      `
 // Soft highlight shoulder and a small amount of peripheral falloff.
 c=max(c,vec3(0.));
 vec3 shoulder=max(c-.77,0.);
 c=min(c,vec3(.77))+.23*(1.-exp(-shoulder/.23));
 c*=1.-.19*smoothstep(.22,.7,length(coord-.5));
 gl_FragColor=vec4(c,diagnostic);}`,
  })
  const divider = new T.ShaderMaterial({
    vertexShader: screenVertex,
    fragmentShader: compare,
    uniforms: {
      before: { value: before.texture },
      after: { value: after.texture },
      divider: { value: 0 },
    },
  })
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), finish)
  quad.frustumCulled = false
  function pass(mat: T.ShaderMaterial, out: T.WebGLRenderTarget | null) {
    quad.material = mat
    renderer.setRenderTarget(out)
    renderer.render(quad, camera)
  }
  let lastTime = -1
  function pose(t: number, shot: number, free?: View) {
    if (lastTime !== t) {
      prop?.pose(t)
      refreshShadow?.()
      lastTime = t
    }
    uniforms.t.value = t
    const [pos, aim] = scene.camera(t, shot)
    camera.position.set(...pos)
    camera.lookAt(...aim)
    applyView(camera, free)
    vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    invVP.copy(vp).invert()
    if (second) scene.update?.(second.geometry, t)
  }
  const skyColor = new T.Color().setHex(scene.sky, T.LinearSRGBColorSpace)
  function render(mask: number, out: T.WebGLRenderTarget) {
    uniforms.mask.value = mask
    if (scene.buffer) {
      renderer.setClearColor(0, 0)
      renderer.setRenderTarget(aux)
      renderer.render(extra, camera)
    }
    renderer.setClearColor(skyColor, 1)
    renderer.setRenderTarget(image)
    renderer.render(terrain, camera)
    pass(finish, out)
  }
  const targets = [before, after, image, ...(scene.buffer ? [aux] : [])]
  return {
    // The compare pass samples only RGB. Read the unused alpha byte on demand
    // from the enabled pass, before edge filtering or the comparison wipe.
    probe(point: P) {
      const ndc = new T.Vector3(...point).project(camera)
      const x = Math.floor((ndc.x + 1) * size.x * 0.5)
      const y = Math.floor((ndc.y + 1) * size.y * 0.5)
      if (x < 0 || y < 0 || x >= size.x || y >= size.y) return
      const pixel = new Uint8Array(4)
      renderer.readRenderTargetPixels(after, x, y, 1, 1, pixel)
      return { x, y: size.y - y - 1, width: size.x, height: size.y, code: pixel[3] }
    },
    ...comparison(
      canvas,
      renderer,
      size,
      before,
      after,
      camera,
      pose,
      render,
      (w, h) => targets.forEach((a) => a.setSize(w, h)),
      (split) => {
        divider.uniforms.divider.value = split
        pass(divider, null)
      },
    ),
    dispose() {
      prop?.dispose()
      scenery?.dispose()
      shadowMaterial?.dispose()
      vista?.dispose()
      ground?.dispose()
      shadow?.dispose()
      main.geometry.dispose()
      second?.geometry.dispose()
      quad.geometry.dispose()
      for (const t of targets) t.dispose()
      if (!scene.buffer) aux.dispose()
      material.dispose()
      finish.dispose()
      divider.dispose()
      renderer.dispose()
    },
  }
}
