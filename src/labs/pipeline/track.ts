import { CanvasTexture } from 'three'
import { random } from '../../worlds/primitives'

type Brush = CanvasRenderingContext2D
function paint(w: number, h: number, fn: (c: Brush) => void) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const c = canvas.getContext('2d')!
  fn(c)
  return new CanvasTexture(canvas)
}
function polygon(c: Brush, color: string, ...pts: number[]) {
  c.fillStyle = color
  c.beginPath()
  for (let n = 0; n < pts.length; n += 2) c.lineTo(pts[n], pts[n + 1])
  c.closePath()
  c.fill()
}
function skyline(c: Brush) {
  const sky = c.createLinearGradient(0, 0, 0, 310)
  sky.addColorStop(0, '#1d255b')
  sky.addColorStop(0.4, '#a14783')
  sky.addColorStop(0.73, '#ff8366')
  sky.addColorStop(1, '#ffdc81')
  c.fillStyle = sky
  c.fillRect(0, 0, 1200, 320)
  for (let i = 1; i < 145; i++) {
    c.fillStyle = '#ffe9e8a0'
    c.fillRect(random(i) * 1200, random(i + 178) * 111, 1 + random(i) * 2, 1.6)
  }
  for (let i = 0; i < 17; i++) {
    let x = random(i + 7) * 1200,
      y = 44 + random(i + 50) * 160
    polygon(c, '#ffac9836', x, y, x + 68, y - 7, x + 252, y + 2)
  }
  for (let j = 0; j < 3; j++) {
    c.beginPath()
    c.moveTo(0, 322)
    for (let i = 0; i <= 120; i++)
      c.lineTo(i * 10, 215 + 30 * j - 32 * random(315 * j + i) - 25 * Math.cos(i * 0.18 + j))
    c.lineTo(1200, 322)
    c.closePath()
    c.fillStyle = ['#a04e79', '#774274', '#443566'][j]
    c.fill()
  }
  for (let i = 0; i < 80; i++) {
    const x = i * 16 - 15,
      h = (32 + 145 * random(i + 7)) * (0.2 + (0.8 * Math.abs(x - 600)) / 600),
      y = 313 - h
    c.fillStyle = '#252550'
    c.fillRect(x, y, 29, h)
    c.fillRect(x + 5, y - 11, 14, 13)
    c.fillStyle = '#c37da3'
    c.fillRect(x + 25, y, 3, h)
    for (let k = 0; k < 8; k++)
      if (random(100 * i + k) > 0.54) {
        c.fillStyle = '#ffae87'
        c.fillRect(x + 4, y + k * 12 + 4, 10, 3)
      }
  }
  const road = c.createLinearGradient(0, 301, 0, 600)
  road.addColorStop(0, '#b85c85')
  road.addColorStop(0.2, '#483364')
  road.addColorStop(1, '#161c39')
  c.fillStyle = road
  c.fillRect(0, 301, 1200, 299)
  for (let i = 0; i < 38; i++) {
    const y = 301 + 345 * Math.pow(i / 38, 3)
    c.fillStyle = '#8c75c862'
    c.fillRect(0, y, 1200, 1.5)
  }
  for (const sign of [-1, 1]) {
    c.save()
    c.translate(600, 301)
    c.scale(sign, 1)
    for (let i = 1; i < 14; i++) {
      const x = i * 210
      polygon(c, '#d7659c50', x * 0.01, 0, x * 0.01 + 2, 0, x + 6, 300, x, 300)
    }
    polygon(c, '#0e122c', 32, 0, 620, -78, 620, 140)
    polygon(c, '#ffad79', 32, 0, 620, -78, 620, -65)
    polygon(c, '#f44979', 40, 0, 620, 59, 620, 84)
    polygon(c, '#fcb285', 24, 0, 705, 300, 662, 300)
    for (const p of [0.05, 0.11, 0.21, 0.38, 0.65, 1.08]) {
      c.fillStyle = '#131b39'
      c.fillRect(30 + 521 * p, -260 * p, 15 * p, 325 * p)
      c.fillStyle = '#86fafa'
      c.fillRect(31 + 522 * p, -252 * p, 7 * p, 160 * p)
      polygon(
        c,
        '#fff0ae',
        37 + 520 * p,
        -260 * p,
        37 + 375 * p,
        -219 * p,
        37 + 372 * p,
        -207 * p,
        37 + 522 * p,
        -244 * p,
      )
      polygon(c, '#fff4c2', 226 * p, 300 * p, 267 * p, 300 * p, 197 * p, 231 * p, 167 * p, 231 * p)
    }
    c.restore()
  }
}
function vehicle(c: Brush) {
  c.fillStyle = '#090c22b5'
  c.beginPath()
  c.ellipse(250, 193, 240, 23, 0, 0, Math.PI * 2)
  c.fill()
  for (const sign of [-1, 1]) {
    c.save()
    c.translate(250, 0)
    c.scale(sign, 1)
    const pod = (color: string, ...pts: number[]) => polygon(c, color, ...pts)
    pod('#101328', 145, 90, 220, 88, 228, 176, 213, 198, 150, 198, 143, 161)
    pod('#fe9742', -1, 12, 100, 12, 169, 65, 215, 73, 239, 94, 219, 154, 176, 171, -1, 167)
    pod('#ffd689', -1, 12, 102, 12, 122, 23, -1, 20)
    pod('#131731', -1, 22, 93, 22, 144, 61, -1, 61)
    pod('#35567c', 4, 26, 91, 26, 122, 49, 6, 38)
    pod('#a33039', -1, 85, 221, 83, 238, 95, 217, 151, 154, 170, -1, 163)
    pod('#181830', -1, 99, 220, 94, 205, 136, 137, 161, -1, 159)
    c.shadowBlur = 14
    c.shadowColor = '#ff2449'
    pod('#ff204a', 40, 104, 210, 101, 197, 124, 48, 124)
    pod('#ffecb3', 47, 107, 208, 104, 205, 110, 50, 113)
    c.shadowBlur = 0
    for (let n = 0; n < 4; n++)
      pod('#16142c', 91 + 25 * n, 103, 99 + 25 * n, 103, 93 + 25 * n, 127, 85 + 25 * n, 127)
    pod('#ffbf56', -1, 76, 197, 70, 212, 80, -1, 86)
    pod('#090f22', -1, 142, 149, 140, 130, 176, -1, 182)
    for (let j = 0; j < 5; j++)
      pod('#475374', j * 19 + 5, 150, j * 19 + 12, 150, j * 19 + 16, 172, j * 19 + 7, 176)
    pod('#364064', 169, 50, 185, 48, 176, 82, 164, 82)
    pod('#171528', -1, 48, 224, 40, 230, 54, -1, 60)
    pod('#ffbf56', -1, 47, 226, 38, 227, 42, -1, 51)
    c.shadowBlur = 18
    c.shadowColor = '#12fff4'
    c.fillStyle = '#73fff9'
    c.fillRect(105, 151, 39, 10)
    c.restore()
  }
  c.shadowBlur = 0
  c.fillStyle = '#f7e9c2'
  c.fillRect(215, 105, 70, 28)
  c.fillStyle = '#162344'
  c.font = 'bold 21px monospace'
  c.fillText('GDW', 230, 126)
}
export function track() {
  return { land: { value: paint(1200, 600, skyline) }, car: { value: paint(500, 222, vehicle) } }
}
export function tiles() {
  const t = paint(512, 512, (c) => {
    for (let j = 0; j < 8; j++)
      for (let i = 0; i < 8; i++) {
        const x = 64 * i,
          y = 64 * j
        c.fillStyle = (j + i) % 2 ? '#203055' : '#f3a955'
        c.fillRect(x, y, 64, 64)
        c.strokeStyle = (j + i) % 2 ? '#62caca' : '#ffe6a1'
        c.lineWidth = 2
        c.strokeRect(x + 5, y + 5, 54, 54)
        polygon(c, '#191933', x + 17, y + 44, x + 32, y + 16, x + 47, y + 44)
      }
  })
  return t
}
