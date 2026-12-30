import { courtyard } from '../../practice/StyleStudy'

export const interval = 75
export const crossing = 750
export const end = 1500
const tailLife = 375

type G = CanvasRenderingContext2D
type Point = [number, number]

function pose(t: number, sweep: boolean) {
  const progress = sweep
    ? Math.min(1, Math.max(0, (t - crossing + interval) / interval))
    : Number(t >= crossing)
  const x = 171 + 322 * progress
  const y = 236
  const angle = t < crossing ? Math.min(0, (t - crossing + interval) * 0.0026) : (t - crossing) * 0.0028
  const along = (length: number): Point => [x + Math.sin(angle) * length, y - Math.cos(angle) * length]
  return { x, y, angle, tip: along(133), base: along(37) }
}

export function samples(sweep: boolean, split: boolean) {
  return Array.from({ length: 16 }, (_, i) => {
    const ms = (i + 1) * interval
    const broken = split && !sweep
    return {
      ...pose(ms, sweep),
      number: i + 1,
      ms,
      stroke: ms >= crossing && broken ? 2 : 1,
      triangles: i === 0 || (ms === crossing && broken) ? 0 : 2,
    }
  })
}
type Sample = ReturnType<typeof samples>[number]

function paint(g: G, color: string, path: string) {
  g.fillStyle = color
  g.fill(new Path2D(path))
}

function guard(g: G, { x, y }: ReturnType<typeof pose>) {
  g.save()
  g.translate(x - 44, y)
  g.fillStyle = '#06132aac'
  g.beginPath()
  g.ellipse(0, 68, 71, 13, 0, 0, Math.PI * 2)
  g.fill()
  paint(g, '#0e162a', 'M-25 -14L-43 62L-56 70H-18L-6 39L18 67H54L36 54L19 0Z')
  paint(g, '#7898b2', 'M-27 31L-8 39L-21 55L-34 51ZM5 41L20 30L34 50L21 55Z')
  paint(g, '#f77c51', 'M-24 -13Q-68 -15 -73 40L-27 25L0 -9Z')
  paint(g, '#923855', 'M-17 -9L-43 20L-73 40L-42 33L-49 43L-13 30Z')
  paint(g, '#1c2747', 'M-25 -22L20 -26L30 26L-38 26Z')
  paint(g, '#e3eef6', 'M-21 -23L8 -29L26 -13L9 16L-17 6Z')
  paint(g, '#829fb8', 'M-17 -4L10 2L22 -8L9 16L-17 6Z')
  paint(g, '#ef6956', 'M-23 -35Q-61 -54 -40 -86L-26 -80Q-40 -58 -4 -57Z')
  paint(g, '#bcdcef', 'M-24 -29L-20 -56L0 -69L23 -57L28 -33L8 -14Z')
  paint(g, '#375676', 'M-24 -29L-20 -56L-7 -61L0 -38L8 -14Z')
  paint(g, '#101932', 'M-10 -43H29L20 -33L-1 -29Z')
  paint(g, '#ffb971', 'M2 -40H23L13 -37Z')
  paint(g, '#efb45a', 'M-33 10L32 14V21L-34 17Z')
  paint(g, '#799ab5', 'M-17 -20L-1 -13L10 -3L42 -12L46 5L4 13L-23 -2Z')
  paint(g, '#e8f4ff', 'M-25 -27L-8 -26L-3 -8L-35 -5Z')
  paint(g, '#d9b36b', 'M25 -9L31 7L42 4L37 -11Z')
  g.restore()
}

function blade(g: G, { x, y, angle }: ReturnType<typeof pose>) {
  g.save()
  g.translate(x, y)
  g.rotate(angle)
  paint(g, '#090e22', 'M-5 20V-20H5V20Z')
  paint(g, '#f8bc65', 'M-23 -30L0 -20L23 -30L15 -13H-13ZM-7 15H7V24H-7Z')
  paint(g, '#adfaff', 'M-8 -24L-7 -111L0 -133L7 -111L8 -24Z')
  paint(g, 'white', 'M-8 -24L-7 -111L0 -133V-24Z')
  g.restore()
}

function line(g: G, a: Point, b: Point, color: string, width: number) {
  g.beginPath()
  g.moveTo(...a)
  g.lineTo(...b)
  g.strokeStyle = color
  g.lineWidth = width
  g.stroke()
}

function join(g: G, from: Sample, to: Sample, age: number, guides: boolean) {
  g.save()
  g.globalAlpha = 1 - age / tailLife
  if (to.triangles) {
    const gold = guides && to.ms === crossing
    g.fillStyle = gold ? '#ff8b38b8' : '#0ce4f7a8'
    g.beginPath()
    g.moveTo(...from.tip)
    g.lineTo(...to.tip)
    g.lineTo(...to.base)
    g.lineTo(...from.base)
    g.fill()
    g.shadowColor = gold ? '#ff9631' : '#0eebff'
    g.shadowBlur = 14
    line(g, from.tip, to.tip, 'white', 5)
    line(g, from.base, to.base, gold ? '#ffc571' : '#7efcff', 3)
    if (guides) line(g, from.tip, to.base, '#0a264e', 3)
  }
  g.restore()
}

function mark(g: G, bar: Sample) {
  line(g, bar.base, bar.tip, '#132038', 8)
  line(g, bar.base, bar.tip, '#fbd185', 4)
  // Keep the disputed pair readable even when the canvas is only a phone wide.
  if (bar.ms !== crossing - interval && bar.ms !== crossing) return
  const [x, y] = bar.tip
  line(g, bar.tip, [x, y - 24], '#fbd185', 4)
  g.fillStyle = '#0c152b'
  g.beginPath()
  g.arc(x, y - 38, 29, 0, 2 * Math.PI)
  g.fill()
  g.strokeStyle = '#fbd185'
  g.lineWidth = 3
  g.stroke()
  g.fillStyle = 'white'
  g.textAlign = 'center'
  g.font = 'bold 32px Inter,sans-serif'
  g.fillText(String(bar.number), x, y - 27)
}

export function drawSwing(g: G, bars: Sample[], ms: number, sweep: boolean, guides: boolean) {
  g.setTransform(2, 0, 0, 2, 0, 0)
  courtyard(g, 80, 8)
  const current = pose(ms, sweep)
  for (const [i, bar] of bars.entries()) {
    if (i > 0 && bar.ms <= ms && ms - bar.ms < tailLife) join(g, bars[i - 1], bar, ms - bar.ms, guides)
  }
  guard(g, current)
  blade(g, current)
  if (guides)
    for (const bar of bars) {
      if (bar.ms <= ms && ms - bar.ms < tailLife) mark(g, bar)
    }
}
