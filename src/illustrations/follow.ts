// Distances in meters. The runner travels at 3 m/s until the two-second mark.
// Solve c' = (x-c)/tau first for x=3t, then for a stationary target.
export function followGap(smoothing: number, seconds: number) {
  const tau = (0.004 * smoothing) / Math.LN2
  if (tau === 0) return 0
  const travel = Math.min(seconds, 2)
  return 3 * tau * -Math.expm1(-travel / tau) * Math.exp(-(seconds - travel) / tau)
}
