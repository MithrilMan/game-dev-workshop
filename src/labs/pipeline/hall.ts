import { MeshBasicMaterial } from 'three'
import { cuboid, glow, plane, ring, stick, texture, v, type Holder } from '../motion/kit'

function glass() {
  return texture(
    (c) => {
      const grad = c.createLinearGradient(0, 0, 0, 640)
      grad.addColorStop(0, '#2d3988')
      grad.addColorStop(0.52, '#d0817e')
      grad.addColorStop(0.85, '#ffec9d')
      c.fillStyle = grad
      c.fillRect(0, 0, 320, 640)
      c.translate(160, 226)
      for (let i = 0; i < 16; i++) {
        c.rotate(Math.PI / 8)
        c.fillStyle = i % 2 ? '#ffdab557' : '#471c6640'
        c.beginPath()
        c.moveTo(0, 0)
        c.lineTo(-98, 520)
        c.lineTo(99, 520)
        c.closePath()
        c.fill()
      }
      for (let x = -220; x < 300; x += 55) {
        for (let y = -300; y < 460; y += 90) {
          c.strokeStyle = '#261839a8'
          c.lineWidth = 3
          c.beginPath()
          c.moveTo(x, y)
          c.lineTo(x + 27.5, y + 45)
          c.lineTo(x, y + 90)
          c.lineTo(x - 27.5, y + 45)
          c.closePath()
          c.stroke()
        }
      }
      for (const r of [112, 98, 57, 51]) {
        c.fillStyle = r === 51 ? '#fffabc' : '#6c426e99'
        c.strokeStyle = '#ffd682'
        c.lineWidth = 6
        c.beginPath()
        c.arc(0, 0, r, 0, Math.PI * 2)
        c.fill()
        c.stroke()
      }
    },
    320,
    640,
  )
}

export function hall(root: Holder) {
  const window = new MeshBasicMaterial({ map: glass() })
  const stone = 0x594459,
    gilt = 0xc38b44
  cuboid(root, v(0, 0, -1.7), 15, 8, 0.35, 0x331e3b)
  for (const x of [-4.3, 0, 4.3]) {
    for (const [dx, h] of [
      [-0.71, 0.1],
      [0, 0.46],
      [0.71, 0.1],
    ]) {
      const X = x + dx
      cuboid(root, v(X, h, -1.4), 0.68, 2.46, 0.1, stone)
      plane(root, v(X, h + 0.07, -1.29), 0.56, 2, window)
      cuboid(root, v(X, h - 0.95, -1.26), 0.64, 0.06, 0.12, gilt)
    }
  }
  for (const s of [-1, 1]) {
    const x = s * 2.35
    stick(root, v(x, -1.1, -0.37), v(x, 2.46, -0.37), 0.29, stone, 0.215)
    for (let i = -1; i <= 1; i++)
      stick(root, v(x + i * 0.12, -0.86, -0.11), v(x + i * 0.12, 2, -0.11), 0.031, gilt)
    for (const y of [-0.9, -0.76, 0, 1.31, 1.42]) {
      cuboid(root, v(x, y, -0.28), 0.66, 0.08, 0.56, gilt)
    }
    cuboid(root, v(x, -1.07, -0.36), 0.79, 0.32, 0.71, stone)
    cuboid(root, v(x, 0, 0), 0.315, 0.315, 0.08, glow(0x291e3c)).rotation.z = Math.PI / 4
    cuboid(root, v(x, 0, 0.063), 0.187, 0.187, 0.055, glow(0xffcc54)).rotation.z = Math.PI / 4
    const flag = 1.58 * s
    cuboid(root, v(flag, 1.15, -0.94), 0.65, 2.25, 0.04, 0xa1193d)
    cuboid(root, v(flag, 0.031, -0.94), 0.46, 0.46, 0.04, 0x9b1836).rotation.z = Math.PI / 4
    ring(root, v(flag, 0.57, -0.9), 0.19, 0.016, gilt)
    cuboid(root, v(flag, 0.57, -0.88), 0.17, 0.17, 0.04, gilt).rotation.z = Math.PI / 4
    for (const side of [-0.27, 0.27]) cuboid(root, v(flag + side, 1.09, -0.87), 0.022, 2.1, 0.022, gilt)
  }
  cuboid(root, v(0, -1.92, -0.05), 15, 1.5, 1.05, stone)
  for (let i = -8; i <= 8; i++) {
    cuboid(root, v(i * 0.84, -1.256, 0), 0.828, 0.18, 1.2, i % 2 ? 0x725075 : 0x9b6b74)
    cuboid(root, v(i * 0.84, -1.41, 0.56), 0.828, 0.044, 0.03, glow(0xffcb69))
  }
}
