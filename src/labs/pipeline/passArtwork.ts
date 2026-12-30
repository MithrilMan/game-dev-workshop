// Both paintings share the same vanishing point. The exposure study opens a
// portal onto the pass, so a change of exposure never moves the road markings.
type Brush = CanvasRenderingContext2D
function polygon(c: Brush, color: string, ...p: number[]) {
  c.beginPath()
  for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1])
  c.closePath()
  c.fillStyle = color
  c.fill()
}
function mountains(c: Brush, noise: () => number) {
  const sky = c.createLinearGradient(0, 0, 0, 350)
  sky.addColorStop(0, '#1c5ba8')
  sky.addColorStop(0.7, '#6dccfc')
  sky.addColorStop(1, '#ffecbb')
  c.fillStyle = sky
  c.fillRect(0, 0, 1200, 600)
  for (let i = 0; i < 32; i++) {
    const x = noise() * 1200,
      y = 60 + noise() * 236
    polygon(c, '#fffed854', x, y, x + 94, y - 6, x + 153, y + 1, x + 20, y + 4)
  }
  for (let i = 0; i < 12; i++) {
    const x = i === 11 ? 594 : 1200 * noise(),
      y = i === 11 ? 277 : 148 + 153 * noise(),
      s = 340 - y
    polygon(c, '#849cc1', x - 1.6 * s, 350, x, y, x + 1.6 * s, 350)
    polygon(
      c,
      '#4e69a0',
      x,
      y,
      x + 0.22 * s,
      y + 0.51 * s,
      x + 0.15 * s,
      y + 0.68 * s,
      x + 0.58 * s,
      350,
      x + 1.6 * s,
      350,
    )
    polygon(
      c,
      '#fffbea',
      x - s * 0.81,
      y + 0.54 * s,
      x,
      y,
      x + s * 0.53,
      y + 0.37 * s,
      x + s * 0.06,
      y + 0.17 * s,
      x - 0.07 * s,
      y + 0.42 * s,
      x - 0.17 * s,
      y + 0.3 * s,
      x - 0.51 * s,
      y + 0.54 * s,
      x - 0.43 * s,
      y + 0.38 * s,
    )
  }
  for (let i = 0; i < 350; i++) {
    const x = noise() * 1200,
      h = (noise() + 0.24) * (12 + Math.abs(x - 600) * 0.48)
    polygon(c, i < 170 ? '#31768a' : '#164a56', x - h * 0.23, 355, x, 351 - h, x + h * 0.23, 355)
  }
}
function vault(c: Brush) {
  const arch = c.createRadialGradient(600, 343, 60, 600, 343, 660)
  arch.addColorStop(0, '#c7e9ef')
  arch.addColorStop(0.24, '#415978')
  arch.addColorStop(0.56, '#243047')
  arch.addColorStop(1, '#54617c')
  c.fillStyle = arch
  c.fillRect(0, 0, 1200, 600)
  for (let a = 0; a < Math.PI * 2; a += Math.PI / 14) {
    const x = Math.cos(a),
      y = Math.sin(a)
    polygon(
      c,
      '#14162771',
      600,
      342,
      600 + 970 * x,
      342 + 970 * y,
      600 + 976 * x - y * 6,
      342 + 976 * y + x * 6,
    )
  }
  for (const r of [720, 545, 410, 304, 231, 173, 130, 98, 74, 55, 42]) {
    c.beginPath()
    c.arc(600, 342, r, 0, 2 * Math.PI)
    c.strokeStyle = '#151c2d'
    c.lineWidth = r * 0.04
    c.stroke()
    c.beginPath()
    c.arc(600, 342, r * 0.979, 0, 2 * Math.PI)
    c.strokeStyle = '#99c3cb6e'
    c.lineWidth = r * 0.008
    c.stroke()
  }
  for (const side of [1, -1]) {
    c.save()
    c.translate(600, 342)
    c.scale(side, 1)
    polygon(c, '#142234', 0, 0, 605, -118, 605, 190)
    polygon(c, '#217581', 0, 0, 605, -94, 605, -35)
    polygon(c, '#8bd9dd', 0, 0, 605, -94, 605, -88)
    polygon(c, '#ebac60', 0, 0, 605, 61, 605, 70)
    polygon(c, '#08101f', 0, 0, 415, -385, 389, -432)
    for (let z = 645; z > 42; z *= 0.71) {
      c.save()
      c.scale(z / 500, z / 500)
      polygon(c, '#111828', 490, -94, 502, -96, 502, 78, 490, 75)
      polygon(c, '#faca69', 470, 63, 492, 65, 492, 84, 470, 80)
      polygon(c, '#ffc460', 277, -297, 338, -364, 322, -372, 264, -304)
      polygon(c, '#fffcd7', 278, -301, 334, -364, 324, -368, 270, -305)
      const glow = c.createRadialGradient(306, -334, 2, 306, -334, 107)
      glow.addColorStop(0, '#fffda88a')
      glow.addColorStop(1, '#ff940000')
      c.fillStyle = glow
      c.fillRect(195, -445, 225, 225)
      c.restore()
    }
    c.restore()
  }
}
function road(c: Brush, inside: boolean, noise: () => number) {
  const asphalt = c.createLinearGradient(0, 342, 0, 600)
  asphalt.addColorStop(0, inside ? '#7993ac' : '#c3c9ce')
  asphalt.addColorStop(1, inside ? '#182638' : '#666377')
  c.fillStyle = asphalt
  c.beginPath()
  c.moveTo(600, 341)
  c.lineTo(1620, 600)
  c.lineTo(-420, 600)
  c.fill()
  for (const side of [1, -1]) {
    c.save()
    c.translate(600, 342)
    c.scale(side, 1)
    polygon(c, '#263141', 0, 0, 611, 98, 611, 175)
    polygon(c, '#92a2a4', 0, 0, 611, 98, 611, 109)
    polygon(c, '#111e31', 0, 0, 611, 152, 611, 171)
    polygon(c, '#ffb731', 0, 0, 488, 261, 512, 261)
    polygon(c, '#ffcd81', 0, 0, 469, 261, 475, 261)
    for (let z = 290; z > 8; z *= 0.56) {
      polygon(
        c,
        inside ? '#acd5df' : '#ecedea',
        0.91 * z,
        z,
        0.97 * z,
        z,
        0.72 * z,
        0.74 * z,
        0.675 * z,
        0.74 * z,
      )
    }
    c.restore()
  }
  for (let i = 0; i < 2300; i++) {
    const x = noise() * 1200,
      y = 342 + noise() * 259
    c.fillStyle = i % 2 ? '#ffffff14' : '#141c3038'
    c.fillRect(x, y, noise() * 12, 1 + noise())
  }

  // A barrier across the right lane is the detail a driver needs to spot.
  c.save()
  c.translate(835, 484)
  c.scale(0.67, 0.74)
  c.transform(1, 0.058, 0, 1, 0, 0)
  c.fillStyle = '#0613229e'
  c.beginPath()
  c.ellipse(0, 36, 141, 11, 0, 0, 2 * Math.PI)
  c.fill()
  for (const x of [-80, 68]) {
    c.fillStyle = '#152037'
    c.fillRect(x - 14, 27, 42, 10)
    c.fillStyle = '#91aec0'
    c.fillRect(x, -34, 11, 66)
    c.fillStyle = '#e49a36'
    c.beginPath()
    c.arc(x + 5, -36, 10, 0, 2 * Math.PI)
    c.fill()
  }
  c.fillStyle = '#1d283b'
  c.fillRect(-120, -29, 240, 41)
  c.fillStyle = '#eee3c5'
  c.fillRect(-118, -26, 236, 33)
  for (let x = -115; x <= 64; x += 43) polygon(c, '#db3f25', x, -26, x + 23, -26, x + 44, 7, x + 21, 7)
  c.restore()
}
export function passArtwork(inside: boolean) {
  const view = document.createElement('canvas')
  view.width = 1200
  view.height = 600
  const c = view.getContext('2d')!
  let seed = 873
  const noise = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  if (inside) vault(c)
  else mountains(c, noise)
  road(c, inside, noise)
  return view
}
