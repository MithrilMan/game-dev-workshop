import {
  Mesh,
  LatheGeometry,
  Vector2,
  Vector3,
  MeshStandardMaterial,
  MeshBasicMaterial,
  Group,
  PlaneGeometry,
  WireframeGeometry,
  LineBasicMaterial,
  LineSegments,
  CylinderGeometry,
  DataTexture,
  DoubleSide,
  LinearFilter,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { block, paint, type Study } from './primitives'

// Rebuild smooth normals from the same bevel triangles with two weighting rules.
function panelNormals(amount: number) {
  const source = new RoundedBoxGeometry(1.95, 1.52, 1.16, 1, 0.21)
  source.deleteAttribute('normal')
  source.deleteAttribute('uv')
  const g = mergeVertices(source)
  source.dispose()
  const pos = g.getAttribute('position'),
    ix = g.index!
  const smooth = Array.from({ length: pos.count }, () => new Vector3()),
    weighted = smooth.map(() => new Vector3())
  const point = (i: number) => new Vector3().fromBufferAttribute(pos, i)
  for (let i = 0; i < ix.count; i += 3) {
    const ids = [ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)]
    const [p, q, r] = ids.map(point)
    const n = q.sub(p).cross(r.sub(p)),
      unit = n.clone().normalize()
    for (const j of ids) {
      smooth[j].add(unit)
      weighted[j].add(n)
    }
  }
  g.computeVertexNormals()
  const normal = g.getAttribute('normal')
  smooth.forEach((v, j) => {
    v.normalize().lerp(weighted[j].normalize(), amount).normalize()
    normal.setXYZ(j, v.x, v.y, v.z)
  })
  return g
}
export function forge({ id, root, a }: Study) {
  if (id === 21 || id === 22) {
    const shape = [
      [0.44, -0.89],
      [0.84, -0.89],
      [0.98, -0.75],
      [0.98, -0.55],
      [0.73, -0.48],
      [0.73, 0.19],
      [0.94, 0.26],
      [0.94, 0.51],
      [0.83, 0.58],
      [0.72, 0.58],
      [0.72, 0.8],
      [0.65, 0.88],
      [0.44, 0.88],
      [0.44, -0.89],
    ]
    const model = new LatheGeometry(
      shape.map(([x, y]) => new Vector2(x, y)),
      a,
    )
    const solid = new Mesh(
      model,
      new MeshStandardMaterial({ color: 0xf5a84f, flatShading: id === 22, roughness: 0.31, metalness: 0.3 }),
    )
    solid.position.x = -1.24
    solid.rotation.x = 0.44
    const cage = new LineSegments(
      new WireframeGeometry(model),
      new LineBasicMaterial({ color: 0x70e2ff, transparent: true, opacity: 0.65 }),
    )
    cage.position.x = 1.24
    cage.rotation.copy(solid.rotation)
    root.add(solid, cage)
    return a + ' sides · ' + model.index!.count / 3 + ' triangles per coupling'
  }
  if (id === 28) {
    block(root, 2.2, 0.19, 1.5, 0, -0.96, 0, 0x35477f)
    for (const side of [-1, 1]) {
      block(root, 0.16, 0.69, 1.5, side * 1.03, -0.57, 0, 0x557fb1)
      block(root, 1.92, 0.69, 0.14, 0, -0.57, side * 0.68, 0x396aac)
      const pivot = new Mesh(new CylinderGeometry(0.118, 0.118, 0.63, 18), paint(0xffb94d))
      pivot.rotation.z = Math.PI / 2
      pivot.position.set(side * 0.68, -0.15, -0.76)
      root.add(pivot)
    }
    const lid = new Group()
    root.add(lid)
    lid.position.set(0, -0.15, -0.76)
    lid.rotation.x = (-a * Math.PI) / 180
    block(lid, 2.25, 0.17, 1.53, 0, 0.03, 0.77, 0x5389bc)
    block(lid, 1.81, 0.06, 1.11, 0, -0.07, 0.77, 0x233359)
    block(lid, 0.38, 0.28, 0.09, 0, -0.035, 1.55, 0xffbb55)
    return 'Hinged cover · ' + a + '° from closed'
  }
  for (const side of [-1, 1]) {
    const r = side === 1 ? a / 100 : 0
    const g = id === 27 ? panelNormals(r) : new RoundedBoxGeometry(1.95, 1.52, 1.16, 4, 0.44 * r)
    const housing = new Mesh(
      g,
      new MeshStandardMaterial({ color: 0x457ecb, roughness: 0.28, metalness: 0.25 }),
    )
    housing.position.x = side * 1.27
    root.add(housing)
    for (const x of [-0.5, 0.5])
      for (const y of [-0.33, 0.33]) {
        const bolt = new Mesh(new CylinderGeometry(0.072, 0.072, 0.054, 6), paint(0xffcb73))
        bolt.position.set(housing.position.x + x, y, 0.595)
        bolt.rotation.x = Math.PI / 2
        root.add(bolt)
      }
  }
  return id === 27
    ? 'Equal face weights vs. ' + a + '% area weighting'
    : 'Sharp vs. rounded · ' + a + '% of the maximum radius'
}

function emboss(u: number, v: number) {
  const x = u - 0.5,
    y = v - 0.5,
    r = Math.hypot(x, y),
    angle = Math.atan2(y, x)
  const ring = (radius: number, width: number) => Math.exp(-(((r - radius) / width) ** 2))
  const star = 0.22 + 0.095 * Math.cos(8 * angle)
  return Math.min(
    1,
    0.38 * ring(0.44, 0.012) +
      0.23 * ring(0.395, 0.009) +
      0.57 * Math.max(0, Math.min(1, (star - r) * 25)) +
      0.39 * ring(0, 0.1),
  )
}
function texture(normals: boolean) {
  const n = 384,
    pixels = new Uint8Array(n * n * 4)
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const u = i / n,
        v = j / n,
        h = Math.round(255 * emboss(u, v))
      const dir = new Vector3(
        emboss(u - 1 / n, v) - emboss(u + 1 / n, v),
        emboss(u, v - 1 / n) - emboss(u, v + 1 / n),
        0.05,
      ).normalize()
      pixels.set(
        normals ? [127.5 * (1 + dir.x), 127.5 * (1 + dir.y), 127.5 * (1 + dir.z), 255] : [h, h, h, 255],
        4 * (i + n * j),
      )
    }
  const t = new DataTexture(pixels, n, n)
  t.magFilter = LinearFilter
  t.minFilter = LinearFilter
  t.needsUpdate = true
  return t
}
export function relief({ id, root, a }: Study) {
  const n = id === 43 ? a : id === 41 ? 160 : 1
  const g = new PlaneGeometry(2.56, 2.56, n, n)
  const m = new MeshStandardMaterial({ color: 0xe79845, roughness: 0.48, metalness: 0.19, side: DoubleSide })
  const mesh = new Mesh(g, m)
  mesh.position.x = 1.48
  const map = texture(id === 39)
  const source = new Mesh(new PlaneGeometry(2.56, 2.56), new MeshBasicMaterial({ map }))
  source.position.x = -1.48
  source.rotation.x = -0.24
  root.add(mesh, source)
  if (id === 39) {
    m.normalMap = map
    m.normalScale.setScalar(a / 40)
  } else if (id === 40) {
    m.bumpMap = map
    m.bumpScale = a / 3.5
  } else {
    const pos = g.attributes.position,
      uv = g.attributes.uv
    for (let i = 0; i < pos.count; i++)
      pos.setZ(i, emboss(uv.getX(i), uv.getY(i)) * (id === 43 ? 0.5 : a / 145))
    g.computeVertexNormals()
    if (id === 43)
      mesh.add(
        new LineSegments(
          new WireframeGeometry(g),
          new LineBasicMaterial({ color: 0x241733, transparent: true, opacity: 0.45 }),
        ),
      )
  }
  const sourceName = id === 39 ? 'RGB normals' : 'Height field'
  return (
    sourceName +
    ' → ' +
    2 * n * n +
    (n === 1 ? ' triangles · flat silhouette' : ' triangles · vertex displacement')
  )
}
