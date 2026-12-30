import * as T from 'three'

// One set of geometry supplies both the opaque faces and the line drawing.
// Keeping only the visible creases of each part avoids diagonals across flat panes.
export function createStreet() {
  const building = new T.Scene()
  const dark = new T.Color(0x091824)
  const lines = new T.LineSegments(new T.BufferGeometry(), new T.LineBasicMaterial({ vertexColors: true }))
  const faces = new T.Mesh(
    new T.BufferGeometry(),
    new T.MeshDepthMaterial({ colorWrite: false, side: T.DoubleSide, polygonOffset: true }),
  )
  const segments: number[] = []
  const colors: number[] = []
  const positions: number[] = []
  const aqua = new T.Color(0x5bcdee)
  const stone = new T.Color(0x5279bf)
  const gold = new T.Color(0xffba57)
  const warm = new T.Color(0xc97442)

  function add(shape: T.BufferGeometry, color: T.Color, x: number, y: number, z: number) {
    shape.translate(x, y, z)
    const edges = new T.EdgesGeometry(shape, 12)
    const attr = edges.getAttribute('position')
    for (let i = 0; i < attr.count; i++) {
      segments.push(attr.getX(i), attr.getY(i), attr.getZ(i))
      colors.push(color.r, color.g, color.b)
    }
    const coords = shape.getAttribute('position')
    for (let i = 0; i < (shape.index?.count ?? coords.count); i++) {
      const index = shape.index?.getX(i) ?? i
      positions.push(coords.getX(index), coords.getY(index), coords.getZ(index))
    }
    edges.dispose()
    shape.dispose()
  }
  function block(x: number, y: number, z: number, w: number, h: number, d: number, c = stone) {
    add(new T.BoxGeometry(w, h, d), c, x, y, z)
  }

  // The shop front. Frames sit proud of the wall and the sill runs below the arch.
  block(0, 2, -2.16, 11, 4, 0.32)
  for (const height of [0.21, 3.54, 3.9]) block(0, height, -1.96, 11, 0.12, 0.19)
  for (let i = -2; i <= 2; i++) {
    const x = i * 2.15
    const arch = new T.Shape()
    arch.moveTo(-0.72, 0.56)
    arch.lineTo(-0.72, 2.4)
    arch.absarc(0, 2.4, 0.72, Math.PI, 0, true)
    arch.lineTo(0.72, 0.56)
    arch.closePath()
    add(
      new T.ExtrudeGeometry(arch, { depth: 0.07, bevelEnabled: false, curveSegments: 12 }),
      aqua,
      x,
      0,
      -1.99,
    )
    block(x, 1.8, -1.9, 0.05, 2.55, 0.05, aqua)
    for (const y of [1.46, 2.4]) block(x, y, -1.9, 1.42, 0.05, 0.05, aqua)
    block(x, 0.5, -1.89, 1.67, 0.12, 0.3)
    block(x + 0.99, 2, -1.95, 0.16, 3.62, 0.24)
  }

  // The freestanding board and the two feet remain in front of the same window.
  for (const x of [-0.65, 1.39]) {
    block(x, 1.26, 0.91, 0.11, 2.52, 0.11, warm)
    block(x, 0.07, 0.92, 0.3, 0.14, 0.82, warm)
  }
  block(0.37, 1.66, 1, 2.34, 1.64, 0.09, gold)
  for (const y of [0.91, 2.41]) block(0.37, y, 1.055, 2.4, 0.11, 0.08, gold)
  for (const x of [-0.74, 1.48]) block(x, 1.66, 1.055, 0.1, 1.38, 0.08, gold)
  for (const y of [0.91, 2.41])
    for (const x of [-0.65, 1.39]) {
      const cap = new T.CylinderGeometry(0.036, 0.036, 0.03, 6)
      add(cap.rotateX(Math.PI / 2), warm, x, y, 1.108)
    }
  lines.geometry.setAttribute('position', new T.Float32BufferAttribute(segments, 3))
  lines.geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  faces.geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  building.add(lines, faces)

  function draw(
    renderer: T.WebGLRenderer,
    camera: T.Camera,
    reference: T.WebGLRenderTarget,
    result: T.WebGLRenderTarget,
    offset: number,
    wire: T.MeshBasicMaterial | null,
  ) {
    building.background = dark
    faces.visible = false
    lines.visible = true
    renderer.setRenderTarget(reference)
    renderer.render(building, camera)
    lines.visible = false
    faces.visible = true
    faces.material.polygonOffsetFactor = faces.material.polygonOffsetUnits = offset
    renderer.setRenderTarget(result)
    renderer.render(building, camera)
    // Keep the depth written by the solid pass as the line drawing begins.
    building.background = null
    renderer.autoClear = false
    faces.visible = !!wire
    lines.visible = !wire
    building.overrideMaterial = wire
    try {
      renderer.render(building, camera)
    } finally {
      building.overrideMaterial = null
      renderer.autoClear = true
    }
  }
  return {
    draw,
    triangles: positions.length / 9,
    dispose() {
      faces.geometry.dispose()
      faces.material.dispose()
      lines.geometry.dispose()
      lines.material.dispose()
    },
  }
}
