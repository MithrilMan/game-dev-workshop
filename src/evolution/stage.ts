import * as T from 'three'
import { Batch } from './geometry'
import { comparison } from './comparison'
import { screenVertex, compare } from './shaders'

export type P = [number, number, number]
export type SetPiece = {
  build: (b: Batch) => void
  camera: (t: number, shot: number) => [P, P]
  sky: number
  fragment: string
  vertex?: string
  post?: string
  extra?: (b: Batch) => void
  // Additional geometry can be captured alone for an occluded silhouette or water normals.
  buffer?: boolean
  update?: (g: T.BufferGeometry, t: number) => void
  functions?: string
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
const common = `
uniform float t;
uniform int mask;
uniform vec2 size;
uniform vec3 eye;
uniform mat4 vp,invVP;
bool on(int bit){return (mask & bit)!=0;}
float sat(float v){return clamp(v,0.,1.);}
float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
vec2 projectUV(vec3 p){vec4 q=vp*vec4(p,1.);return .5+.5*q.xy/q.w;}
vec3 unproject(vec2 q,float d){vec4 v=invVP*vec4(vec3(q,d)*2.-1.,1.);return v.xyz/v.w;}
`
const varying = 'varying vec3 world,n,tint;flat varying float tag,lit;'
export function createStage(canvas: HTMLCanvasElement, scene: SetPiece) {
  const context = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    powerPreference: 'high-performance',
  })
  if (!context) throw Error('WebGL 2 unavailable')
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
  const uniforms = {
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
      varying +
      `
 attribute vec3 paint;attribute float lamp,kind;
 void main(){
 vec3 p=position;tag=kind;tint=paint;lit=lamp;n=normal;
 ` +
      (scene.vertex ?? '') +
      `
 world=p;gl_Position=vp*vec4(p,1.);}`,
    fragmentShader:
      head +
      varying +
      `
 void main(){vec3 p=world,N=normalize(n)*(gl_FrontFacing?1.:-1.),V=normalize(eye-p);
 vec3 c=tint;float a=1.;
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
 void main(){vec2 uv=coord;vec3 p=at(uv);vec4 raw=texture2D(image,uv);vec3 c=raw.rgb;
 ` +
      (scene.post ?? '') +
      `
 gl_FragColor=vec4(c,1.);}`,
  })
  const divider = new T.ShaderMaterial({
    vertexShader: screenVertex,
    fragmentShader: compare,
    uniforms: { before: { value: before.texture }, after: { value: after.texture }, divider: { value: 0 } },
  })
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), finish)
  quad.frustumCulled = false
  function pass(mat: T.ShaderMaterial, out: T.WebGLRenderTarget | null) {
    quad.material = mat
    renderer.setRenderTarget(out)
    renderer.render(quad, camera)
  }
  function pose(t: number, shot: number) {
    uniforms.t.value = t
    const [pos, aim] = scene.camera(t, shot)
    camera.position.set(...pos)
    camera.lookAt(...aim)
    camera.updateMatrixWorld()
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
    ...comparison(
      canvas,
      renderer,
      size,
      before,
      after,
      pose,
      render,
      (w, h) => targets.forEach((a) => a.setSize(w, h)),
      (split) => {
        divider.uniforms.divider.value = split
        pass(divider, null)
      },
    ),
    dispose() {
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
