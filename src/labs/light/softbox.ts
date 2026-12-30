import { T, bar, shape } from './kit'
import type { Study } from '../../worlds/primitives'

// The mesh on the left shows the fixture face on. The rectangle used by the
// reflection test is in front of the paint sample, in meters relative to its center.
export function softbox({ root, a, b }: Study) {
  const w = a * 0.01,
    h = b * 0.01
  const stand = new T.Group()
  stand.position.x = -1.52
  root.add(stand)
  const metal = 0x51607c
  const box = (width: number, height: number, z: number, paint: number, lit = true) => {
    return shape(stand, new T.BoxGeometry(width, height, 0.08), 0, 0.22, z, paint, lit)
  }
  bar(stand, [0, -1.34, -0.16], [0, 0.22, -0.16], 0.047, metal, true)
  for (const s of [-1, 1]) bar(stand, [0, -1, -0.16], [0.52 * s, -1.39, 0.06], 0.043, metal, true)
  box(w + 0.16, h + 0.16, 0, metal)
  box(w + 0.086, h + 0.086, 0.042, 0x151928)
  box(w, h, 0.09, 0xfff0cc, false)

  const paint = new T.ShaderMaterial({
    uniforms: { halfSize: { value: new T.Vector2(w / 2, h / 2) } },
    vertexShader: `
      varying vec3 local;
      void main(){
        local=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec3 local;
      uniform vec2 halfSize;
      void main(){
        vec3 n=normalize(local);
        vec3 eye=vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z);
        vec3 r=reflect(-eye,n);
        // Keep the distance test homogeneous. Dividing by r.z here makes
        // derivatives explode where a reflection runs parallel to the light.
        vec2 offset=(local.xy-vec2(0.,1.16))*r.z+r.xy*(1.68-local.z);
        vec2 d=abs(offset)-halfSize*r.z;
        vec2 edge=max(fwidth(d),vec2(.0001));
        vec2 visible=1.-smoothstep(-.5*edge,.5*edge,d);
        float panel=visible.x*visible.y*step(.0001,r.z);
        // Fixed studio fill and clear-coat rim for orientation.
        float rim=pow(1.-clamp(dot(n,eye),0.,1.),4.);
        float fill=.12+.88*max(dot(n,normalize(vec3(-.6,.9,.42))),0.);
        vec3 color=vec3(.61,.009,.023)*fill*fill;
        color+=vec3(.075,.115,.22)*smoothstep(.0,.68,r.y)*.65;
        color+=rim*vec3(.44,.55,.72)*(.25+.75*smoothstep(-.6,.5,n.y));
        gl_FragColor=vec4(color+panel*vec3(1.,.86,.59),1.);
        #include <colorspace_fragment>
      }`,
  })
  const sample = new T.Mesh(new T.SphereGeometry(1.34, 128, 96), paint)
  sample.position.set(1.66, 0.14, 0)
  root.add(sample)
  for (const [radius, y, color] of [
    [0.65, -1.34, metal],
    [0.62, -1.285, 0xd28a40],
    [0.57, -1.2, 0x374561],
  ]) {
    shape(root, new T.CylinderGeometry(radius, radius, 0.105, 80), 1.66, y, 0, color)
  }
  return 'Panel area ' + (w * h).toFixed(2) + ' m²'
}
