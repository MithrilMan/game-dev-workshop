// Coordinates are in units of tile height. Opposite edges of the 2:1 tile meet.
type Point = { x: number; y: number }
export function samples(count: number, candidates: number): Point[] {
  const points: Point[] = []
  // The same trial at the same index regardless of how many candidates the reader enables.
  function unit(seed: number) {
    let h = Math.imul(seed ^ (seed >>> 16), 0x7feb352d)
    h = Math.imul(h ^ (h >>> 15), 0x846ca68b)
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296
  }
  for (let i = 0; i < count; i++) {
    let best = -1,
      point = { x: 0, y: 0 }
    for (let j = 0; j < candidates; j++) {
      const n = 2 * (64 * i + j) + 391
      const x = 2 * unit(n),
        y = unit(n + 1)
      let gap = Infinity
      for (const q of points) {
        const dx = Math.abs(q.x - x),
          dy = Math.abs(q.y - y)
        gap = Math.min(gap, Math.min(dx, 2 - dx) ** 2 + Math.min(dy, 1 - dy) ** 2)
        if (gap <= best) break
      }
      if (gap > best) {
        best = gap
        point = { x, y }
      }
    }
    points.push(point)
  }
  return points
}

// Average the squared magnitude at every nonzero harmonic in twelve radial bands.
// Divide by the point count so independent uniform placements have expected power one.
export function spectrum(points: Point[]) {
  const bins = Array.from({ length: 12 }, () => ({ sum: 0, count: 0 }))
  for (let u = -24; u <= 24; u++)
    for (let v = -12; v <= 12; v++) {
      const band = Math.round(Math.hypot(u / 2, v)) - 1
      if (!bins[band]) continue
      let re = 0,
        im = 0
      for (const p of points) {
        const theta = 2 * Math.PI * ((u * p.x) / 2 + v * p.y)
        re += Math.cos(theta)
        im += Math.sin(theta)
      }
      bins[band].sum += (re * re + im * im) / points.length
      bins[band].count++
    }
  return bins.map((b) => b.sum / b.count)
}
