import { IcosahedronGeometry, MeshStandardMaterial } from 'three'
import { cuboid, glow, group, mesh, rand, ring, v, type Holder } from '../motion/kit'
import { roomOffset } from '../../illustrations/jolt'
import { hall } from './hall'

export function impact(root: Holder) {
  const room = group(root)
  hall(room)
  const stone = new IcosahedronGeometry(0.63, 1)
  const points = stone.getAttribute('position')
  for (let i = 0; i < points.count; i++) {
    const x = points.getX(i),
      y = points.getY(i),
      z = points.getZ(i)
    const warp = 1 + 0.09 * Math.sin(x * 11 + y * 7 - z * 5)
    points.setXYZ(i, x * warp, Math.max(-0.55, y * warp), z * warp)
  }
  stone.computeVertexNormals()
  const boulder = mesh(
    room,
    stone,
    v(0, 0, 0.39),
    new MeshStandardMaterial({ color: 0x666176, flatShading: true, roughness: 0.72 }),
  )
  const floor = -1.166
  const haloPaint = glow(0xffdb77, 0.99)
  const halo = ring(room, v(0, floor + 0.015, 0.83), 1, 0.023, haloPaint)
  const debris = Array.from({ length: 42 }, (_, i) => {
    const chip = mesh(
      room,
      new IcosahedronGeometry(0.018 + 0.041 * rand(i + 411)),
      v(),
      i % 3 ? 0xba7458 : glow(0xffd489),
    )
    return {
      chip,
      x: (i % 2 ? -1 : 1) * (0.36 + 0.24 * rand(i)),
      z: rand(i + 61),
      speed: 1.55 + rand(i + 42) * 2.65,
      duration: 0.21 + 0.46 * rand(i + 11),
    }
  })
  // Unshaken sights use the same depth as the two gold diamond centers.
  for (const s of [-1, 1]) {
    for (const d of [-1, 1]) {
      const x = s * 2.35 + d * 0.38
      cuboid(root, v(x, 0, 0.09), 0.377, 0.094, 0.02, glow(0x12182d))
      cuboid(root, v(x, 0, 0.11), 0.33, 0.038, 0.02, glow(0x84fffc))
    }
  }
  return (strength: number, progress: number) => {
    const ms = (progress - 20) * 20
    const t = ms / 1000
    const shake = (roomOffset(t) * strength) / 100
    room.position.y = 3.3 * shake
    boulder.position.y = floor + 0.55 + (t < 0 ? 2.89 * (1 - ((t + 0.4) / 0.4) ** 2) : 0)
    halo.visible = t >= 0 && t < 0.42
    const r = 0.54 + 3.45 * Math.max(0, t)
    halo.scale.set(r, 0.105 * r, 1)
    haloPaint.opacity = Math.max(0, 1 - t / 0.42)
    for (const { chip, x, z, speed, duration } of debris) {
      const time = t / duration
      chip.visible = time >= 0 && time < 1
      if (!chip.visible) continue
      chip.position.set(
        x + Math.sign(x) * t * speed,
        floor + 0.03 + 4.9 * t * (duration - t),
        0.52 + z * 0.44,
      )
      chip.rotation.set(t * 9, 13 * t, 8 * t)
    }
    const when = ms < 0 ? -ms + ' ms before' : ms === 0 ? 'Impact' : ms + ' ms after'
    const amount = Math.abs(shake) * 100
    const offset = amount < 0.05 ? 'Under 0.1%' : amount.toFixed(1) + '%'
    return when + ' · ' + (shake === 0 ? 'Hall aligned' : offset + ' of frame ' + (shake > 0 ? 'up' : 'down'))
  }
}
