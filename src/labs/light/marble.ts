import { T, panel, shape } from './kit'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

// The gold flecks, white quartz and thin parallel seams all use the same lookup.
const marble = /* glsl */ `
 vec2 offset(vec2 pos){
   vec2 f=pos*b+vec2(.73,2.1);
   return (vec2(cloud(f),cloud(f+vec2(4.4,8.1)))-.5)*.006*a;
 }
 float seam(float d,float w){
   float px=max(fwidth(d)*.5,.0006);
   return 1.-smoothstep(w-px,w+px,abs(d));
 }
 vec3 mineral(vec2 q){
   float fine=cloud(q*vec2(16.,62.));
   float grain=cloud(q*vec2(3.1,14.));
   float flecks=noise(q*146.);
   float v=q.y;
   float t=v*5.7;
   float layer=abs(fract(t+.5)-.5);
   vec3 base=mix(vec3(.002,.013,.047),vec3(.006,.21,.205),sat(grain*1.35-.26));
   base*=.64+.46*fine+.47*pow(sin(v*103.)*.5+.5,4.);
   base+=vec3(.085,.18,.18)*seam(layer,.115)*fine;
   base+=vec3(.95,.83,.65)*seam(v,.019)*(.61+fine*.58);
   base+=vec3(.16,.3,.28)*seam(v+.038,.007);
   vec3 brass=mix(vec3(.57,.19,.012),vec3(1.,.79,.38),flecks);
   float thread=seam(v-.034,.0054) + seam(v+.057,.0035)+seam(layer-.36,.012)*fine;
   return base+brass*thread*(.52+grain)+.27*brass*step(.91,flecks)*seam(v,.081);
 }`

export function marbleDoor(root: T.Group) {
  const plates = [-1, 1].map((side) => {
    const tile = new T.Group()
    tile.position.x = side * 1.61
    root.add(tile)
    shape(tile, new RoundedBoxGeometry(3.11, 3.11, 0.22, 4, 0.084), 0, 0, -0.139, 0x885324)
    const slab = panel(
      { root: tile, a: 0, b: 4 },
      `
     vec2 q=st-.5;
     rgb=mineral(q+offset(q));
     vec2 edge=abs(q);
     float border=max(edge.x,edge.y);
     float corner=edge.x+edge.y;
     float trim=max(seam(border-.476,.0035),seam(corner-.862,.004));
     rgb=mix(rgb,gold*(.6+.4*sin(q.x*29.+q.y*11.)),trim);
   `,
      marble,
    )
    slab.scale.set(2.94 / 6.4, 2.94 / 3.2, 1)
    for (const x of [-1, 1]) {
      for (const y of [-1, 1]) {
        const rim = shape(tile, new T.BoxGeometry(0.222, 0.222, 0.058), x * 1.34, y * 1.34, 0.008, 0xffb948)
        rim.rotation.z = Math.PI / 4
        shape(tile, new T.OctahedronGeometry(0.106), x * 1.34, y * 1.34, 0.062, 0x036e77)
      }
      shape(tile, new T.OctahedronGeometry(0.096), x * 1.483, 0, 0.068, 0xea5446)
    }
    return slab.material.uniforms
  })
  return (a: number, b: number) => {
    plates[1].a.value = a
    plates[1].b.value = b
    return a === 0
      ? 'Both straight · No offset'
      : 'Right · Up to ' + (a * 0.15).toFixed(2) + '% of tile width per axis'
  }
}
