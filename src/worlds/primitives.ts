import { Group, DirectionalLight, MeshStandardMaterial, Mesh, BoxGeometry } from 'three'
export type Study = { id: number; root: Group; sun: DirectionalLight; a: number; b: number }
export function paint(color: number) {
  return new MeshStandardMaterial({ color, roughness: 0.48 })
}
export function block(
  root: Group,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  color: number,
) {
  const mesh = new Mesh(new BoxGeometry(w, h, d), paint(color))
  mesh.position.set(x, y, z)
  root.add(mesh)
  return mesh
}
export function random(i: number) {
  const n = Math.sin(187.21 * i + 9.47) * 11411.31
  return n - Math.floor(n)
}
