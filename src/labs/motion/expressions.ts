import * as T from 'three'
import { glow, gold, group, line, mesh, range, ring, sphere, sqrt, strips, v, type Holder } from './kit'

type Strip = (x: number, weight: number) => [T.Vector3, T.Vector3]
const skin = 0x94bb66
const ink = 0x301e32

// Two rows of matching vertices per feature. Bake the offsets once. Sliders only set morph weights.
function features(root: Holder) {
  const muscles: T.Mesh[][] = [[], []]
  function ribbon(parent: Holder, channel: 0 | 1, color: number, sample: Strip) {
    const pose = (w: number) => range(41).flatMap((i) => sample((i - 20) / 20, w))
    const base = pose(0),
      target = pose(1)
    const geo = strips(base)
    geo.morphTargetsRelative = true
    geo.morphAttributes.position = [
      new T.Float32BufferAttribute(
        target.flatMap((p, i) => p.sub(base[i]).toArray()),
        3,
      ),
    ]
    const part = mesh(parent, geo, v(), glow(color))
    muscles[channel].push(part)
  }
  for (const sign of [-1, 1]) {
    const eye = group(root, v(sign * 0.36, 0.225, 0.762))
    eye.rotation.y = sign * 0.34
    const lens = (x: number, y: number, z: number, r: number, c: number) => {
      mesh(eye, new T.CircleGeometry(r, 48), v(x, y, z), glow(c))
    }
    lens(0, 0, 0, 0.204, 0xffedcb)
    lens(-sign * 0.018, 0, 0.004, 0.155, ink)
    lens(-sign * 0.018, 0, 0.008, 0.135, 0xc96a25)
    lens(-sign * 0.018, 0.018, 0.012, 0.103, 0x211829)
    lens(-0.057, 0.078, 0.016, 0.044, 0xffffff)
    lens(0.06, -0.058, 0.016, 0.018, 0xffe6a8)
    const lid = (x: number, w: number) => (0.214 - 0.249 * w) * sqrt(1 - x * x)
    for (const half of [-1, 1]) {
      ribbon(eye, 1, half === 1 ? 0x87a355 : 0xa2b961, (x, w) => [
        v(x * 0.22, half * 0.222 * sqrt(1 - x * x), 0.02),
        v(x * 0.22, half === 1 ? lid(x, w) : (-0.214 + 0.179 * w) * sqrt(1 - x * x), 0.02),
      ])
    }
    ribbon(eye, 1, ink, (x, w) => [
      v(x * 0.225, lid(x, w) - 0.02, 0.025),
      v(x * 0.225, lid(x, w) + 0.02, 0.025),
    ])
    ribbon(eye, 0, 0x452236, (x, w) => {
      const y = 0.326 + 0.051 * (1 - x * x) + w * (0.03 - 0.04 * sign * x)
      return [v(x * 0.25, y, 0.014), v(x * 0.25, y + 0.081 * (1 - 0.55 * sign * x), 0.014)]
    })
  }
  // An authored scale of 40 mm per unit gives an 8 mm rise and 4 mm spread at each corner.
  const lips = (x: number, w: number, t: number) => {
    const u = x * (0.39 + 0.1 * w)
    const y = -0.343 + 0.2 * x * x * w + (0.055 * w - t * (0.046 + 0.22 * w)) * sqrt(1 - x * x)
    return v(u, y, 0.842 - 0.41 * u * u - 0.29 * y * y)
  }
  ribbon(root, 0, ink, (x, w) => [lips(x, w, 0), lips(x, w, 1)])
  ribbon(root, 0, 0xfff3d9, (x, w) => [
    lips(0.91 * x, w, 0.09).add(v(0, 0, 0.006)),
    lips(0.91 * x, w, 0.09 + 0.29 * w).add(v(0, 0, 0.006)),
  ])
  ribbon(root, 0, 0xf56c76, (x, w) => [
    lips(0.58 * x, w, 0.93 - 0.24 * (1 - x * x) * w).add(v(0, 0, 0.008)),
    lips(0.58 * x, w, 0.93).add(v(0, 0, 0.008)),
  ])
  return (smile: number, blink: number) => {
    for (const [channel, parts] of muscles.entries())
      for (const part of parts) {
        part.morphTargetInfluences![0] = (channel === 0 ? smile : blink) / 100
      }
  }
}

function portrait(root: Holder, x: number) {
  const skull = group(root, v(x, 0.06))
  sphere(skull, v(0, 0.04), 1, skin).scale.set(0.91, 1, 0.82)
  for (const side of [-1, 1]) {
    const ear = group(skull, v(side * 0.95, 0.14))
    ear.rotation.z = side * 0.54
    sphere(ear, v(), 1, skin).scale.set(0.54, 0.29, 0.19)
    sphere(ear, v(0, 0, 0.05), 1, 0xc76a53).scale.set(0.42, 0.2, 0.16)
    ring(skull, v(side * 1.04, -0.067, 0.115), 0.114, 0.024, gold)
    for (let i = 0; i < 3; i++) {
      const px = 0.44 + 0.091 * i,
        py = -0.071 + (i === 1 ? 0.047 : 0)
      sphere(
        skull,
        v(side * px, py, 0.83 * sqrt(1 - (px / 0.91) ** 2 - (py - 0.04) ** 2)),
        0.023,
        glow(0x93543c),
      )
    }
  }
  sphere(skull, v(0, -0.033, 0.8), 0.16, 0xdb8455).scale.set(1.11, 0.83, 0.98)
  for (const s of [-1, 1]) sphere(skull, v(0.083 * s, -0.099, 0.916), 0.028, 0x82462e)
  const collar = group(skull, v(0, -0.97, -0.04))
  sphere(collar, v(0, -0.46), 1, 0x3e3956).scale.set(1.22, 0.5, 0.57)
  for (const sign of [-1, 1]) {
    const fold = sphere(collar, v(0.14 * sign, sign * 0.043, 0.12), 1, 0xb7394a)
    fold.scale.set(0.68, 0.247, 0.58)
    fold.rotation.z = sign * 0.27
  }
  ring(collar, v(-0.41, -0.1, 0.69), 0.105, 0.032, gold)
  const cap = group(skull, v(0, 0.862, -0.019))
  cap.rotation.z = -0.083
  sphere(cap, v(0, 0.107), 1, 0x392952).scale.set(0.763, 0.478, 0.71)
  line(
    cap,
    [v(-0.75, 0, 0.21), v(-0.44, 0.012, 0.551), v(0, 0.03, 0.646), v(0.43, 0.012, 0.556), v(0.75, 0, 0.21)],
    0.084,
    0x774589,
  )
  sphere(cap, v(0.013, 0.034, 0.727), 0.092, gold)
  return features(skull)
}

export function expressions(root: Holder) {
  portrait(root, -1.59)
  const setWeights = portrait(root, 1.59)
  return (smile: number, blink: number) => {
    setWeights(smile, blink)
    return 'Right portrait · Mouth corners ' + Number((smile * 0.08).toFixed(2)) + ' mm up'
  }
}
