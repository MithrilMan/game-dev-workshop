import { Group, RingGeometry, Shape, ShapeGeometry } from 'three'
import { box, flat, gold, ink, mix, nest, rod, shape } from './kit'

export function banners(root: Group) {
  const friend = flat(0x54f0ca),
    rival = flat(0xff9545)
  const brass = flat(gold),
    stamp = flat(ink),
    hem = flat(0x752f30)
  const emblems: Group[] = []
  const cut = new Shape()
  cut.moveTo(-0.39, 0.47)
  cut.lineTo(0.39, 0.47)
  cut.lineTo(0.39, -0.61)
  cut.lineTo(0, -0.45)
  cut.lineTo(-0.39, -0.61)
  cut.closePath()
  const cloth = new ShapeGeometry(cut)
  const ring = new RingGeometry(0.16, 0.29, 40)
  for (const y of [0.78, -0.78]) {
    const gallery = nest(root, 0, y)
    box(gallery, 0x354260, 0, -0.02, -0.26, 6.53, 1.3, 0.16, 0.03)
    box(gallery, 0x697791, 0, 0.62, -0.13, 6.57, 0.1, 0.24, 0.02)
    box(gallery, 0x49506e, 0, -0.67, -0.13, 6.57, 0.09, 0.24, 0.02)
    for (let i = 0; i < 6; i++) {
      const ours = i === 0 || i === 3 || i === 5
      const flag = nest(gallery, (i - 2.5) * 1.062, 0)
      rod(flag, brass, 0.026, [-0.47, 0.5, 0], [0.47, 0.5, 0])
      for (const side of [-1, 1]) {
        box(flag, brass, side * 0.466, 0.5, 0, 0.09, 0.09, 0.08).rotation.z = Math.PI / 4
        box(flag, hem, side * 0.275, 0.47, 0.02, 0.08, 0.14, 0.05)
      }
      shape(flag, cloth, ours ? friend : rival)
      if (y > 0) continue
      const emblem = nest(flag, 0, -0.025, 0.035)
      emblems.push(emblem)
      if (ours) shape(emblem, ring, stamp)
      else
        for (const angle of [-1, 1]) {
          box(emblem, stamp, 0, 0, 0, 0.135, 0.65, 0.01).rotation.z = (angle * Math.PI) / 4
        }
    }
  }
  return (overlap: number, size: number) => {
    friend.color.setHex(mix(0x54f0ca, 0xff9545, overlap / 100))
    for (const emblem of emblems) {
      emblem.visible = size > 0
      emblem.scale.setScalar(size / 100)
    }
    const colors = overlap === 100 ? 'Identical colors' : 'Two colors'
    return colors + ' · ' + (size === 0 ? 'No symbols' : 'Ring = allies · X = rivals')
  }
}
