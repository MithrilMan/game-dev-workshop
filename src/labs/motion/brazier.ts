import {
  AdditiveBlending,
  Color,
  InstancedMesh,
  Matrix4,
  OctahedronGeometry,
  Sprite,
  SpriteMaterial,
} from 'three'
import { cuboid, glow, group, rand, ring, stick, texture, v, type Holder } from './kit'

const floor = -0.5
const capacity = Math.ceil(145 * 1.9)

// Both displays consume the same simulation. Hide the stonework in the inspector
// and mark the records that the game would skip when submitting the sparks.
export function brazier(root: Holder) {
  const halo = texture(
    (ctx) => {
      const radial = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
      radial.addColorStop(0, '#ffefe9')
      radial.addColorStop(0.26, '#ff842572')
      radial.addColorStop(1, '#ed311400')
      ctx.fillStyle = radial
      ctx.fillRect(0, 0, 128, 128)
    },
    128,
    128,
  )
  const flame = new SpriteMaterial({ map: halo, blending: AdditiveBlending, depthWrite: false })
  function display(x: number, cut: boolean) {
    const base = group(root, v(x, floor))
    if (!cut) {
      for (let i = 0; i < 3; i++) {
        const col = [0x243045, 0x354159, 0x1d263b][i]
        cuboid(base, v(0, -0.17 - i * 0.32), 2.94 - 0.08 * i, 0.315, 1.42, col)
        cuboid(base, v(0, -0.28 - i * 0.32), 3.01 - 0.08 * i, 0.055, 1.46, 0x54607a)
      }
      for (const side of [-1, 1]) {
        for (const offset of [0.72, 1.21]) {
          cuboid(base, v(side * offset, -0.46, 0.74), 0.16, 0.89, 0.06, 0x805241)
          for (const y of [-0.24, -0.68])
            stick(base, v(side * offset, y, 0.76), v(side * offset, y, 0.83), 0.065, 0xe39c51, 0.043)
        }
        cuboid(base, v(side * 1.04, -0.07), 0.88, 0.087, 1.55, 0xd18d45)
      }
      cuboid(base, v(0, -0.47, 0.74), 0.52, 0.52, 0.06, 0xa66030).rotation.z = Math.PI / 4
      cuboid(base, v(0, -0.47, 0.78), 0.41, 0.41, 0.06, 0x241e29).rotation.z = Math.PI / 4
      for (const s of [-1, 0, 1])
        cuboid(base, v(s * 0.112, -0.47, 0.83), 0.047, s ? 0.16 : 0.33, 0.045, glow(0xff9f40))
    } else {
      for (let i = -7; i <= 7; i++) cuboid(base, v(i * 0.2, -0.49, -0.74), 0.008, 0.98, 0.01, glow(0x405068))
      for (let i = 1; i <= 5; i++) cuboid(base, v(0, -i * 0.195, -0.74), 2.81, 0.008, 0.01, glow(0x405068))
      cuboid(base, v(0, -0.015), 2.98, 0.03, 1.48, glow(0x96edff, 0.69))
    }
    const lip = ring(base, v(0, 0.01), 0.31, 0.048, glow(0xffaf39))
    lip.rotation.x = Math.PI / 2
    const light = new Sprite(flame)
    light.position.set(0, 0.08, 0.42)
    light.scale.set(2.16, 1.03, 1)
    base.add(light)
    const points = new InstancedMesh(new OctahedronGeometry(1), glow(0xffffff), capacity)
    points.frustumCulled = false
    base.add(points)
    return points
  }
  const game = display(-1.6, false),
    inspector = display(1.6, true)
  const matrix = new Matrix4()
  const color = new Color()
  return (rate: number, lifetime: number) => {
    // Sample a steady emitter on a birth tick. The oldest allowed age is
    // strictly less than the lifetime, even at an exact multiple of the period.
    const count = Math.ceil((rate * lifetime) / 1000)
    // A continuous glow would drown out a lone spark at the mouth of the burner.
    flame.opacity = Math.min(1, rate / 65)
    let drawn = 0
    for (let i = 0; i < count; i++) {
      const age = i / rate,
        speed = 3.56 + 0.26 * rand(i + 0.37)
      const vx = 1.41 * (rand(i + 0.03) - 0.5)
      const y = age * (speed - 2.14 * age)
      const above = y >= 0
      const length = above ? 0.036 + Math.abs(speed - 4.28 * age) * 0.019 : 0.069
      const width = above ? 0.026 : 0.048
      matrix
        .makeRotationZ(above ? -Math.atan2(vx, speed - 4.28 * age) : 0)
        .scale(v(width, length, width))
        .setPosition(age * vx, y, 0.64 * (rand(i + 0.17) - 0.5))
      color.set(above ? (age < 0.52 ? 0xfff8ca : age < 1.12 ? 0xffbb39 : 0xff6937) : 0x50f5ff)
      inspector.setMatrixAt(i, matrix)
      inspector.setColorAt(i, color)
      if (above) {
        game.setMatrixAt(drawn, matrix)
        game.setColorAt(drawn++, color)
      }
    }
    inspector.count = count
    game.count = drawn
    for (const sparks of [game, inspector]) {
      sparks.instanceMatrix.needsUpdate = true
      sparks.instanceColor!.needsUpdate = true
    }
    return drawn + ' drawn · ' + (count - drawn) + ' below the floor · ' + count + ' active on CPU'
  }
}
