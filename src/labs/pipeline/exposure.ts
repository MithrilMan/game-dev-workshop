import { CanvasTexture, Mesh, PlaneGeometry, ShaderMaterial, SRGBColorSpace } from 'three'
import { tunnel, shadow } from './tunnel'
import type { Study } from '../../worlds/primitives'

export function exposure(root: Study['root']) {
  const { sun, wall, meter } = tunnel()
  const texture = (c: HTMLCanvasElement) => {
    const t = new CanvasTexture(c)
    t.colorSpace = SRGBColorSpace
    return t
  }
  const uniforms = {
    outside: { value: texture(sun.canvas) },
    inside: { value: texture(wall.canvas) },
    radius: { value: 0 },
    gain: { value: 1 },
  }
  const mat = new ShaderMaterial({
    uniforms,
    vertexShader:
      'varying vec2 v;void main(){v=vec2(uv.x,1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `
 varying vec2 v;
 uniform sampler2D outside,inside;
 uniform float radius,gain;
 void main(){
 float d=length((v-vec2(.5,.57))*vec2(1.6,1.))+max(v.y-.625,0.)*1.6;
 vec2 p=vec2(v.x,1.-v.y);
 vec3 light=mix(texture2D(outside,p).rgb,texture2D(inside,p).rgb*${shadow},smoothstep(radius,radius+.01,d));
 gl_FragColor=vec4(light*gain,1.);
 #include <colorspace_fragment>
 }`,
  })
  root.add(new Mesh(new PlaneGeometry(6.6, 3.3), mat))
  return (a: number, b: number) => {
    const { mean, target, gain, r } = meter(a, b)
    uniforms.radius.value = r
    uniforms.gain.value = gain
    return (
      (b / 100).toFixed(2) +
      ' s · Meter ' +
      mean.toFixed(4) +
      ' · Target ' +
      target.toFixed(2) +
      '× · Exposure now ' +
      gain.toFixed(2) +
      '×'
    )
  }
}
