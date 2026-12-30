import { T, rad } from './kit'
import { footprint } from './footprint'

const up = new T.Vector3(0, 1, 0)
const v = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z)
function proxy(group: T.Group, length: number, radius: number, color: number) {
  const mesh = new T.Mesh(
    new T.CapsuleGeometry(radius, length, 8, 24),
    new T.MeshStandardMaterial({ color, metalness: 0.16, roughness: 0.43 }),
  )
  group.add(mesh)
  return (from: T.Vector3, to: T.Vector3) => {
    mesh.position.copy(from).lerp(to, 0.5)
    mesh.quaternion.setFromUnitVectors(up, to.clone().sub(from).normalize())
    return { from, to, radius }
  }
}

export function capsules(root: T.Group) {
  const field = footprint()
  const floor = new T.Mesh(
    new T.PlaneGeometry(3.3, 3.3),
    new T.MeshBasicMaterial({ map: field.map, side: T.DoubleSide }),
  )
  const stage = new T.Group()
  stage.position.set(-1.65, -0.88, 0)
  stage.rotation.x = 0.45
  root.add(stage)
  const plan = floor.clone()
  plan.position.set(1.65, 0, 0)
  plan.scale.setScalar(0.91)
  root.add(plan)
  const probe = new T.Mesh(new T.RingGeometry(0.044, 0.067, 32), new T.MeshBasicMaterial({ color: 0x151623 }))
  const center = new T.Mesh(new T.CircleGeometry(0.044, 32), new T.MeshBasicMaterial({ color: 0x4afdeb }))
  plan.add(probe, center)
  probe.position.z = center.position.z = 0.01
  floor.rotation.x = -Math.PI / 2
  stage.add(floor)
  const limb = 0xffac42
  const legs = [-1, 1].map((s) => ({ s, fit: proxy(stage, 1.04, 0.135, limb) }))
  const arms = [-1, 1].map((s) => ({ s, fit: proxy(stage, 0.75, 0.104, 0x55e6d7) }))
  const trunk = proxy(stage, 0.49, 0.263, 0xd66a35)
  const helmet = new T.Mesh(
    new T.SphereGeometry(0.22, 28, 18),
    new T.MeshStandardMaterial({ color: 0x455577 }),
  )
  const visor = new T.Mesh(
    new T.SphereGeometry(0.19, 24, 16),
    new T.MeshStandardMaterial({ color: 0x111931 }),
  )
  visor.position.set(0, 0, 0.097)
  visor.scale.y = 0.61
  helmet.add(visor)
  stage.add(helmet)
  return (offset: number, light: number) => {
    const x = offset / 100,
      angle = -32
    const hip = 0.135 + Math.sqrt(1.04 ** 2 - (x - 0.154) ** 2)
    const shoulder = hip + 0.52
    helmet.position.y = hip + 0.99
    const parts = legs.map(({ s, fit }) => fit(v(0.154 * s, hip), v(s * x, 0.135)))
    parts.push(trunk(v(0, hip), v(0, hip + 0.49)))
    for (const { s, fit } of arms)
      parts.push(
        fit(
          v(0.36 * s, shoulder),
          v(s * (0.36 + 0.75 * Math.cos(angle * rad)), shoulder + 0.75 * Math.sin(angle * rad)),
        ),
      )
    const blocked = field.update(parts, light * rad)
    return 2 * offset + ' cm apart · ' + blocked + ' of 128 directions blocked at center'
  }
}
