import {
  BoxGeometry,
  CanvasTexture,
  Color,
  DoubleSide,
  Group,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry,
  ShaderMaterial,
} from 'three'
import { block, random, type Study } from '../../worlds/primitives'

type Rod = [x0: number, y0: number, x1: number, y1: number, width: number, brass?: boolean]
function ironwork() {
  const rods: Rod[] = [
    [-1, 0.1, 1, 0.1, 0.085],
    [-1, 1.32, 1, 1.32, 0.08],
    [-1, 1.22, 1, 1.22, 0.024, true],
  ]
  for (let i = -4; i <= 4; i++) {
    const x = i * 0.25,
      h = 1.84 - 0.38 * x * x
    if (i === 0) {
      rods.push([x, 0.03, x, 0.34, 0.065], [x, 0.99, x, h, 0.065])
    } else rods.push([x, 0.03, x, h, Math.abs(i) === 4 ? 0.095 : 0.052])
    rods.push([x - 0.05, h - 0.04, x + 0.05, h - 0.04, 0.042, true], [x, h, x, h + 0.065, 0.064, true])
    if (i > -4) {
      const prev = x - 0.25
      rods.push([prev, 1.67 - 0.38 * prev * prev, x, h - 0.17, 0.048])
    }
  }
  for (const s of [-1, 1])
    rods.push([0, 0.31, 0.25 * s, 0.67, 0.062, true], [0.25 * s, 0.67, 0, 1.025, 0.062, true])
  return rods
}
const piers = [-1.22, 1.22]
function gate(parent: Group, rods: Rod[]) {
  const door = new Group()
  const metal = new MeshStandardMaterial({ color: '#293041', metalness: 0.48, roughness: 0.36 })
  const brass = new MeshStandardMaterial({ color: '#c77b23', metalness: 0.36, roughness: 0.41 })
  const shape = new BoxGeometry(1, 1, 1)
  for (const [x, y, a, b, w, accent] of rods) {
    const rail = new Mesh(shape, accent ? brass : metal)
    rail.position.set((x + a) / 2, (y + b) / 2, 0)
    rail.rotation.z = Math.atan2(b - y, a - x)
    rail.scale.set(Math.hypot(a - x, b - y) + 0.006, w, accent ? 0.086 : 0.064)
    door.add(rail)
  }
  parent.add(door)
  for (const x of piers) {
    for (let j = 0; j < 6; j++)
      block(parent, 0.292, 0.273, 0.31, x, 0.14 + j * 0.28, 0.23, j % 2 ? 0xab7961 : 0xca936c)
    for (const [y, w, h] of [
      [0.095, 0.385, 0.19],
      [0.24, 0.33, 0.06],
      [1.56, 0.34, 0.055],
      [1.734, 0.38, 0.12],
      [1.84, 0.29, 0.098],
    ]) {
      block(parent, w, h, w, x, y, 0.23, 0xe3b686)
    }
  }
  return door
}

// The paving and the light falling on it are separate textures in the same UV space.
function canvas() {
  const c = document.createElement('canvas')
  c.width = 768
  c.height = 384
  return c.getContext('2d')!
}
function paving() {
  const c = canvas()
  c.fillStyle = '#665769'
  c.fillRect(0, 0, 768, 384)
  for (let row = 0; row < 8; row++) {
    for (let i = 0; i < 17; i++) {
      const x = i * 48 - (row % 2) * 24,
        y = row * 48
      const f = random(i + 17 * row)
      c.fillStyle = 'hsl(' + (18 + f * 10) + ' 42% ' + (68 + f * 14) + '%)'
      c.beginPath()
      c.roundRect(x + 1, y + 1, 46, 46, 3)
      c.fill()
      c.fillStyle = '#fff5cfab'
      c.fillRect(x + 4, y + 2, 40, 1.4)
    }
  }
  for (let i = 0; i < 16000; i++) {
    c.fillStyle = i % 2 ? '#52332c22' : '#fffedd44'
    c.fillRect(random(i + 32) * 768, random(i + 2079) * 384, random(i + 354) * 4, 1)
  }
  for (const x of [384 - 154, 384 + 154]) {
    c.fillStyle = '#54576d'
    c.fillRect(x - 9, 0, 18, 384)
    c.fillStyle = '#e2b886'
    c.fillRect(x - 6, 0, 12, 384)
    for (let i = 0; i < 24; i++) {
      c.save()
      c.translate(x, 8 + i * 16)
      c.rotate(Math.PI / 4)
      c.fillStyle = '#934946'
      c.fillRect(-4, -4, 8, 8)
      c.restore()
    }
  }
  return new CanvasTexture(c.canvas)
}

function floorMap(rods: Rod[]) {
  const c = canvas(),
    map = new CanvasTexture(c.canvas)
  function bake(offset: number) {
    // Project the thin gate along a single, fixed direction of sunlight.
    // The canvas origin in world coordinates is (-4, -1.5) on the x,z plane.
    c.fillStyle = 'white'
    c.fillRect(0, 0, 768, 384)
    c.save()
    c.setTransform(96, 0, 0, 96, 384, 144)
    c.strokeStyle = 'black'
    c.fillStyle = 'black'
    for (const x of piers) {
      c.beginPath()
      c.moveTo(x - 0.16, 0.07)
      c.lineTo(x + 0.16, 0.07)
      c.lineTo(x + 0.16 + 0.47, 1.92)
      c.lineTo(x + 0.16 + 0.47, 2.24)
      c.lineTo(x - 0.16 + 0.47, 2.24)
      c.lineTo(x - 0.16, 0.39)
      c.fill()
    }
    c.translate(offset, 0)
    c.transform(1, 0, 0.25, 1, 0, 0)
    for (const [x, y, a, b, w] of rods) {
      c.lineWidth = w
      c.beginPath()
      c.moveTo(x, y)
      c.lineTo(a, b)
      c.stroke()
    }
    c.restore()
    map.needsUpdate = true
  }
  return { map, bake }
}

export function bakedGate(root: Study['root']) {
  const rods = ironwork(),
    door = gate(root, rods),
    { map, bake } = floorMap(rods)
  const floor = new Mesh(
    new PlaneGeometry(8, 4),
    new ShaderMaterial({
      side: DoubleSide,
      uniforms: {
        stone: { value: paving() },
        lightMap: { value: map },
        shade: { value: new Color('#665a87') },
        sun: { value: new Color('#fff0c1') },
      },
      vertexShader:
        'varying vec2 tile; void main(){tile=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 tile;
 uniform vec3 sun,shade;
 uniform sampler2D stone,lightMap;
 void main(){
 vec3 surface=texture2D(stone,tile).rgb;
 float visibility=texture2D(lightMap,tile).r;
 gl_FragColor=vec4(sRGBTransferEOTF(vec4(surface,1.)).rgb*mix(shade,sun,visibility),1.);
 #include <colorspace_fragment>
 }`,
    }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.position.z = 0.5
  root.add(floor)
  root.rotation.x = 0.8
  root.scale.setScalar(0.935)
  let last: number | undefined
  return (current: number, stored: number) => {
    if (stored !== last) {
      bake(stored / 100)
      last = stored
    }
    door.position.x = current / 100
    const gap = current - stored
    return gap === 0
      ? 'Gate and lightmap agree'
      : 'Gate is ' + Math.abs(gap) + ' cm ' + (gap < 0 ? 'left' : 'right') + ' of its baked position'
  }
}
