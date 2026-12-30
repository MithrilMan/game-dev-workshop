import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import type { Study } from '../../worlds/primitives'
import { turn, cos, sin, box, surface, shape, nest, flat, glsl, material } from './kit'
import { paints } from './paints'
function bake(root: T.Group, size: number, angle: number) {
  const data = new Uint8Array(size * size * 4)
  function height(x: number, y: number) {
    const r = Math.hypot(x, y)
    const contour = 0.48 + 0.17 * cos(6 * Math.atan2(y, x))
    return (
      0.11 * Math.exp(-300 * (r - contour) ** 2) +
      0.09 * Math.exp(-520 * (r - 0.84) ** 2) +
      0.22 * Math.exp(-28 * r * r)
    )
  }
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const u = (2 * (x + 0.5)) / size - 1,
        v = (2 * (y + 0.5)) / size - 1
      const vector = new T.Vector3(
        height(u - 0.001, v) - height(u + 0.001, v),
        height(u, v - 0.001) - height(u, v + 0.001),
        0.002,
      ).normalize()
      const rgb = vector.toArray().map((n) => Math.round((1 + n) * 127.5))
      data.set([...rgb, 255], (y * size + x) * 4)
    }
  const map = new T.DataTexture(data, size, size)
  map.needsUpdate = true
  surface(root, material(map), -1.54, 0, 0, 2.58, 2.58)
  const tile = new T.ShaderMaterial({
    uniforms: {
      normalTile: { value: map },
      direction: { value: new T.Vector3(sin(angle * turn), 0.21, cos(angle * turn)).normalize() },
    },
    vertexShader: `
   varying vec2 coord;
   void main(){
    coord=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
    fragmentShader: `
   varying vec2 coord;
   uniform sampler2D normalTile;
   uniform vec3 direction;
   void main(){
    vec3 n=normalize(texture2D(normalTile,coord).rgb*2.-1.);
    float d=max(.0,dot(n,direction));
    vec3 color=vec3(.69,.31,.075)*(.147+.79*d);
    color+=vec3(.78,.59,.22)*pow(max(0.,dot(n,normalize(vec3(0.,0.,1.)+direction))),40.);
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
   }`,
  })
  surface(root, tile, 1.54, 0, 0, 2.58, 2.58)
  return size * size + ' stored normals · Flat receiver'
}
export function mapping({ root, id, a, b }: Study) {
  const shader = (index = 0) => glsl(paints[id], a, b, index)
  if (id === 47) return bake(root, a, b)
  if (id === 45) {
    const g = nest(root)
    g.rotation.set(0.43, -0.65, 0.03)
    shape(g, new RoundedBoxGeometry(3.21, 1.94, 1.94, 6, 0.64), shader())
    return 'X · teal   Y · gold   Z · violet'
  }
  if (id === 63) {
    for (const j of [0, 1]) {
      const x = j ? 1.54 : -1.54,
        m = shader(j)
      box(root, m, x, -0.53, 0, 2.89, 1.01, 0.61)
      box(root, m, x + a * 0.007, 0.5, 0, 1.36, 1.02, 0.61)
    }
    return 'Local coordinates · World coordinates'
  }
  if (id === 71) {
    for (const j of [0, 1]) {
      const m = shader(j)
      for (let i = 0; i < 4; i++) box(root, m, (i - 1.5) * 1.46, j ? -0.71 : 0.71, 0, 1.43, 1.21, 0.43)
    }
    return 'Local restarts above · Continuous field below'
  }
  if ([44, 48, 49].includes(id)) {
    const tile = surface(root, shader(), 0, 0, 0, 5.65, 2.76)
    if (id === 44) {
      const geo = new T.PlaneGeometry(5.65, 2.76, 90, 4)
      const p = geo.getAttribute('position')
      for (let i = 0; i < p.count; i++) p.setZ(i, 0.17 * cos((p.getX(i) * 13) / 5.65))
      tile.geometry.dispose()
      tile.geometry = geo
    }
    return id === 44
      ? b + ' weave repeats per cloth height'
      : id === 48
        ? 'Steel → enamel → dust'
        : b + ' bands · ' + a + '% distortion'
  }
  if (id === 59) {
    surface(
      root,
      glsl(`vec3 paint(vec2 uv){return vec3(.054+.12*mod(floor(uv.x*10.)+floor(uv.y*10.),2.));}`, 0, 0),
      1.54,
      0,
      -0.05,
      2.7,
      2.7,
    )
  }
  for (const j of [0, 1]) {
    const x = j ? 1.54 : -1.54
    box(root, flat(0x27405b), x, 0, -0.081, 2.79, 2.79, 0.037)
    surface(root, shader(j), x, 0, 0, 2.7, 2.7)
  }
  switch (id) {
    case 42:
      return 'Straight lookup · Ray with ' + b + ' depth layers'
    case 46:
      return 'Packed RGB · ' + [
        'Red / occlusion · Dark ring',
        'Green / roughness · Diagonal stripe',
        'Blue / metalness · Nine dots',
      ][a - 1]
    case 50:
      return 'Local illumination · Diffused illumination'
    case 51:
      return (
        'Light through glass · ' +
        [0.12, 0.008, 0.047]
          .map((rate, i) => 'RGB'[i] + ' ' + Math.round(a * Math.exp(-rate * b)) + '%')
          .join(' / ')
      )
    case 52:
      return 'Clear · Scattered'
    case 59:
      return 'Alpha field · ' + (a / 100).toFixed(2) + ' cutoff'
    case 60:
      return 'Nearest level · Ordered dither'
    case 72:
      return 'Periodic · Stochastically shifted'
    default:
      throw Error('Missing mapping example')
  }
}
