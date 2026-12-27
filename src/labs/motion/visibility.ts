import type { Study } from '../../worlds/primitives'
import * as T from 'three'
import {
  aqua,
  amber,
  gold,
  ink,
  ocean,
  snow,
  coral,
  v,
  mesh,
  sphere,
  stick,
  ring,
  cuboid,
  line,
  glow,
  range,
  cos,
  sin,
  PI,
  group,
  plane,
  texture,
} from './kit'
import type { Holder } from './kit'
function pawn(root: Holder, p: T.Vector3, color: number) {
  const g = group(root, p)
  stick(g, v(0, -0.52), v(0, 0.23), 0.31, ocean, 0.21)
  sphere(g, v(0, 0.34), 0.254, color)
  cuboid(g, v(0, 0.4, 0.22), 0.36, 0.1, 0.125, ink)
  cuboid(g, v(0, 0.4, 0.28), 0.25, 0.04, 0.05, glow(snow))
  stick(g, v(0, -0.08), v(0, 0.05), 0.28, color)
  for (const s of [-1, 1]) cuboid(g, v(0.18 * s, -0.62), 0.212, 0.27, 0.25, ink)
  return g
}
function shared({ root, a, b }: Study) {
  const team = v(-1.23, 0.41),
    scout = v(0.01 * a, -0.48)
  let combined = 0,
    overlap = 0
  const board = group(root)
  board.rotation.x = -0.19
  function sees(p: T.Vector3, q: T.Vector3, r: number) {
    if (q.distanceTo(p) > r) return false
    if (q.x * p.x > 0) return true
    const t = -p.x / (q.x - p.x)
    return Math.abs(p.y + (q.y - p.y) * t) > 0.68
  }
  const colors = [0x243450, 0x138d9a, 0xc3782c, snow]
  const mats = colors.map((c) => glow(c))
  const geo = new T.BoxGeometry(0.185, 0.185, 0.054)
  for (let i = 0; i < 30; i++)
    for (let j = 0; j < 14; j++) {
      const p = v((i - 14.5) * 0.2, (j - 6.5) * 0.2)
      const value = Number(sees(team, p, 1.58)) + 2 * Number(b > 0 && sees(scout, p, b * 0.01))
      if (value) combined++
      if (value === 3) overlap++
      mesh(board, geo, p, mats[value])
    }
  cuboid(board, v(0, 0, 0.14), 0.12, 1.36, 0.27, ink)
  for (const [p, color] of [
    [team, aqua],
    [scout, amber],
  ] as const) {
    if (p === scout && !b) continue
    sphere(board, p.clone().add(v(0, 0, 0.24)), 0.12, glow(ink))
    ring(board, p.clone().add(v(0, 0, 0.37)), 0.116, 0.034, glow(color))
    sphere(board, p.clone().add(v(0, 0, 0.37)), 0.042, glow(snow))
  }
  return (
    combined + ' cells visible · ' + overlap + ' shared' + (a === 0 && b > 0 ? ' · wall blocks scout' : '')
  )
}
function fade({ root, a, b }: Study) {
  cuboid(root, v(0, -0.94), 6.57, 0.14, 2.1, 0x274458)
  for (let i = 0; i < 12; i++) {
    const x = i * 0.53 - 2.95
    const h = 1.44 + 0.51 * cos(i * 7)
    stick(root, v(x, -0.86, -1), v(x, h - 0.86, -1), 0.47, 0x165461, 0.017)
  }
  const player = pawn(root, v(a * 0.01, -0.08), amber)
  ring(player, v(0, 0.79, 0.11), 0.154, 0.032, glow(gold))
  // Keep the game camera fixed while the reader orbits the scene.
  const sight = group(root, v(a * 0.01, -0.08))
  ring(sight, v(0, 0, 1.65), 0.094, 0.017, glow(gold))
  for (let i = 0; i < 9; i++) sphere(sight, v(0, 0, 0.37 + i * 0.16), 0.023, glow(gold))
  let blocked = false
  for (const x of [-1.76, 0, 1.76]) {
    const pier = group(root, v(x, 0, 1))
    const dim = Math.abs(Math.round(x * 100) - a) <= 49
    if (dim) blocked = true
    function stone(fill: number) {
      return new T.MeshStandardMaterial({
        color: fill,
        transparent: dim,
        opacity: dim ? 1 - b * 0.01 : 1,
        depthWrite: !dim,
      })
    }
    cuboid(pier, v(0, 0.2), 0.98, 2.1, 0.38, stone(0x75849a))
    for (let i = 0; i < 4; i++)
      cuboid(pier, v(0, i * 0.43 - 0.53, 0.212), 0.9, 0.384, 0.05, stone(i % 2 ? 0x445571 : 0x566981))
    for (const y of [-0.77, 1.15]) cuboid(pier, v(0, y), 1.16, 0.19, 0.56, stone(0xa6adba))
  }
  return blocked
    ? 'Sight blocked · opacity per face ' + (100 - b) + '%'
    : 'Center ray clear · all piers opaque'
}
function dither({ root, a, b }: Study) {
  pawn(root, v(0, -0.1, -0.38), aqua)
  for (const sign of [-1, 1]) {
    const p = v(sign * 1.38)
    const shield = group(root, p)
    shield.rotation.z = PI * 0.25
    cuboid(shield, v(), 1.18, 1.18, 0.19, amber)
    cuboid(shield, v(0, 0, 0.14), 0.94, 0.94, 0.13, ink)
    cuboid(shield, v(0, 0, 0.24), 0.78, 0.78, 0.09, coral)
    sphere(shield, v(0, 0, 0.34), 0.17, gold)
    ring(shield, v(0, 0, 0.38), 0.21, 0.025, glow(snow))
  }
  for (const s of [-1, 1]) cuboid(root, v(s * 2.52, 0, 0.68), 0.091, 2.59, 0.08, glow(aqua))
  const mat = new T.ShaderMaterial({
    uniforms: { coverage: { value: a * 0.01 }, cell: { value: b } },
    vertexShader: 'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `
   uniform float coverage,cell;
   const float d[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
   void main(){
    ivec2 ij=ivec2(mod(floor(gl_FragCoord.xy/cell),4.));
    if((d[ij.x+4*ij.y]+.5)/16.>coverage)discard;
    gl_FragColor=vec4(.11,.47,.86,1.);
   }`,
  })
  plane(root, v(0, 0, 0.75), 5.03, 2.31, mat)
  return Math.round(16 * a * 0.01) + ' of 16 cells survive · ' + b + ' px per cell'
}
function stencil({ root, a, b }: Study) {
  const x = a * 0.01,
    r = b * 0.005
  const arch = new T.Shape()
  const spring = 0.21
  arch.moveTo(-r, -1.34)
  arch.lineTo(-r, spring)
  arch.absarc(0, spring, r, PI, 0, true)
  arch.lineTo(r, -1.34)
  arch.closePath()
  const mask = new T.MeshBasicMaterial({
    stencilWrite: true,
    stencilRef: 1,
    stencilFunc: T.AlwaysStencilFunc,
    stencilZPass: T.ReplaceStencilOp,
    colorWrite: false,
    depthWrite: false,
    depthTest: false,
    side: T.DoubleSide,
  })
  const entry = mesh(root, new T.ShapeGeometry(arch, 36), v(x), mask)
  entry.renderOrder = -2
  const sky = texture(
    (ctx) => {
      const colors = ctx.createLinearGradient(0, 0, 0, 512)
      colors.addColorStop(0, '#8664bd')
      colors.addColorStop(0.58, '#ffb96a')
      colors.addColorStop(1, '#ff7b5c')
      ctx.fillStyle = colors
      ctx.fillRect(0, 0, 1024, 512)
      ctx.fillStyle = '#ffefbc'
      ctx.beginPath()
      ctx.arc(563, 200, 65, 0, PI * 2)
      ctx.fill()
      for (let j = 0; j < 3; j++) {
        ctx.fillStyle = ['#a86383', '#4b4d80', '#182e50'][j]
        for (let i = 0; i < 17; i++) {
          const y = 275 + 56 * j + 74 * sin(i * 3.48 + 4 * j)
          ctx.beginPath()
          ctx.moveTo(i * 66, 512)
          ctx.lineTo(i * 66 + 59, y)
          ctx.lineTo(i * 66 + 117, 512)
          ctx.fill()
        }
      }
      ctx.fillStyle = '#11233b'
      for (const offset of [235, 744]) {
        ctx.fillRect(offset, 198, 62, 326)
        ctx.beginPath()
        ctx.moveTo(offset - 12, 198)
        ctx.lineTo(offset + 29, 103)
        ctx.lineTo(offset + 70, 198)
        ctx.fill()
        for (let j = 0; j < 3; j++) {
          ctx.fillStyle = '#ffdfa8'
          ctx.fillRect(offset + 13, 237 + j * 55, 12, 25)
          ctx.fillRect(offset + 36, 237 + j * 55, 12, 25)
          ctx.fillStyle = '#11233b'
        }
      }
    },
    1024,
    512,
  )
  const clipped = new T.MeshBasicMaterial({
    map: sky,
    stencilWrite: true,
    stencilRef: 1,
    stencilWriteMask: 0,
    stencilFunc: T.EqualStencilFunc,
    side: T.DoubleSide,
  })
  const landscape = plane(root, v(0, 0, -0.02), 6.61, 3.31, clipped)
  landscape.renderOrder = -1
  const nodes = range(30).map((i) => v(x + r * cos((PI * i) / 29), spring + r * sin((PI * i) / 29), 0.04))
  line(root, [v(x + r, -1.34, 0.04), ...nodes, v(x - r, -1.34, 0.04)], 0.041, glow(aqua))
  cuboid(root, v(x, -1.36, 0.06), 2 * r + 0.39, 0.125, 0.23, ocean)
  for (const sign of [-1, 1])
    for (let i = 0; i < 5; i++)
      cuboid(root, v(x + sign * (r + 0.09), -0.123 - i * 0.23, 0.017), 0.12, 0.191, 0.12, 0x466787)
  return 'Write ID 1 → draw only matching samples'
}
export function visibility(s: Study) {
  switch (s.id) {
    case 199:
      return shared(s)
    case 200:
      return fade(s)
    case 201:
      return dither(s)
    default:
      return stencil(s)
  }
}
