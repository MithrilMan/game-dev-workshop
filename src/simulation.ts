export type Point = [number, number]
type Context = CanvasRenderingContext2D
const noise = (i: number) => {
  const a = Math.sin(i * 12.9898 + 21.881) * 43758.5453
  return a - Math.floor(a)
}
function circle(c: Context, x: number, y: number, r: number, color: string, stroke = 0) {
  c.beginPath()
  c.arc(x, y, r, 0, Math.PI * 2)
  if (stroke) {
    c.lineWidth = stroke
    c.strokeStyle = color
    c.stroke()
  } else {
    c.fillStyle = color
    c.fill()
  }
}

export function drawField(c: Context, [x, y]: Point, [radius, band]: number[]) {
  c.setTransform(2, 0, 0, 2, 0, 0)
  c.fillStyle = '#101325'
  c.fillRect(0, 0, 600, 300)
  for (let i = radius + 336; i > 0; i -= 14) {
    const rel = Math.abs(i - radius)
    circle(
      c,
      300,
      150,
      i,
      i > radius ? 'rgba(130,92,245,' + (0.03 + Math.max(0, 150 - rel) / 1450) + ')' : 'rgba(34,215,203,.3)',
    )
    circle(c, 300, 150, i, '#ffffff3d', 0.5)
  }
  for (let j = 0; j < 600; j += 15) for (let k = 0; k < 300; k += 15) circle(c, j, k, 0.66, '#ffffff40')
  if (band) circle(c, 300, 150, radius, '#ffc45788', 2 * band)
  circle(c, 300, 150, radius, 'white', 1.8)
  const d = Math.hypot(x - 300, y - 150),
    a = Math.atan2(y - 150, x - 300)
  const px = 300 + radius * Math.cos(a),
    py = 150 + radius * Math.sin(a)
  c.setLineDash([3, 3])
  c.strokeStyle = '#eee'
  c.lineWidth = 1
  c.beginPath()
  c.moveTo(300, 150)
  c.lineTo(px, py)
  c.stroke()
  c.setLineDash([])
  c.lineWidth = 2
  c.strokeStyle = '#ffde71'
  c.beginPath()
  c.moveTo(px, py)
  c.lineTo(x, y)
  c.stroke()
  circle(c, px, py, 3, '#fff')
  circle(c, x, y, 6, '#161628')
  circle(c, x, y, 4.5, '#ffde71')
  const distance = d - radius
  return (
    'Distance ' +
    (distance > 0 ? '+' : '') +
    distance.toFixed(1) +
    ' u · ' +
    (Math.abs(distance) < 0.05 ? 'Boundary' : distance < 0 ? 'Inside' : 'Outside')
  )
}

const wall = (x: number, y: number) =>
  (x === 27 && y >= 6 && y < 22) || (y === 21 && x > 27 && x < 41) || (x === 44 && y >= 10 && y <= 15)
function sees(x: number, y: number, u: number, v: number, r: number) {
  const n = Math.hypot(u - x, v - y)
  if (n > r) return false
  for (let i = 0.5; i < n; i += 0.5) {
    const a = Math.round(x + ((u - x) * i) / n),
      b = Math.round(y + ((v - y) * i) / n)
    if ((a !== u || b !== v) && wall(a, b)) return false
  }
  return true
}
export function drawMap(c: Context, [x, y]: Point, [r, count]: number[], known: Set<number>) {
  c.setTransform(2, 0, 0, 2, 0, 0)
  const u = Math.floor(x / 10),
    v = Math.floor(y / 10)
  let players: Point[] = [[u, v]]
  if (count === 2) players.push([39, 12])
  players = players.filter(([a, b]) => !wall(a, b))
  const patrol = 9 * 60 + 20
  let patrolVisible = false
  let total = 0
  for (let j = 0; j < 30; j++)
    for (let i = 0; i < 60; i++) {
      const index = j * 60 + i,
        k = noise(index),
        center = 12 + Math.sin(j * 0.24) * 5
      const visible = players.some(([a, b]) => sees(a, b, i, j, r))
      // The scout approached from the west. Show remembered tiles from that journey.
      if (i < 21 && sees(9, 12, i, j, 11)) known.add(index)
      if (visible) {
        known.add(index)
        total++
      }
      const stream = Math.abs(i - center) < 1.9
      const path = Math.abs(j - 14 - Math.cos(i * 0.22) * 3) < 1.5
      const tree = !stream && !path && k > 0.69
      const X = i * 10,
        Y = j * 10
      c.fillStyle = wall(i, j)
        ? '#a6a7bc'
        : path
          ? '#d9b677'
          : stream
            ? '#3686bd'
            : k > 0.48
              ? '#67975d'
              : '#689e60'
      c.fillRect(X, Y, 10, 10)
      if (wall(i, j)) {
        c.fillStyle = '#646876'
        c.fillRect(X, Y + 7, 10, 3)
        c.fillStyle = '#e3decb'
        c.fillRect(X, Y, 9, 2)
      } else if (tree) {
        circle(c, X + 6, Y + 6, 4, '#184737')
        circle(c, X + 4.5, Y + 4, 3.8, k > 0.85 ? '#2a7243' : '#408447')
        circle(c, X + 4, Y + 3, 2, '#83bd5a')
      } else if (visible && index % 43 === 1) {
        if (index === patrol) {
          patrolVisible = true
          circle(c, X + 5, Y + 5, 9, '#171120', 4)
          circle(c, X + 5, Y + 5, 9, '#ffec89', 2)
        }
        circle(c, X + 5, Y + 5, 4, '#7a2523')
        circle(c, X + 5, Y + 4, 3, '#ff684f')
      }
      if (!visible) {
        c.fillStyle = known.has(index) ? '#151731a8' : k > 0.5 ? '#131728' : '#151a2a'
        c.fillRect(X, Y, 10, 10)
      }
      c.strokeStyle = '#0c14222e'
      c.lineWidth = 0.5
      c.strokeRect(X, Y, 10, 10)
    }
  for (const [a, b] of players) {
    circle(c, a * 10 + 5, b * 10 + 5, 9, '#06162d')
    circle(c, a * 10 + 5, b * 10 + 5, 7, '#fff')
    circle(c, a * 10 + 5, b * 10 + 5, 5, '#7756f5')
  }
  return {
    summary: wall(u, v) ? 'Wall · move scout' : total + ' visible · ' + known.size + ' explored',
    patrol: patrolVisible
      ? 'Patrol in sight'
      : known.has(patrol)
        ? 'Patrol out of sight'
        : 'Patrol undiscovered',
  }
}

export function drawSparks(c: Context, time: number, rate: number, life: number, bounce: number) {
  c.setTransform(2, 0, 0, 2, 0, 0)
  c.globalCompositeOperation = 'source-over'
  c.fillStyle = '#0c0b1b'
  c.fillRect(0, 0, 600, 300)
  const glow = c.createRadialGradient(300, 233, 2, 300, 233, 230)
  glow.addColorStop(0, '#ff8b38')
  glow.addColorStop(0.21, '#862a2140')
  glow.addColorStop(0.79, '#29132d40')
  glow.addColorStop(1, '#0c0b1b')
  c.fillStyle = glow
  c.fillRect(0, 0, 600, 300)
  c.fillStyle = '#703734'
  c.fillRect(0, 261, 600, 1)
  c.globalCompositeOperation = 'lighter'
  for (let i = Math.ceil((time - life) * rate); i <= time * rate; i++) {
    const age = time - i / rate
    let x = 300,
      y = 233,
      vx = 240 * (noise(i * 3) - 0.5),
      vy = -120 - noise(i * 3 + 1) * 226
    // Resolve the floor hit analytically, then continue with the remaining flight time.
    let remaining = age
    for (let n = 0; n < 10; n++) {
      const hit = (-vy + Math.sqrt(vy * vy + 600 * (261 - y))) / 300
      const t = Math.min(hit, remaining)
      x += vx * t
      y += vy * t + 150 * t * t
      vy += 300 * t
      remaining -= t
      if (remaining <= 0) break
      y = 261
      vy *= -bounce
      vx *= 0.78
      if (-vy < 1) {
        vy = 0
        break
      }
    }
    const size = 0.38 + noise(i * 3 + 2) * 1.5
    c.globalAlpha = 1 - age / life
    c.strokeStyle = age < 0.3 ? '#ffee9d' : '#ff793d'
    c.lineWidth = size
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(x - vx * 0.023, y - vy * 0.023)
    c.stroke()
    circle(c, x, y, size * 3, '#e341151d')
    circle(c, x, y, size * 0.8, '#ffbd67')
  }
  c.globalAlpha = 1
  c.globalCompositeOperation = 'source-over'
}
