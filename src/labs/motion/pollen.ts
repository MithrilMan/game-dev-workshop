import * as T from 'three'
import { glade } from './glade'
import { v, glow, plane, ring, stick, rand, type Holder } from './kit'

const width = 6.6
const projection = width / 4
export function pollen(root: Holder) {
  plane(root, v(0, 0, -1.62), width, 3.3, new T.MeshBasicMaterial({ map: glade() }))
  const motes = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), glow(0xffffff), 460)
  motes.frustumCulled = false
  const transform = new T.Matrix4()
  const records = Array.from({ length: 460 }, (_, i) => {
    const tracked = i < 2
    const z = tracked ? 1 + 3 * i : 1 + 3.1 * rand(i * 0.53)
    const home = tracked ? 0 : (rand(3.86 * i) - 0.5) * 8.8
    const y = tracked ? -0.54 + i * 1.16 : (rand(2.7 * i) - 0.5) * 3.11
    // Keep the lighting fixed for each mote as the observer moves.
    const distance = Math.abs(home + 0.3 - 0.28 * y)
    const light = 1 - T.MathUtils.smoothstep(distance, 0.2, 1.42)
    const color = new T.Color(0x71a1b7).lerp(new T.Color(0xffdf83), light)
    if (tracked) color.set(i ? 0x60fff6 : 0xffe083)
    motes.setColorAt(i, color)
    return {
      z,
      home,
      y,
      depth: 1.2 - z * 0.56,
      radius: (tracked ? 0.093 : 0.018 + 0.047 * rand(i * 4.54)) / z,
    }
  })
  root.add(motes)
  const markers = records.slice(0, 2).map(({ y, depth }, i) => {
    const color = i ? 0x60fff6 : 0xffe083
    const border = ring(root, v(0, y, depth), 0.149, 0.016, glow(0xffffff))
    const ruler = stick(root, v(-0.5, 0), v(0.5, 0), 0.014, glow(color))
    const origin = stick(root, v(0, y - 0.09, depth), v(0, y + 0.09, depth), 0.013, glow(0xffffff))
    return { border, ruler, origin }
  })
  // A camera translating by d meters moves an image by f*d/z. The third
  // coordinate only separates the layers for the optional orbit inspection.
  return (amount: number, cm: number) => {
    motes.count = amount
    for (let i = 0; i < amount; i++) {
      const { z, home, y, depth, radius } = records[i]
      const x = home - (projection * (cm / 100)) / z
      const r = radius * T.MathUtils.smoothstep(3.3 - Math.abs(x), 0, 0.38)
      motes.setMatrixAt(i, transform.makeScale(r, r, r).setPosition(x, y, depth))
      if (i < 2) {
        const { border, ruler, origin } = markers[i]
        border.position.x = x
        ruler.position.set(x / 2, y, depth - 0.03)
        ruler.scale.y = Math.abs(x)
        origin.visible = ruler.visible = cm !== 0
      }
    }
    motes.instanceMatrix.needsUpdate = true
    const travel = (z: number) => Number((Math.abs(cm) / (4 * z)).toFixed(2)) + '%'
    return 'Across the frame · Near ' + travel(1) + ' · Far ' + travel(4)
  }
}
