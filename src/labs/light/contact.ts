import { T } from './kit'

// Follow the same 64 points on a disk from the floor into the diagram.
// Coordinates in the diagram are normalized to the lamp radius.
const count = 64
const samples = Array.from({ length: count }, (_, i) =>
  new T.Vector2(Math.cos(i * 2.39996323), Math.sin(i * 2.39996323)).multiplyScalar(
    Math.sqrt((i + 0.5) / count),
  ),
)

export function contact(root: T.Group) {
  const scale = { value: 0 },
    gap = { value: 0 }
  const material = new T.ShaderMaterial({
    uniforms: { samples: { value: samples }, lightRadius: scale, lift: gap },
    vertexShader: `
    varying vec2 uv0;
    void main() {
      uv0=uv;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader: `
    varying vec2 uv0;
    uniform vec2 samples[64];
    uniform float lightRadius,lift;
    void main() {
      bool lamp=uv0.x<.5;
      vec2 uv=vec2(uv0.x*2.-(lamp ? .5 : 1.5),uv0.y-.5);
      vec3 color=vec3(.006,.011,.029);
      float ratio=lift/2.;
      if(lamp) {
        vec2 point=uv*2.37;
        float r=length(point);
        float reach=lightRadius*ratio;
        float aa=fwidth(r);
        float covered=1.-smoothstep(.48-aa*reach,.48+aa*reach+1e-6,r*reach);
        vec3 face=mix(vec3(1.,.51,.114),vec3(.028,.045,.086),covered);
        color=mix(color,face,1.-smoothstep(1.-aa,1.+aa,r));
        for(int i=0;i<64;i++){
          bool lit=length(samples[i])*reach>.48;
          float d=distance(point,samples[i]);
          vec3 mark=lit ? vec3(1.) : vec3(.085,.132,.224);
          float size=lit ? .028 : .017;
          color=mix(color,mark,1.-smoothstep(size,size+aa,d));
        }
        color=mix(color,vec3(.35,.52,.67),1.-smoothstep(.008,.008+aa,abs(r-1.055)));
      } else if(max(abs(uv.x),abs(uv.y))<.481){
        vec2 floorPos=uv*5.;
        float lit=0.;
        for(int i=0;i<64;i++){
          vec2 offset=mix(floorPos,lightRadius*samples[i],ratio);
          if(dot(offset,offset)>.48*.48)lit+=1./64.;
        }
        // Keep the receiver's scale and base lighting constant.
        vec2 tile=floorPos*1.6;
        tile.x+=.5*mod(floor(tile.y+.5),2.);
        vec2 joint=abs(fract(tile+.5)-.5);
        float mortar=smoothstep(.482,.5,max(joint.x,joint.y));
        vec3 stone=vec3(.78,.595,.364)*(1.-.145*mortar);
        color=mix(vec3(.016,.023,.052),stone,lit);
      }
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`,
  })
  root.add(new T.Mesh(new T.PlaneGeometry(6.4, 3.2), material))
  return (height: number, width: number) => {
    gap.value = height / 100
    scale.value = width / 200
    // A ray to the outer rim crosses the blocker plane at height * width / 400 cm.
    const visible = samples.filter((p) => p.length() * height * width > 19200).length
    const diameter = Math.max(0, (19200 - height * width) / (200 - height))
    const label =
      diameter === 0
        ? 'No dark core'
        : diameter < 0.1
          ? 'Core under 0.1 cm'
          : 'Dark core ' + Number(diameter.toFixed(1)) + ' cm across'
    return 'Lamp from center · ' + visible + '/64 visible · ' + label
  }
}
