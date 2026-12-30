import {
  Data3DTexture,
  Texture,
  LinearFilter,
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
  NoColorSpace,
} from 'three'
import { base } from '../../catalog'

const size = 65
const source = base + '/comparisons/'
async function colors() {
  const r = await fetch(source + 'aces-sdr.bin')
  if (!r.ok) throw Error('Cannot load the ACES display table')
  const bytes = new Uint8Array(await r.arrayBuffer())
  if (bytes.length !== size ** 3 * 4) throw Error('Incomplete ACES display table')
  return bytes
}

// The painting serves as the color texture of a uniformly lit card.
// Both halves sample the same texel. The lookup already includes sRGB display encoding.
export async function makeView(canvas: HTMLCanvasElement) {
  const image = new Image()
  image.src = source + 'sunbird.webp'
  const [table] = await Promise.all([colors(), image.decode()])
  const renderer = new WebGLRenderer({ canvas })
  const ship = new Texture(image)
  ship.colorSpace = NoColorSpace
  ship.needsUpdate = true
  const lut = new Data3DTexture(table, size, size, size)
  lut.minFilter = lut.magFilter = LinearFilter
  lut.needsUpdate = true
  const scene = new Scene()
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 3)
  camera.position.z = 1
  const material = new ShaderMaterial({
    uniforms: {
      picture: { value: ship },
      displayTable: { value: lut },
      gain: { value: 1 },
      mode: { value: 0 },
      offset: { value: [0, 0] },
      scale: { value: 1 },
    },
    vertexShader: `
    varying vec2 coord;
    void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
   `,
    fragmentShader: `
    uniform sampler2D picture;
    uniform highp sampler3D displayTable;
    uniform vec2 offset;
    uniform float gain,scale;
    uniform int mode;
    varying vec2 coord;
    vec3 decode(vec3 s){
      return mix(s/12.92,pow((s+.055)/1.055,vec3(2.4)),step(.04045,s));
    }
    vec3 encode(vec3 linear){
      vec3 v=clamp(linear,0.,1.);
      return mix(v*12.92,1.055*pow(v,vec3(1./2.4))-.055,step(.0031308,v));
    }
    void main(){
      bool right=coord.x>=.5;
      vec2 p=(vec2(fract(2.*coord.x),coord.y)-.5)/scale+.5+offset;
      vec3 code=texture2D(picture,p).rgb;
      vec3 light=(right && mode==1?code:decode(code))*gain;
      // Inverse of the cubic spacing in tools/bake-aces.py. Sample at texel centers.
      vec3 index=pow(clamp(light/16.,0.,1.),vec3(1./3.));
      vec3 rgb=texture(displayTable,(index*64.+.5)/65.).rgb;
      if(right && mode==0)rgb=encode(light);
      if(any(lessThan(p,vec2(0.)))||any(greaterThan(p,vec2(1.)))||abs(coord.x-.5)<.0017)rgb=vec3(.055,.078,.115);
      gl_FragColor=vec4(rgb,1.);
    }`,
  })
  const geometry = new PlaneGeometry(2, 2)
  scene.add(new Mesh(geometry, material))
  return {
    draw(ev: number, mode: number, x: number, y: number, zoom: number) {
      const w =
        4 *
        Math.round(Math.min(1800, Math.max(640, canvas.clientWidth * Math.max(devicePixelRatio, 1.5))) / 4)
      if (w !== canvas.width) renderer.setSize(w, w / 2, false)
      const u = material.uniforms
      u.gain.value = 2 ** ev
      u.mode.value = mode
      u.scale.value = zoom / 100
      u.offset.value = [x / 240, y / 192]
      renderer.render(scene, camera)
      return [
        'ACES 2.0 on the left · Direct sRGB on the right',
        'Correct input on the left · Treated as linear on the right',
        'Both views use the same ACES 2.0 workflow',
      ][mode]
    },
    dispose() {
      ship.dispose()
      lut.dispose()
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}
