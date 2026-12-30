// Lengths in km in a homogeneous slab. Preserve the old direct-beam measurements.
export const molecular = [0.0058, 0.0135, 0.0331] as const
export const haze = (amount: number) => amount * 0.000087
export function directRGB(km: number, amount: number) {
  return molecular.map((k) => Math.exp(-km * (k + haze(amount))))
}
