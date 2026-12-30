import { DataTexture, Group, LinearFilter, ShaderMaterial } from 'three'
import { box, flat, surface } from './kit'

// Odd dimensions give the center and each stud an unambiguous middle texel.
const width = 255
function pack(data: Uint8Array, size: number) {
  for (let j = 0; j < width; j++) {
    for (let i = 0; i < width; i++) {
      const x = (i - 127) / width,
        y = (j - 127) / width
      const ring = Math.abs(Math.hypot(x, y) - 0.31) - 0.132 * size
      const t = Math.min(1, Math.max(0, (ring - 0.001) / 0.079))
      const dot = Math.hypot((i % 85) - 42, (j % 85) - 42) / 85
      const k = 4 * (j * width + i)
      data[k] = Math.round(255 * t * t * (3 - 2 * t))
      data[k + 1] = Math.abs(x + y + 0.07) <= 0.01 + 0.39 * size ? 255 : 0
      data[k + 2] = dot < 0.032 + 0.27 * size ? 255 : 0
      data[k + 3] = 255
    }
  }
}

export function packedTile(root: Group) {
  const data = new Uint8Array(width * width * 4)
  const map = new DataTexture(data, width, width)
  map.minFilter = map.magFilter = LinearFilter
  const channel = { value: 1 }
  for (const x of [-1.54, 1.54]) {
    box(root, flat(0x27405b), x, 0, -0.081, 2.79, 2.79, 0.037)
    surface(
      root,
      new ShaderMaterial({
        uniforms: { masks: { value: map }, channel: x < 0 ? { value: 0 } : channel },
        vertexShader: `
        varying vec2 coord;
        void main(){
          coord=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
        fragmentShader: `
        varying vec2 coord;
        uniform sampler2D masks;
        uniform int channel;
        void main(){
          vec3 packedRGB=texture2D(masks,coord).rgb;
          float value=channel==1?packedRGB.r:(channel==2?packedRGB.g:packedRGB.b);
          gl_FragColor=vec4(channel==0?packedRGB:vec3(value),1.);
          #include <colorspace_fragment>
        }`,
      }),
      x,
      0,
      0,
      2.7,
      2.7,
    )
  }
  let previous = -1
  return (selected: number, percent: number) => {
    if (previous !== percent) {
      pack(data, percent / 100)
      map.needsUpdate = true
      previous = percent
    }
    channel.value = selected
    return (
      'Packed RGB · ' +
      ['Red / occlusion · Dark ring', 'Green / roughness · Diagonal stripe', 'Blue / metalness · Nine dots'][
        selected - 1
      ]
    )
  }
}
