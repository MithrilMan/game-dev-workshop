import type { Study } from '../../worlds/primitives'
import * as T from 'three'
import {
  aqua,
  amber,
  coral,
  gold,
  ink,
  ocean,
  snow,
  violet,
  night,
  v,
  group,
  mesh,
  sphere,
  stick,
  ring,
  cuboid,
  batch,
  glow,
  polar,
  range,
  max,
  cos,
  sin,
  PI,
  tau,
  abs,
  deg,
  rand,
  strips,
  plane,
} from './kit'
function warning({ root, a, b }: Study) {
  const arena = group(root, v(-0.58, -0.16))
  arena.rotation.x = 0.58
  const progress = a / 1000
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 5; j++) {
      const tile = cuboid(
        arena,
        v((i - 3.5) * 0.8, -0.102, (j - 2) * 0.79),
        0.782,
        0.142,
        0.775,
        (i + j) % 2 ? ocean : night,
      )
      tile.rotation.y = 0.009
    }
  const radius = 1.48
  const disc = mesh(arena, new T.CircleGeometry(radius, 80), v(0, 0), glow(coral, 0.16 + 0.13 * progress))
  disc.rotation.x = -PI / 2
  ring(arena, v(0, 0.01), radius, 0.042, glow(coral)).rotation.x = PI / 2
  if (progress > 0) ring(arena, v(0, 0.022), radius * progress, 0.041, glow(gold)).rotation.x = PI / 2
  for (let i = 0; i < 12; i++) {
    const angle = (i * tau) / 12
    const p = v(cos(angle), 0, sin(angle))
    stick(
      arena,
      p.clone().multiplyScalar(1.54),
      p.clone().multiplyScalar(1.7),
      0.018,
      glow(i < progress * 12 ? gold : coral),
    )
  }
  const hero = group(arena, v(b * 0.01, 0))
  const hit = b <= 148
  stick(hero, v(0, 0.08), v(0, 0.74), 0.23, ocean, 0.135)
  sphere(hero, v(0, 0.815), 0.166, aqua)
  cuboid(hero, v(0, 0.86, 0.127), 0.27, 0.065, 0.09, ink)
  ring(hero, v(0, 0.059), 0.294, 0.037, glow(hit ? coral : aqua)).rotation.x = PI / 2
  if (a === 1000) stick(arena, v(), v(0, 1.04), radius, glow(coral, 0.3))
  return 1000 - a + ' ms to impact · ' + (hit ? 'inside danger zone' : 'clear of impact')
}
function strike({ root, a, b }: Study) {
  const impact = a === 0
  const focal = v(0.77, 0.04)
  if (impact) plane(root, v(0, 0, -1), 6.6, 3.3, glow(snow))
  const fill = impact ? glow(ink) : ocean
  const edge = impact ? glow(ink) : glow(coral)
  const enemy = group(root, v(1.48 + max(0, a) * 0.29, 0.04))
  enemy.rotation.z = -max(0, a) * 0.23
  cuboid(enemy, v(), 1.42, 1.48, 0.65, fill)
  for (let s = -1; s <= 1; s += 2) {
    cuboid(enemy, v(0, s * 0.62, 0.34), 1.48, 0.16, 0.24, edge)
    cuboid(enemy, v(s * 0.59, 0, 0.37), 0.125, 1.46, 0.21, edge)
  }
  const blade = group(root, focal.clone().add(v(-0.41 - abs(a) * 0.67, 0)))
  blade.rotation.z = 0.14 * a
  stick(blade, v(-2.28), v(-1.56), 0.084, impact ? glow(ink) : amber)
  cuboid(blade, v(-1.55), 0.107, 0.79, 0.19, fill)
  cuboid(blade, v(-0.94), 1.21, 0.32, 0.115, impact ? glow(ink) : snow)
  stick(blade, v(-0.4), v(0.41), 0.18, impact ? glow(ink) : aqua, 0.01)
  if (impact)
    for (let i = 0; i < 22; i++) {
      const len = 0.21 + b * 0.011 * (0.35 + rand(i * 0.411) * 0.68)
      const angle = (tau * i) / 22
      const offset = focal.clone().add(v(0, 0, 0.66))
      stick(root, offset, offset.clone().add(polar(angle, len)), 0.12, glow(ink), 0.003)
    }
  if (impact) sphere(root, focal.clone().add(v(0, 0, 0.86)), 0.143, glow(gold))
  if (impact) return 'Contact · single graphic frame'
  const frames = abs(a) === 1 ? '1 frame' : abs(a) + ' frames'
  return a < 0 ? 'Approach · ' + frames + ' to contact' : 'Recoil · ' + frames + ' after contact'
}
function ribbon({ root, a, b }: Study) {
  const handle = v(0, -0.97)
  const pos = (u: number, r: number) =>
    handle.clone().add(polar(PI / 2 + b * deg * (0.5 - u), r, 0.33 * sin(PI * u)))
  const vertices = range(a).flatMap((i) => [pos(i / (a - 1), 0.62), pos(i / (a - 1), 2.11)])
  const geometry = strips(vertices)
  const colors = vertices.flatMap((_, i) =>
    new T.Color(night)
      .lerp(new T.Color(i % 2 ? aqua : violet), 0.12 + (0.88 * Math.floor(i / 2)) / (a - 1))
      .toArray(),
  )
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  mesh(root, geometry, v(), new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }))
  for (let i = 0; i < a; i++) {
    const u = i / (a - 1),
      p = pos(u, 2.11)
    sphere(root, p, 0.045, glow(gold))
    stick(root, pos(u, 0.62), p, 0.011, glow(ink))
    if (i) stick(root, pos((i - 1) / (a - 1), 2.11), p, 0.023, glow(aqua))
  }
  stick(root, handle, pos(1, 0.63), 0.086, ocean)
  stick(root, pos(1, 0.62), pos(1, 2.2), 0.11, snow, 0.015)
  const guard = polar(PI - b * deg * 0.5, 0.34)
  stick(root, pos(1, 0.6).add(guard), pos(1, 0.6).sub(guard), 0.06, amber)
  sphere(root, handle, 0.162, amber)
  batch(
    root,
    range(47).map((i) => pos(i / 46, 2.11).add(v(0, 0, 0.15))),
    0.014,
    gold,
  )
  return (a - 1) * 2 + ' triangles · ' + (b / (a - 1)).toFixed(1) + '° per step'
}
export function action(study: Study) {
  switch (study.id) {
    case 164:
      return warning(study)
    case 165:
      return strike(study)
    default:
      return ribbon(study)
  }
}
