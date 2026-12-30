import * as T from 'three'
import { cuboid, glow, mesh, plane, ring, sphere, stick, texture, v } from '../motion/kit'

const eye = -3,
  near = -2.3,
  far = 2.85
const lamp = v(0.93, 0.135),
  cart = v(-1.39, 0.035),
  door = v(1.17, 0.17)
const rows = 8
const span = (x: number) => (x - eye) * 0.24
const boundary = (x: number, row: number) => span(x) * (row / 4 - 1)

// A section through a column of cells and the center of the light.
// Both samples occupy row four, at slightly different viewing angles.
export function lightCells(slices: number, reach: number) {
  const cells = []
  const radius = reach * 0.014
  const closest = v()
  const sampleColumn = (p: T.Vector3) => Math.floor((slices * (p.x - near)) / (far - near))
  let testCart = false,
    testDoor = false
  for (let col = 0; col < slices; col++) {
    const left = near + ((far - near) * col) / slices,
      right = near + ((far - near) * (col + 1)) / slices
    for (let j = 0; j < rows; j++) {
      const a = v(left, boundary(left, j)),
        b = v(right, boundary(right, j))
      const c = v(right, boundary(right, j + 1)),
        d = v(left, boundary(left, j + 1))
      const intersects = (triangle: T.Triangle) =>
        triangle.closestPointToPoint(lamp, closest).distanceToSquared(lamp) <= radius * radius
      const included =
        reach > 0 && (intersects(new T.Triangle(a, b, c)) || intersects(new T.Triangle(a, c, d)))
      if (j === 4) {
        if (sampleColumn(cart) === col) testCart = included
        if (sampleColumn(door) === col) testDoor = included
      }
      cells.push({ left, right, j, included })
    }
  }
  return { cells, radius, testCart, testDoor }
}

function label(root: T.Group, p: T.Vector3, word: string, top: number) {
  const map = texture(
    (c) => {
      c.fillStyle = '#101829'
      c.fillRect(0, 0, 320, 126)
      c.strokeStyle = '#e6edff'
      c.lineWidth = 5
      c.strokeRect(4, 4, 312, 118)
      c.fillStyle = 'white'
      c.font = 'bold 86px Arial'
      c.textAlign = 'center'
      c.fillText(word, 160, 91)
    },
    320,
    126,
  )
  const x = top < 0 ? 0 : p.x
  plane(root, v(x, top, 0.048), 1.01, 0.4, new T.MeshBasicMaterial({ map }))
  stick(root, v(p.x, p.y, 0.025), v(x, top - Math.sign(top) * 0.21, 0.025), 0.012, glow(0xf2f5ff))
  sphere(root, v(p.x, p.y, 0.035), 0.083, glow(0x0d1523))
  sphere(root, v(p.x, p.y, 0.078), 0.054, glow(0xf9fcff))
}

export function clusters(root: T.Group, slices: number, reach: number) {
  const { cells, radius, testCart, testDoor } = lightCells(slices, reach)
  const lit = new T.MeshStandardMaterial({ color: 0x16888d, roughness: 0.8 })
  const dark = new T.MeshStandardMaterial({ color: 0x273253, roughness: 0.8 })
  for (const { left, right, j, included } of cells) {
    // Cut away the front half to reveal the plane containing the lamp.
    const box = new T.BoxGeometry()
    const pos = box.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) < 0 ? left + 0.009 : right - 0.009
      const y = pos.getY(i) < 0 ? boundary(x, j) + 0.009 : boundary(x, j + 1) - 0.009
      pos.setXYZ(i, x, y, pos.getZ(i) < 0 ? -span(x) * 0.25 : 0)
    }
    box.computeVertexNormals()
    mesh(root, box, v(), included ? lit : dark)
  }
  const white = glow(0xb9c9f8)
  for (const i of [0, rows]) stick(root, v(eye, 0), v(far, boundary(far, i)), 0.01, white)
  cuboid(root, v(-3.04, 0, 0.03), 0.3, 0.26, 0.12, white)
  for (const x of [-3.12, -2.96]) sphere(root, v(x, 0.2), 0.081, white)
  mesh(root, new T.CylinderGeometry(0.13, 0.04, 0.16, 4), v(-2.8, 0, 0.03), white).rotation.z = -Math.PI / 2

  if (radius > 0) {
    ring(root, v(lamp.x, lamp.y, 0.025), radius, Math.min(0.018, radius * 0.14), glow(0xffc15b))
    sphere(root, v(lamp.x, lamp.y, 0.04), Math.min(radius * 0.45, 0.064), glow(0xffc15b))
  }
  label(root, cart, 'Cart', 0.96)
  label(root, door, 'Door', -1.34)
  const result = (included: boolean) => (included ? 'check' : 'skip')
  return (
    'Cart · ' +
    result(testCart) +
    ' / Door · ' +
    result(testDoor) +
    ' / ' +
    cells.filter((c) => c.included).length +
    ' of ' +
    cells.length +
    ' cells'
  )
}
