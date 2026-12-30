export const rate = 48000
export const frame = (ms: number) => ms * (rate / 1000)
export const boundary = (request: number, bar: number) => {
  const interval = bar ? 2000 : 500
  return Math.ceil(request / interval) * interval
}
export const target = (depth: number) => 10 ** (-depth / 20)
export function gainAt(time: number, start: number, depth: number) {
  const elapsed = time - start
  const amount = Math.max(0, Math.min(1, elapsed / 20, (240 - elapsed) / 120))
  return 1 - amount * (1 - target(depth))
}
export const db = (value: number) => 20 * Math.log10(value)
