import { useEffect, useRef } from 'react'
import { RotateCcw } from 'lucide-react'
import { useSettings } from '../settings'
import { special } from './modes'

type G = CanvasRenderingContext2D
function oval(g: G, x: number, y: number, w: number, h: number, fill: string) {
  g.fillStyle = fill
  g.beginPath()
  g.ellipse(x, y, w, h, 0, 0, Math.PI * 2)
  g.fill()
}
function shape(g: G, d: string, color: string) {
  g.fillStyle = color
  g.fill(new Path2D(d))
}
function glow(g: G, x: number, y: number, size: number, amount: number) {
  const a = g.createRadialGradient(x, y, 0, x, y, size)
  a.addColorStop(0, 'rgba(255,199,82,' + amount + ')')
  a.addColorStop(1, 'rgba(255,110,30,0)')
  g.fillStyle = a
  g.fillRect(x - size, y - size, size * 2, size * 2)
}
export function courtyard(g: G, arch: number, sides: number) {
  g.fillStyle = '#19273b'
  g.fillRect(0, 0, 720, 360)
  shape(g, 'M0 0L245 83H475L720 0V360H0Z', '#395470')
  for (let i = 0; i < 32; i++) {
    const x = (i * 127) % 720
    g.fillStyle = '#253b56'
    g.fillRect(x, (x > 220 && x < 500 ? 64 : 20) + (i % 5) * 11, 18, 176)
  }
  shape(g, 'M0 218H720V360H0Z', '#1e334b')
  shape(g, 'M343 218H377L518 360H194Z', '#688798')
  for (let j = 0; j < 7; j++) {
    const y = 220 + j * j * 3.3
    g.fillStyle = '#233853'
    g.fillRect(0, y, 720, 1 + j * 0.35)
  }
  for (const x of [115, 360, 605]) {
    const e = (x === 360 ? arch : sides) / 100
    g.save()
    g.translate(x, 0)
    shape(g, 'M-83 225V100L0 29L83 100V225Z', '#152339')
    shape(g, 'M-89 111V93L0 18L89 93V111L0 38Z', '#7191a5')
    shape(g, 'M-59 221V117Q0 21 59 117V221Z', '#405772')
    shape(g, 'M-44 221V121Q0 41 44 121V221Z', '#12192a')
    g.save()
    g.globalAlpha = e
    shape(g, 'M-44 221V121Q0 41 44 121V221Z', '#ffd379')
    shape(g, 'M-44 221H44L99 306H-99Z', '#ffaa452b')
    glow(g, 0, 178, 132, 0.72)
    g.restore()
    for (const s of [-1, 1]) {
      const u = s * 68
      g.fillStyle = '#334a62'
      g.fillRect(u - 9, 108, 18, 121)
      g.fillStyle = '#7994a2'
      g.fillRect(u - 13, 107, 26, 8)
      glow(g, u, 152, 42, e)
      g.fillStyle = 'hsl(35 96% ' + (20 + 70 * e) + '%)'
      g.fillRect(u - 6, 141, 12, 22)
    }
    g.restore()
  }
  for (let i = 0; i < 26; i++) {
    const x = i % 2 ? 705 - i * 6 : 12 + i * 6
    shape(g, 'M' + x + ' 354l-22 -63l22 21l4 -55l14 54l28 -18l-31 61Z', i % 3 ? '#132836' : '#195069')
  }
}
function face(g: G, angle: number, amount: number) {
  const light = Math.sin((angle * Math.PI) / 180)
  g.fillStyle = '#26354e'
  g.fillRect(0, 0, 720, 360)
  for (let i = 0; i < 2; i++) {
    g.save()
    g.translate(180 + 360 * i, 190)
    oval(g, 0, 120, 100, 76, '#122637')
    oval(g, 0, 111, 85, 62, '#297b86')
    for (const d of [-1, 1]) {
      g.save()
      g.scale(d, 1)
      shape(g, 'M21 -73Q64 -144 109 -151Q135 -105 93 -27Z', '#0a1525')
      shape(g, 'M32 -65Q67 -134 103 -139Q116 -94 89 -41Z', '#e86b45')
      shape(g, 'M58 -76L99 -121L87 -56Z', '#602f46')
      g.restore()
    }
    const head = new Path2D(
      'M0 -112Q83 -114 111 -18L130 12L103 10L119 34L88 36Q21 101 0 101Q-21 101 -88 36L-119 34L-103 10L-130 12L-111 -18Q-83 -114 0 -112Z',
    )
    g.strokeStyle = '#101624'
    g.lineWidth = 11
    g.stroke(head)
    g.fillStyle = '#f58a45'
    g.fill(head)
    g.save()
    g.clip(head)
    shape(g, 'M-120 4Q-65 -43 0 39Q65 -43 120 4V108H-120Z', '#ffe0a6')
    g.scale(light > 0 ? 1 : -1, 1)
    const edge = -159 + Math.abs(light) * 201
    shape(g, 'M-159 -130H' + edge + 'Q' + (edge - 54) + ' -5 ' + (edge + 24) + ' 114H-159Z', '#5727479c')
    g.scale(light > 0 ? 1 : -1, 1)
    shape(g, 'M-41 -97L-15 -47L-5 -81L8 -51L32 -103Z', '#813a3f')
    g.restore()
    for (const x of [-53, 53]) {
      oval(g, x, -1, 22, 32, '#321a30')
      oval(g, x, 4, 16, 24, '#45beb6')
      oval(g, x, -1, 12, 22, '#0d162a')
      if (i && amount) {
        oval(g, x - 7, -11, amount * 0.1, amount * 0.1, '#fffbee')
        oval(g, x + 5, 9, amount * 0.042, amount * 0.042, 'white')
      }
    }
    oval(g, 0, 44, 19, 12, '#282337')
    g.restore()
  }
}
function sphere(g: G, id: number, a: number, b: number) {
  const light = (b * Math.PI) / 180,
    lx = Math.sin(light) * 0.93,
    lz = Math.cos(light) * 0.93,
    ly = -Math.sqrt(1 - 0.93 ** 2)
  const color = (v: number) =>
    v < 0.5 - a / 200 ? [44, 55, 108] : v < 0.5 + a / 200 ? [231, 85, 62] : [255, 218, 122]
  const r = 130
  for (let k = 0; k < 2; k++) {
    const pixels = g.createImageData(2 * r, 2 * r)
    for (let i = 0; i < 4 * r * r; i++) {
      const u = i % (2 * r),
        w = Math.floor(i / (2 * r)),
        x = (u - r) / r,
        y = (w - r) / r,
        z2 = 1 - x * x - y * y
      if (z2 < 0) continue
      const dot = x * lx + y * ly + Math.sqrt(z2) * lz,
        v = (dot + 1) / 2
      let rgb = [44 + 184 * v, 54 + 172 * v, 72 + 140 * v]
      if (k && id === 10) rgb = color(v)
      if (k && id === 7) {
        const strength = ((1 - v) * a) / 100
        const mark =
          (u + w) % 10 < strength * 6 || (strength > 0.32 && (u - w + 400) % 10 < (strength - 0.32) * 8)
        rgb = mark || z2 < 0.036 ? [29, 32, 55] : [255, 236, 190]
      }
      pixels.data.set([...rgb, 255], i * 4)
    }
    const x = 180 + 360 * k
    oval(g, x, 290, 116, 14, '#080e20')
    const plane = document.createElement('canvas')
    plane.width = plane.height = 2 * r
    plane.getContext('2d')!.putImageData(pixels, 0, 0)
    g.drawImage(plane, x - r, 21)
    if (id === 10)
      for (let j = 0; j < 308; j++) {
        const t = j / 307
        g.fillStyle = 'rgb(' + (k ? color(t) : [44 + 184 * t, 54 + 172 * t, 72 + 140 * t]).join(',') + ')'
        g.fillRect(x - 154 + j, 312, 1, 24)
      }
  }
}

export function StyleStudy({ id }: { id: number }) {
  const { axes, note } = special[id]!
  const { values, update, share, reset } = useSettings(
    'paint',
    axes.map(([, min, max, start]) => [min, max, start]),
  )
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const g = ref.current!.getContext('2d')!
    g.fillStyle = '#111c30'
    g.fillRect(0, 0, 720, 360)
    const [a, b] = values
    if (id === 5) courtyard(g, a, b)
    else if (id === 9) face(g, a, b)
    else sphere(g, id, a, b)
  }, [values, id])
  const labels =
    id === 5
      ? ['Side', 'Arch', 'Side']
      : id === 9
        ? ['No eye glints', 'Graphic glints']
        : id === 7
          ? ['Smooth light', 'Pen & ink']
          : ['Lighting value', 'Color lookup']
  return (
    <div className="badgeLab" data-setting={share}>
      <div className="styleView">
        <div>
          {labels.map((l, i) => (
            <span key={i}>{l}</span>
          ))}
        </div>
        <canvas ref={ref} width={720} height={360} aria-label={labels.join(' versus ')} role="img" />
      </div>
      <fieldset aria-label="Art direction">
        {axes.map(([label, min, max, , unit], i) => (
          <label key={label}>
            {label}
            <output>
              {values[i]}
              {unit}
            </output>
            <input
              type="range"
              aria-label={label}
              min={min}
              max={max}
              value={values[i]}
              onChange={(e) => update(i, e.currentTarget.valueAsNumber)}
            />
          </label>
        ))}
        <button onClick={reset}>
          <RotateCcw />
          Reset
        </button>
      </fieldset>
      <p>{note}</p>
    </div>
  )
}
