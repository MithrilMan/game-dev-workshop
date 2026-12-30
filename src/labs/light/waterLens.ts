const { cos, sin, PI } = Math
const k = 2 * PI
const eta = 1 / 1.33

// Heights in metres. The middle section (z = 0) has no cross slope.
export function surface(x: number, z: number) {
  const b = k * z
  const offset = 0.9 * (1 - cos(b)) + 0.5 * (sin(b) - 0.5 * sin(2 * b))
  const wave = k * x + offset
  const u = PI * x + 0.6
  const v = k * x - 0.7
  return {
    height: cos(wave) + 0.32 * cos(u) * (cos(b) - 1) + 0.25 * sin(v) * (cos(PI * z) - 1),
    dx: -k * sin(wave) - 0.32 * PI * sin(u) * (cos(b) - 1) + 0.25 * k * cos(v) * (cos(PI * z) - 1),
    dz:
      -k * sin(wave) * (0.9 * sin(b) + 0.5 * (cos(b) - cos(2 * b))) -
      0.32 * k * cos(u) * sin(b) -
      0.25 * PI * sin(v) * sin(PI * z),
  }
}

// Horizontal travel per metre down, multiplied by each component of the slope.
// Snell refraction of (0,-1,0) at the unit normal proportional to (-dx,1,-dz).
export function deflection(dx: number, dz: number) {
  const up = 1 / Math.sqrt(1 + dx * dx + dz * dz)
  const intoWater = (Math.sqrt(1 - eta * eta * (1 - up * up)) - eta * up) * up
  return intoWater / (eta + intoWater)
}

export function sectionRay(x: number, strength: number, depth: number) {
  const height = strength * 0.001 * cos(k * x)
  const slope = -strength * 0.001 * k * sin(k * x)
  return { x, height, end: x + slope * deflection(slope, 0) * (height + depth * 0.01) }
}

export function bundle(strength: number, depth: number) {
  const rays = Array.from({ length: 9 }, (_, i) => sectionRay((i - 4) * 0.04, strength, depth))
  return { rays, count: rays.filter((ray) => Math.abs(ray.end) <= 0.02).length }
}
