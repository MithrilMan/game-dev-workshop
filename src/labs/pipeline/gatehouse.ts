import { CanvasTexture, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace, Group } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { cuboid, glow, group, mesh, ring, sat, v } from '../motion/kit'

const ground = -1.05
const width = 0.92
const height = 0.88

// Each block carries a third of a single sun motif. Their spacing makes
// it possible to spot a broken joint even before a piece has rotated.
function carving(index: number) {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const p = c.getContext('2d')!
  p.fillStyle = '#135469'
  p.fillRect(0, 0, 256, 256)
  p.translate(128 - index * 256, 128)
  p.strokeStyle = '#ffbe50'
  p.lineWidth = 7
  p.strokeRect(-370, -115, 740, 230)
  p.fillStyle = '#ffe289'
  for (const sign of [-1, 1]) {
    p.save()
    p.scale(sign, 1)
    for (let i = 0; i < 4; i++) {
      p.beginPath()
      p.moveTo(88 - 6 * i, -53 + i * 31)
      p.lineTo(339 - 43 * i, -86 + i * 35)
      p.lineTo(314 - 43 * i, -55 + i * 35)
      p.lineTo(91 - 6 * i, -34 + i * 31)
      p.fill()
    }
    p.restore()
  }
  for (let i = 0; i < 12; i++) {
    p.rotate(Math.PI / 6)
    p.beginPath()
    p.moveTo(-12, 63)
    p.lineTo(0, 99)
    p.lineTo(12, 63)
    p.fill()
  }
  p.beginPath()
  p.arc(0, 0, 53, 0, Math.PI * 2)
  p.fill()
  for (let i = 0; i < 4600; i++) {
    p.fillStyle = i % 2 ? '#22414422' : '#ffd69111'
    p.fillRect(((i * 233) % 779) - 390, ((i * i * 37) % 257) - 128, 3, 2)
  }
  const tex = new CanvasTexture(c)
  tex.colorSpace = SRGBColorSpace
  return new MeshBasicMaterial({ map: tex })
}

function gate(root: Group) {
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 5; j++) {
      cuboid(
        root,
        v((i - 3.5) * 0.84, ground - 0.04, (j - 2) * 0.75),
        0.835,
        0.08,
        0.742,
        (i + j) % 2 ? 0x4c5868 : 0x546074,
      )
    }
  }
  const block = new RoundedBoxGeometry(1.02, 0.37, 0.76, 2, 0.026)
  for (const side of [-1, 1]) {
    const x = 2.31 * side
    for (let j = 0; j < 6; j++)
      mesh(root, block, v(x, ground + 0.19 + j * 0.38, -0.64), [0x675e70, 0x776b78, 0x827580][j % 3])
    for (const y of [ground + 0.14, 1.19]) cuboid(root, v(x, y, -0.64), 1.22, 0.25, 0.96, 0x928597)
    for (const dx of [-0.35, 0.35]) cuboid(root, v(x + dx, 1.43, -0.64), 0.33, 0.31, 0.8, 0x837687)
    cuboid(root, v(x, 0.24, -0.24), 0.56, 1.43, 0.04, 0x9b3047)
    for (const offset of [-0.23, 0.23]) cuboid(root, v(x + offset, 0.245, -0.212), 0.035, 1.4, 0.02, 0xffb949)
    cuboid(root, v(x, 0.26, -0.193), 0.25, 0.25, 0.03, 0xffc64a).rotation.z = Math.PI / 4
    cuboid(root, v(x, 0.93, -0.2), 0.73, 0.062, 0.1, 0xc58237)
  }
  cuboid(root, v(0, 0.82, -0.63), 3.7, 0.98, 0.69, 0x5c5362)
  cuboid(root, v(0, 1.3, -0.63), 3.8, 0.14, 0.82, 0xafa3a1)
  for (let i = -1; i <= 1; i++) cuboid(root, v(i * width, 0.79, -0.274), width - 0.08, 0.7, 0.04, 0x292a3c)
}

export function gatehouse(root: Group) {
  const world = group(root)
  world.rotation.set(0.19, -0.12, 0)
  world.scale.setScalar(0.94)
  world.position.y = -0.07
  gate(world)
  const slab = new RoundedBoxGeometry(width - 0.01, height, 0.38, 3, 0.035)
  const stones = [-1, 0, 1].map((i) => {
    const stone = group(world)
    mesh(stone, slab, v(), 0xc0a886)
    mesh(stone, new PlaneGeometry(width - 0.052, height - 0.104), v(0, 0, 0.191), carving(i))
    const shade = cuboid(world, v(), 1, 0.005, 0.54, glow(0x121328, 0.58))
    return { i, stone, shade }
  })
  const hit = ring(world, v(0, 0.79, 0.23), 0.59, 0.024, glow(0xffdb72))
  const landing = ring(world, v(0, ground + 0.015, 0.93), 1.56, 0.022, glow(0xffdb72))
  landing.rotation.x = -Math.PI / 2
  landing.scale.y = 0.25
  return (strength: number, frame: number) => {
    const struck = frame >= 2
    const released = struck && strength > 30
    const fall = released ? sat((frame - 2) / 9) : 0
    const landed = fall === 1
    const splitOnHit = strength > 70
    const broken = released && (splitOnHit || (landed && strength + 20 > 70))
    const apart = broken ? sat((frame - (splitOnHit ? 2 : 11)) / 9) : 0
    const bounce = broken && landed ? sat((frame - 11) / 7) : 0
    hit.visible = frame === 2 && strength > 0
    landing.visible = landed && frame === 11
    for (const { i, stone, shade } of stones) {
      const offset = apart * (2 - apart)
      const x = i * (width + offset * 0.9)
      const y =
        0.79 -
        (0.79 - ground - height * 0.5) * fall * fall +
        4 * bounce * (1 - bounce) * (i === 0 ? 0.12 : 0.35)
      const z = -0.05 + fall * 0.99 + offset * (i === 0 ? 0.18 : -0.1)
      stone.position.set(x, y, z)
      stone.rotation.y = -i * offset * 0.58
      shade.position.set(x, ground + 0.007, z)
      shade.rotation.y = stone.rotation.y
      shade.scale.setScalar(1 - 0.42 * (y - ground - height * 0.5))
    }
    if (!struck) return 'Before impact · Three stones fixed to the gate'
    if (!released) return 'Still attached · The mounting held'
    const state = broken ? '3 pieces' : '1 cluster'
    if (frame === 2) return 'Hit · ' + state + ' released'
    if (!landed) return 'Falling · ' + state
    return (splitOnHit ? 'Split on impact' : broken ? 'Split on landing' : 'Landed together') + ' · ' + state
  }
}
