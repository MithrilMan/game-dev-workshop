import { MeshBasicMaterial } from 'three'
import { plane, texture, v, tau, range, rand, type Holder } from './kit'

const side = 512
const seeds = 16
const wrap = (t: number) => t - Math.floor(t)
type Point = { x: number; y: number }

// Integer frequencies give opposite sides identical values and velocities.
// This lets a tracer leave one edge and reappear at the other without a wall.
function currents(frequency: number) {
  const waves = range(12).map((i) => {
    const angle = i * 2.4 + 0.68
    const radius = frequency * (0.58 + 0.88 * rand(i + 0.713))
    const x = Math.round(Math.cos(angle) * radius),
      y = Math.round(Math.sin(angle) * radius)
    return { x: x || (!y ? 1 : 0), y, phase: rand(i + 0.185) }
  })
  const background = document.createElement('canvas')
  background.width = background.height = side
  const context = background.getContext('2d')!
  const image = context.createImageData(side, side)
  for (let j = 0; j < side; j++) {
    for (let i = 0; i < side; i++) {
      let level = 0
      for (const w of waves) level += Math.sin(tau * ((w.x * i + w.y * j) / side + w.phase))
      const t = Math.max(0, Math.min(1, 0.5 + level * 0.091))
      const line = Math.abs(level - Math.round(level)) < frequency * 0.034 ? 16 : 0
      const k = (i + j * side) * 4
      image.data[k] = 8 + 24 * t + line
      image.data[k + 1] = 12 + 41 * t + line
      image.data[k + 2] = 30 + 59 * t + line
      image.data[k + 3] = 255
    }
  }
  context.putImageData(image, 0, 0)
  context.strokeStyle = '#c1cbf448'
  context.lineWidth = 1.6
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) context.strokeRect(64 * i, 64 * j, 64, 64)
  const dt = 0.003 / frequency
  function move(p: Point, q: Point, amount: number, curl: boolean) {
    let dx = 0,
      dy = 0
    for (const w of waves) {
      const slope = Math.cos(tau * (w.x * q.x + w.y * q.y + w.phase))
      dx += slope * w.x
      dy += slope * w.y
    }
    // Canvas y increases downwards. Rotate uphill clockwise in screen space.
    return { x: p.x - amount * (curl ? dy : dx), y: p.y + amount * (curl ? dx : -dy) }
  }
  const tracks = [false, true].map((curl) =>
    range(seeds * seeds).map((i) => {
      const path = [{ x: ((i % seeds) + 0.5) / seeds, y: (Math.floor(i / seeds) + 0.5) / seeds }]
      for (let step = 0; step < 52; step++) {
        let p = path[step]
        for (let j = 0; j < 3; j++) {
          const middle = move(p, p, dt / 6, curl)
          p = move(p, middle, dt / 3, curl)
        }
        path.push({ x: wrap(p.x), y: wrap(p.y) })
      }
      return path
    }),
  )
  return { background, tracks }
}

function draw(ctx: CanvasRenderingContext2D, paths: Point[][], steps: number, tint: string) {
  const occupied = new Set<number>()
  for (const path of paths) {
    const head = path[steps]
    occupied.add(Math.floor(head.x * 8) + 8 * Math.floor(head.y * 8))
  }
  ctx.strokeStyle = tint
  ctx.lineWidth = 2.3
  ctx.lineCap = 'round'
  const first = Math.max(0, steps - 18)
  for (let t = first; t < steps; t++) {
    ctx.globalAlpha = 0.05 + (0.85 * (t - first + 1)) / (steps - first)
    ctx.beginPath()
    for (const path of paths) {
      const a = path[t],
        b = path[t + 1]
      if (Math.abs(a.x - b.x) > 0.5 || Math.abs(a.y - b.y) > 0.5) continue
      ctx.moveTo(a.x * side, a.y * side)
      ctx.lineTo(b.x * side, b.y * side)
    }
    ctx.stroke()
  }
  ctx.globalAlpha = 1
  ctx.fillStyle = '#fffbec'
  ctx.beginPath()
  for (const path of paths) {
    const p = path[steps]
    ctx.moveTo(p.x * side + 3.45, p.y * side)
    ctx.arc(p.x * side, p.y * side, 3.45, 0, tau)
  }
  ctx.fill()
  // Track the same starting point in both views, even in a dense cluster.
  const selected = paths[3 * seeds + 9][steps]
  ctx.beginPath()
  ctx.arc(selected.x * side, selected.y * side, 13, 0, tau)
  ctx.strokeStyle = '#151228'
  ctx.lineWidth = 9
  ctx.stroke()
  ctx.strokeStyle = '#ffe05d'
  ctx.lineWidth = 5
  ctx.stroke()
  return occupied.size
}

export function eddies(root: Holder) {
  const maps = [-1.6, 1.6].map((x) => {
    const map = texture(() => {}, side, side)
    plane(root, v(x, 0), 3.08, 3.08, new MeshBasicMaterial({ map }))
    return map
  })
  let previous = 0
  let field: ReturnType<typeof currents>
  return (frequency: number, steps: number) => {
    if (previous !== frequency) {
      field = currents(frequency)
      previous = frequency
    }
    const totals = maps.map((map, i) => {
      const ctx = map.image.getContext('2d')!
      ctx.drawImage(field.background, 0, 0)
      map.needsUpdate = true
      return draw(ctx, field.tracks[i], steps, i ? '#34ffdc' : '#ffae43')
    })
    return 'Cells with a dot · Downhill ' + totals[0] + '/64 · Curl ' + totals[1] + '/64'
  }
}
