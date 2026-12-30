import { CanvasTexture, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace } from 'three'
import { cuboid, glow, group, mesh, rand, sphere, stick, v, type Holder } from '../motion/kit'

function valley() {
  const page = document.createElement('canvas')
  page.width = 2304
  page.height = 960
  const c = page.getContext('2d')!
  const sky = c.createLinearGradient(0, 0, 0, 660)
  sky.addColorStop(0, '#2c6987')
  sky.addColorStop(0.38, '#78bcc4')
  sky.addColorStop(0.7, '#ffdea3')
  sky.addColorStop(1, '#ffb380')
  c.fillStyle = sky
  c.fillRect(0, 0, 2304, 960)
  const ellipse = (x: number, y: number, w: number, h: number, color: string) => {
    c.fillStyle = color
    c.beginPath()
    c.ellipse(x, y, w, h, 0, 0, Math.PI * 2)
    c.fill()
  }
  for (let i = 0; i < 78; i++) {
    const x = 2304 * rand(i),
      y = 220 + 145 * rand(i + 579)
    ellipse(x, y, 60 + 150 * rand(i + 902), 2 + rand(i + 45) * 10, '#fffada42')
  }
  c.shadowBlur = 80
  c.shadowColor = '#ffe17f'
  ellipse(1150, 335, 54, 54, '#fff9cf')
  c.shadowBlur = 0
  for (let j = 0; j < 3; j++) {
    c.fillStyle = ['#d9b795', '#aa9b90', '#738994'][j]
    c.beginPath()
    c.moveTo(0, 960)
    for (let i = 0; i <= 145; i++)
      c.lineTo(16 * i, 420 + 52 * j + 60 * Math.sin(i * 0.12 + j * 4) - rand(i + j * 319) * 40)
    c.lineTo(2304, 960)
    c.fill()
  }
  for (const x of [560, 1020, 1440, 1840]) {
    const floor = 445 + 46 * Math.sin(x)
    for (let j = -4; j <= 4; j++) {
      const left = x + j * 34,
        top = floor - 104 + Math.abs(j) * 22 + rand(left) * 32
      c.fillStyle = '#809397'
      c.fillRect(left, top, 29, 220)
      c.fillStyle = '#ccb195'
      c.fillRect(left + 20, top, 9, 180)
      c.fillStyle = '#496d80'
      c.beginPath()
      c.moveTo(left - 6, top)
      c.lineTo(left + 14, top - 52)
      c.lineTo(left + 35, top)
      c.fill()
      for (let k = 0; k < 4; k++) c.fillRect(left + 7, top + 9 + 18 * k, 4, 8)
    }
  }
  const mist = c.createLinearGradient(0, 342, 0, 700)
  mist.addColorStop(0, '#ffdfb000')
  mist.addColorStop(1, '#ffe2ac')
  c.fillStyle = mist
  c.fillRect(0, 340, 2304, 620)
  for (let i = 0; i < 24; i++) {
    const x = i * 102 - 40
    c.fillStyle = '#577681'
    c.fillRect(x - 13, 458, 26, 520)
    c.lineWidth = 22
    c.strokeStyle = '#577681'
    c.beginPath()
    c.arc(x + 51, 530, 51, Math.PI, 2 * Math.PI)
    c.stroke()
    c.fillRect(x - 50, 448, 104, 24)
    c.fillStyle = '#bba08a'
    c.fillRect(x - 50, 447, 104, 6)
    if (i % 3 === 0) ellipse(x, 418, 10, 30 + rand(i + 71) * 29, '#315e69')
  }
  for (let i = 0; i < 600; i++) {
    const x = rand(i) * 2304
    ellipse(
      x,
      683 + 80 * Math.sin(x * 0.012) + rand(i + 12) * 92,
      55,
      90,
      ['#3d626c', '#3d7672', '#24505b'][i % 3],
    )
  }
  const map = new CanvasTexture(page)
  map.colorSpace = SRGBColorSpace
  return new MeshBasicMaterial({ map })
}

export const deck = -0.87
export function viaduct(root: Holder) {
  const horizon = mesh(root, new PlaneGeometry(19.2, 8), v(0, 0, -1.7), valley())
  const bridge = group(root)
  const rock = glow(0x304352),
    trim = glow(0xffca6c)
  for (const [left, right] of [
    [-5.6, 6.4],
    [8.5, 13.3],
  ]) {
    const span = right - left
    cuboid(bridge, v(left + span / 2, deck - 0.57), span, 1, 0.6, rock)
    for (let i = 0; i < Math.round(span / 0.6); i++) {
      const x = left + 0.3 + i * 0.6
      cuboid(bridge, v(x, deck - 0.07), 0.59, 0.14, 0.8, i % 3 === 0 ? 0xc57943 : 0xd5995d)
      cuboid(bridge, v(x, deck - 0.23, 0.31), 0.572, 0.12, 0.064, 0x325362)
      cuboid(bridge, v(x, deck - 0.02, 0.41), 0.59, 0.029, 0.03, trim)
      if (i % 3 === 1) {
        cuboid(bridge, v(x, deck - 0.7, 0.31), 0.35, 0.96, 0.2, 0x405375)
        cuboid(bridge, v(x, deck - 0.37, 0.41), 0.17, 0.17, 0.1, trim).rotation.z = Math.PI / 4
      }
    }
  }
  for (const x of [-1.4, 1.3, 4.2, 6.1, 8.75, 10.5]) {
    if (x !== 6.1) {
      const col = x === 8.75 ? 0xff403c : 0x128695
      stick(bridge, v(x, deck, -0.37), v(x, 0.73, -0.37), 0.026, 0x76513a)
      sphere(bridge, v(x, 0.74, -0.37), 0.07, 0xffc15d)
      cuboid(bridge, v(x + 0.16, 0.5, -0.37), 0.32, 0.29, 0.035, glow(col))
      cuboid(bridge, v(x + 0.16, 0.5, -0.345), 0.105, 0.105, 0.02, trim).rotation.z = Math.PI / 4
    }
    for (let i = 0; i < 13; i++) {
      const u = x - 0.21 + rand(i + 43) * 0.35
      sphere(
        bridge,
        v(u, deck - 0.18 - rand(i) * 0.45, 0.46),
        0.065,
        glow(i % 2 ? 0x4ea860 : 0x20765b),
      ).scale.set(0.72, 1.6, 0.6)
    }
  }
  cuboid(bridge, v(6, deck + 0.008, 0.12), 0.52, 0.04, 0.68, trim)
  return (center: number) => {
    horizon.position.x = -center * 0.24
    bridge.position.x = -center
  }
}
