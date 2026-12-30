// Authored SVG only. No user text or incoming API data enters these drawings.
export const V = '#ac8dff',
  C = '#56ded8',
  G = '#8fdf86',
  O = '#ffbe66',
  P = '#ff819f',
  W = '#f2f4ff',
  B = '#111322',
  D = '#323451',
  S = '#707aa3',
  R = '#e06652',
  N = 'none'
export const { sin, cos } = Math,
  pi = Math.PI
export type Plate = {
  labels: [string, string]
  caption: string
  draw: (right: boolean, p: number) => string
  control?: string
  initial?: number
  studyBackdrop?: boolean
  readout?: (p: number) => string
}
export type Plates = Record<number, Plate>
export const pic = (
  a: string,
  b: string,
  caption: string,
  draw: Plate['draw'],
  control?: string,
  readout?: Plate['readout'],
  initial?: number,
): Plate => ({
  labels: [a, b],
  caption,
  draw,
  control,
  readout,
  initial,
})
export const loop = (n: number, fn: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => fn(i)).join('')
export const grid = (w: number, h: number, fn: (x: number, y: number, i: number) => string) =>
  loop(w * h, (i) => fn(i % w, Math.floor(i / w), i))
export function noise(i: number) {
  const v = sin(i * 18.132 + 77.19) * 11386.39
  return v - Math.floor(v)
}
export const hue = (degrees: number, l = 67) => 'hsl(' + degrees + ' 81% ' + l + '%)'
export const color = (v: number) => 'hsl(229 19% ' + Math.min(100, Math.max(0, v * 100)) + '%)'
export const alpha = (a: number, s: string) =>
  '<g opacity="' + Math.max(0, Math.min(1, a)) + '">' + s + '</g>'
export const group = (x: number, y: number, s: string, scale = 1, angle = 0) =>
  '<g transform="translate(' + x + ' ' + y + ') rotate(' + angle + ') scale(' + scale + ')">' + s + '</g>'
export const path = (d: string, c = V, w = 2, f = N) =>
  '<path d="' +
  d +
  '" stroke="' +
  c +
  '" stroke-width="' +
  w +
  '" fill="' +
  f +
  '" stroke-linecap="round" stroke-linejoin="round"/>'
export const solid = (d: string, c = V) => path(d, N, 0, c)
export const line = (x: number, y: number, a: number, b: number, c = V, w = 2) =>
  path('M' + x + ' ' + y + 'L' + a + ' ' + b, c, w)
export const rect = (x: number, y: number, w: number, h: number, c = V, r = 2) =>
  '<rect x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  Math.max(w, 0) +
  '" height="' +
  Math.max(h, 0) +
  '" rx="' +
  r +
  '" fill="' +
  c +
  '"/>'
export const oval = (x: number, y: number, a: number, b: number, c = V, w = 0) =>
  '<ellipse cx="' +
  x +
  '" cy="' +
  y +
  '" rx="' +
  Math.abs(a) +
  '" ry="' +
  Math.abs(b) +
  '" fill="' +
  (w ? N : c) +
  '" stroke="' +
  (w ? c : N) +
  '" stroke-width="' +
  w +
  '"/>'
export const dot = (x: number, y: number, r: number, c = V, w = 0) => oval(x, y, r, r, c, w)
export const text = (x: number, y: number, label: string | number, c = W, size = 11) =>
  '<text x="' +
  x +
  '" y="' +
  y +
  '" text-anchor="middle" fill="' +
  c +
  '" font-family="Inter, sans-serif" font-weight="600" font-size="' +
  size +
  '">' +
  label +
  '</text>'
export function arrow(x: number, y: number, a: number, b: number, c = C, w = 2) {
  return (
    line(x, y, a, b, c, w) +
    group(
      a,
      b,
      solid('M1 0L-6 -3.4V3.4Z', c),
      Math.min(1, Math.hypot(a - x, b - y) / 10),
      (Math.atan2(b - y, a - x) * 180) / pi,
    )
  )
}
export const plot = (n: number, fn: (i: number) => number[], c = C, w = 2, f = N) =>
  path('M' + Array.from({ length: n }, (_, i) => fn(i).join(' ')).join('L'), c, w, f)
export const poly = (x: number, y: number, r: number, n: number, c = V, angle = 0) =>
  group(
    x,
    y,
    plot(n + 1, (i) => [r * sin((i * 2 * pi) / n), -r * cos((i * 2 * pi) / n)], N, 0, c),
    1,
    angle,
  )
export const star = (x: number, y: number, size = 1, c = O) =>
  group(x, y, solid('M0 -12L2 -2 10 0 2 2 0 12 -2 2 -10 0 -2 -2Z', c), size)
export const soft = (n: number, s: string) =>
  n > 0 ? '<g style="filter:blur(' + n + 'px)">' + s + '</g>' : s
export const glow = (x: number, y: number, r: number, c = O) =>
  alpha(0.65, soft(r * 0.38, dot(x, y, r * 0.56, c))) + dot(x, y, r * 0.14, W)
export const floor = path('M12 116H228', S, 1.3)
export function box(x: number, y: number, k = 1, c = V) {
  return group(
    x,
    y,
    solid('M-21 -10L0 -21 21 -10 21 12 0 23 -21 12Z', c) +
      solid('M-21 -10L0 1 21 -10V12L0 23 -21 12Z', '#07091b33') +
      solid('M0 1L21 -10V12L0 23Z', '#090b2844') +
      path('M-20 -10L0 1 20 -10M0 1V22', '#ffffff66', 1),
    k,
  )
}
export const gem = (x: number, y: number, k = 1, c = C) =>
  group(
    x,
    y,
    solid('M0 -20L12 -3 0 21 -12 -3Z', c) +
      solid('M0 -20V21L-12 -3Z', '#ffffff59') +
      solid('M0 21L-12 -3H12Z', '#20234160'),
    k,
  )
export const tree = (x: number, y: number, k = 1, c = G) =>
  group(
    x,
    y,
    rect(-2, -21, 4, 21, O) +
      solid('M-14 -7L-8 -18H-11L-5 -29H-8L0 -45 8 -29H5L11 -18H8L14 -7Z', c) +
      solid('M0 -45V-7H14L8 -18H11L5 -29H8Z', '#071c314c'),
    k,
  )
export function actor(x: number, y: number, k = 1, c = V) {
  return group(
    x,
    y,
    dot(0, -51, 9, c) +
      rect(-10, -41, 20, 23, c, 6) +
      path('M-9 -36L-16 -23M9 -36L16 -23M-5 -19L-9 -3M5 -19L9 -3', c, 7) +
      rect(-5, -54, 13, 5, B) +
      rect(-8, -27, 16, 3, '#151c444c'),
    k,
  )
}
export function sphere(x: number, y: number, r: number, c = V, shine = 0.4) {
  return (
    dot(x, y, r, c) +
    dot(x, y, r, 'url(#shade)') +
    alpha(0.7, soft(shine * 7, oval(x - r * 0.32, y - r * 0.42, r * shine * 0.71, r * shine * 0.45, W)))
  )
}
export const wall = (x: number, y: number, w: number, h: number, c = S) =>
  grid(3, 5, (i, j) => rect(x + (i * w) / 3, y + (j * h) / 5, w / 3 - 1, h / 5 - 1, c))
export const hill = (y: number, c: string, k = 0) =>
  solid(
    'M0 140V' +
      y +
      loop(26, (i) => 'L' + i * 10 + ' ' + (y + 12 * sin(i * 0.36 + k) + 7 * cos(i * 0.84 + k))) +
      'V140Z',
    c,
  )
export const clouds = (x: number, y: number, k = 1, c = W) =>
  group(x, y, oval(0, 0, 39, 11, c) + dot(-9, -7, 14, c) + dot(8, -9, 18, c) + dot(24, -6, 10, c), k)
export const lamp = (x: number, y: number, r = 9, c = O) =>
  glow(x, y, r * 3, c) + dot(x, y, r, c) + dot(x, y, r * 0.62, W)
export const tiles = (w: number, h: number, fn: (x: number, y: number, i: number) => string, gap = 1) =>
  grid(w, h, (x, y, i) =>
    rect(
      16 + (208 * x) / w,
      14 + (112 * y) / h,
      208 / w - gap,
      112 / h - gap,
      fn(x, y, i),
      Math.min(2, 30 / w),
    ),
  )
