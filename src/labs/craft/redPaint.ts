import type { Group } from 'three'
import { glsl, orb, tube, turn } from './kit'

// Each ball is only translated. Local normals therefore point in world directions.
// The camera is orthographic. All points share the same direction to the viewer.
const enamel = `
vec3 paint(vec2 uv) {
  vec3 N = normalize(n);
  vec3 V = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
  vec3 L = normalize(vec3(sin(a), .48, cos(a)));
  float front = max(dot(N,L), 0.);
  float alignment = max(dot(reflect(-L,N),V), 0.);
  vec3 pigment = vec3(.52, .022, .041);
  vec3 diffuse = pigment / 3.14159265;
  float gloss = .072 * (b + 2.) / 6.28318531 * pow(alignment,b);
  vec3 fill = (.06 + .08 * N.y * N.y) * pigment;
  vec3 light = fill + 3.3 * front * (diffuse + gloss);
  return light / (1. + light);
}`
const exponent = (percent: number) => 8 + 312 * (1 - percent / 100) ** 4
const halfAngle = (power: number) => (Math.acos(0.5 ** (1 / power)) / turn).toFixed(1)

export function redPaint(root: Group) {
  const finishes = [-1.57, 1.57].map((x) => {
    const shader = glsl(enamel, 0, exponent(6))
    orb(root, shader, x, 0.1, 0, 1.34, 128)
    tube(root, 0x18202d, x, -1.34, 0, 0.68, 0.78, 0.2, 96)
    tube(root, 0xc98e4c, x, -1.24, 0, 0.64, 0.68, 0.05, 96)
    tube(root, 0x251d25, x, -1.195, 0, 0.58, 0.64, 0.06, 96)
    return shader.uniforms
  })
  return (angle: number, roughness: number) => {
    for (const material of finishes) material.a.value = angle * turn
    const power = exponent(roughness)
    finishes[1].b.value = power
    return (
      'Half strength from mirror direction · Left ' +
      halfAngle(exponent(6)) +
      '° · Right ' +
      halfAngle(power) +
      '°'
    )
  }
}
