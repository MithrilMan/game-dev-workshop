import {
  CubeTexture,
  LinearFilter,
  Mesh,
  PlaneGeometry,
  ShaderMaterial,
  SRGBColorSpace,
  Vector2,
  Vector3,
} from 'three'
import type { Study } from '../../worlds/primitives'

// Each face looks outward from the same point. Image rows run from top to bottom.
const faces = [
  ['+X', [1, 0, 0], [0, 0, -1]],
  ['−X', [-1, 0, 0], [0, 0, 1]],
  ['+Y', [0, 1, 0], [1, 0, 0]],
  ['−Y', [0, -1, 0], [1, 0, 0]],
  ['+Z', [0, 0, 1], [1, 0, 0]],
  ['−Z', [0, 0, -1], [-1, 0, 0]],
] as const
const axes = faces.map(([name, n, r]) => {
  const normal = new Vector3(...n),
    right = new Vector3(...r)
  return { name, normal, right, up: normal.clone().cross(right) }
})

function blend(a: number, b: number, f: number) {
  f = Math.min(1, Math.max(0, f))
  const at = (s: number) => Math.round(((a >> s) & 255) * (1 - f) + ((b >> s) & 255) * f)
  return (at(16) << 16) | (at(8) << 8) | at(0)
}

// Paint a single scene by direction. The tower straddles the +Z / +X edge.
function coast(x: number, y: number, z: number) {
  const angle = Math.atan2(x, z)
  const dx = angle - Math.PI / 4
  const w = Math.abs(dx)
  const { sin, cos } = Math
  const rock = 0.049 - 0.17 * w + 0.007 * sin(dx * 62) + 0.006 * cos(dx * 133)
  if (y > -0.036 && w < 0.39 && y < rock) return y < 0.015 ? 0x191b35 : dx < 0 ? 0x53304a : 0x2d233e
  if (w < 0.11 && y > 0.022) {
    if (y < 0.226 && w < 0.076 - 0.15 * y) {
      if (w < 0.009 && (Math.abs(y - 0.078) < 0.032 || Math.abs(y - 0.185) < 0.013)) return 0x3c1f39
      if (y > 0.112 && y < 0.156) return dx < -0.015 ? 0xed4739 : 0x952035
      return dx < -0.015 ? 0xffefb9 : dx < 0.029 ? 0xe9a084 : 0xa87282
    }
    if (y >= 0.226 && y < 0.241 && w < 0.072) return 0x291e36
    if (y >= 0.241 && y < 0.302 && w < 0.049) return w > 0.041 ? 0x2a233c : w < 0.026 ? 0xfffee1 : 0xffba39
    if (y >= 0.302 && y < 0.364 && w < 0.364 - y) return dx < 0 ? 0xc7383a : 0x521831
    if (y >= 0.35 && y < 0.391 && w < 0.005) return 0x381e3f
  }
  if (y < 0) {
    const u = x / -y,
      v = z / -y
    const ripple = sin(u * 8 + v * 11 + 1.6 * cos(u * 3 - v * 4)) + cos(v * 19 + sin(u * 6))
    const water = blend(0x443057, 0x0d2044, -y * 1.6)
    if (Math.abs(dx + 0.37 + 0.052 * ripple) < 0.08 - 0.15 * y && ripple > 0.1 - y * 2.7)
      return y > -0.19 ? 0xffbd62 : 0xe2624b
    return blend(water, 0x4689ad, Math.max(0, ripple - 1) * 0.52 + Math.max(0, 1 + y * 6) * 0.43)
  }
  const crags =
    0.103 +
    0.055 * sin(angle * 7) +
    0.042 * sin(angle * 19) +
    0.02 * cos(43 * angle) +
    0.008 * sin(angle * 114)
  if (y < crags * Math.min(1, w) * 1.24) return y < crags * 0.52 ? 0x242345 : 0x664169
  const sun = Math.hypot(dx + 0.37, y - 0.15)
  if (sun < 0.098) return 0xfff6b6
  const clouds =
    sin(y * 42 + 0.8 * cos(angle * 8)) +
    0.37 * cos(angle * 16 + y * 18) +
    0.24 * sin(52 * angle + y * 163) +
    0.32 * cos(angle * 5)
  const sky = y < 0.39 ? blend(0xfca85d, 0xaf446a, y / 0.39) : blend(0xaf446a, 0x161636, (y - 0.39) * 2.1)
  if (y > 0.64 && sin(x * 193 + cos(23 * z) * 3) * cos(z * 144 + sin(x * 21)) > 0.988) return 0xf0f6ff
  if (Math.abs(y - 0.271) < 0.021 + w * 0.17 && dx > 0 && dx < 0.63) return blend(sky, 0xffdb83, 0.64 - w)
  if (y > 0.22 && y < 0.65 && clouds > 1.1) return blend(sky, 0xffb47b, 1.3 - y * 1.6)
  return blend(sky, 0xffda73, 0.88 - sun * 2)
}
function panorama() {
  const size = 320
  const cube = new CubeTexture(
    axes.map(({ normal, right, up }) => {
      const canvas = document.createElement('canvas')
      canvas.width = canvas.height = size
      const ctx = canvas.getContext('2d')!
      const pixels = ctx.createImageData(size, size)
      const d = new Vector3()
      for (let j = 0; j < size; j++)
        for (let i = 0; i < size; i++) {
          d.copy(normal)
            .addScaledVector(right, (2 * i + 1) / size - 1)
            .addScaledVector(up, 1 - (2 * j + 1) / size)
            .normalize()
          const c = coast(d.x, d.y, d.z)
          const k = 4 * (i + size * j)
          pixels.data[k] = c >> 16
          pixels.data[k + 1] = (c >> 8) & 255
          pixels.data[k + 2] = c & 255
          pixels.data[k + 3] = 255
        }
      ctx.putImageData(pixels, 0, 0)
      return canvas
    }),
  )
  cube.colorSpace = SRGBColorSpace
  cube.minFilter = LinearFilter
  cube.generateMipmaps = false
  cube.needsUpdate = true
  return cube
}

export function harbour(root: Study['root']) {
  const sky = panorama()
  function card(x: number, limit: number, size: number) {
    const uniforms = {
      sky: { value: sky },
      forward: { value: new Vector3() },
      across: { value: new Vector3() },
      vertical: { value: new Vector3() },
      cursor: { value: new Vector2() },
      limit: { value: limit },
    }
    const mesh = new Mesh(
      new PlaneGeometry(size, size),
      new ShaderMaterial({
        uniforms,
        vertexShader: `varying vec2 p;
    void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader: `varying vec2 p;
    uniform samplerCube sky;
    uniform vec3 forward,across,vertical;
    uniform vec2 cursor;
    uniform float limit;
    void main(){
       vec3 d=forward+limit*(across*p.x+vertical*p.y);
       vec3 c=textureCube(sky,d).rgb;
       float r=abs(length(p-cursor)-.065);
       if(r<.024)c=r<.011?vec3(1.):vec3(.008);
       gl_FragColor=vec4(c,1.);
       #include <colorspace_fragment>
    }`,
      }),
    )
    mesh.position.x = x
    root.add(mesh)
    return uniforms
  }
  const face = card(-1.77, 1, 2.72)
  const view = card(1.59, 0.66, 3.06)
  return (azimuth: number, elevation: number) => {
    const a = (azimuth * Math.PI) / 180,
      b = (elevation * Math.PI) / 180
    const d = view.forward.value.set(Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b))
    const east = view.across.value.set(Math.cos(a), 0, -Math.sin(a))
    view.vertical.value.crossVectors(d, east)
    const distance = Math.max(Math.abs(d.x), Math.abs(d.y), Math.abs(d.z))
    const meeting = axes.filter((f) => distance - d.dot(f.normal) < 1e-8)
    const { name, normal, right, up } = meeting[0]
    face.forward.value.copy(normal)
    face.across.value.copy(right)
    face.vertical.value.copy(up)
    const pos = face.cursor.value.set(d.dot(right) / distance, d.dot(up) / distance)
    return (
      (meeting.length === 1
        ? name + ' face'
        : meeting.map((f) => f.name).join(' / ') + ' edge · showing ' + name) +
      ' · ' +
      Math.round(50 + pos.x * 50) +
      '% from left · ' +
      Math.round(50 - pos.y * 50) +
      '% from top'
    )
  }
}
