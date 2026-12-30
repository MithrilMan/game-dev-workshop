// Signed offset of the room in fractions of the original frame height.
// The stroke starts and ends at neutral. Snap exact crossings to zero.
export function roomOffset(seconds: number) {
  if (seconds <= 0 || seconds >= 1) return 0
  const wave = Math.sin(5 * Math.PI * seconds)
  return Math.abs(wave) < 1e-10 ? 0 : 0.1 * (1 - seconds) ** 2 * wave
}
