import * as T from 'three'
import { midRing, sides, sleeveRing } from './kinematics'
import { cuboid, deg, glow, group, ink, mesh, snow, v, type Holder } from './kit'

const maxLoss = 1 - Math.cos(54 * deg)
const radius = 0.25

// Work in the frame that bisects the two bones. A single relative morph
// widens the middle along the measured axis, then fades toward both cuffs.
function tailoredSleeve(parent: Holder, x: number) {
  const root = group(parent, v(x))
  root.scale.setScalar(1.38)
  const geometry = new T.BufferGeometry()
  const count = (2 * midRing + 1) * sides
  const positions = new T.BufferAttribute(new Float32Array(count * 3), 3)
  const offsets = new T.BufferAttribute(new Float32Array(count * 3), 3)
  const colors = new T.BufferAttribute(new Float32Array(count * 3), 3)
  const indices: number[] = []
  for (let i = 0; i <= 2 * midRing; i++) {
    const step = Math.abs(i - midRing)
    const weight = Math.max(0, 1 - (step / 9) ** 2) ** 2
    for (let j = 0; j < sides; j++) {
      const index = i * sides + j
      const next = i * sides + ((j + 1) % sides)
      const y = radius * Math.cos((2 * Math.PI * j) / sides)
      offsets.setXYZ(index, 0, weight * y * maxLoss, 0)
      const hem = step === 17 || step === 13
      const color = new T.Color(hem ? 0xffc763 : step >= 13 ? 0x4c2631 : 0xcc5632)
      if (step === 15 && j % 2 === 0) color.setHex(0xfaa841)
      if (step === 0) color.setHex(0xfa9360)
      colors.setXYZ(index, color.r, color.g, color.b)
      if (i) indices.push(index - sides, next - sides, index, next - sides, next, index)
    }
  }
  geometry.setIndex(indices)
  geometry.setAttribute('position', positions)
  geometry.setAttribute('color', colors)
  geometry.morphTargetsRelative = true
  geometry.morphAttributes.position = [offsets]
  const cloth = mesh(
    root,
    geometry,
    v(),
    new T.MeshStandardMaterial({ side: T.DoubleSide, flatShading: true, vertexColors: true, roughness: 0.6 }),
  )
  cloth.frustumCulled = false
  const gauge = group(root, v(0, 0, 0.32))
  const bar = cuboid(gauge, v(), 0.031, 1, 0.016, glow(ink))
  const ticks = [-1, 1].map(() => cuboid(gauge, v(0, 0, 0.02), 0.155, 0.023, 0.013, glow(snow)))
  const axis = v(0, 0, 1)
  let previous = -1
  return (angle: number, strength: number) => {
    const half = angle / 2
    if (angle !== previous) {
      previous = angle
      root.position.y = -0.69 * Math.sin(half)
      for (let i = 0; i <= 2 * midRing; i++) {
        const { vertices } = sleeveRing(i, angle, 10)
        vertices.forEach((point, j) => {
          point.applyAxisAngle(axis, -half)
          positions.setXYZ(i * sides + j, point.x, point.y, point.z)
        })
      }
      positions.needsUpdate = true
    }
    const influence = (strength * (1 - Math.cos(half))) / maxLoss
    cloth.morphTargetInfluences![0] = influence
    const a = midRing * sides,
      b = a + sides / 2
    const height = (i: number) => positions.getY(i) + offsets.getY(i) * influence
    ticks[0].position.y = height(a)
    ticks[1].position.y = height(b)
    bar.scale.y = height(a) - height(b)
    return Math.round((100 * bar.scale.y) / (radius * 2))
  }
}

export function sleeves(root: Holder) {
  const before = tailoredSleeve(root, -1.59)
  const after = tailoredSleeve(root, 1.59)
  return (bend: number, correction: number) => {
    const left = before(bend * deg, 0),
      right = after(bend * deg, correction / 100)
    return 'Elbow width · Left ' + left + '% · Right ' + right + '% of straight sleeve'
  }
}
