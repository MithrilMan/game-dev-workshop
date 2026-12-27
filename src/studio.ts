import {
  Scene,
  OrthographicCamera,
  WebGLRenderer,
  Mesh,
  MeshPhysicalMaterial,
  Vector2,
  LatheGeometry,
  Color,
  DirectionalLight,
  PMREMGenerator,
  ACESFilmicToneMapping,
} from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

// A turned game piece provides a round head, narrow neck and several grazing angles.
function pawn() {
  const profile = [
    [0, -1],
    [0.72, -1],
    [0.75, -0.97],
    [0.75, -0.9],
    [0.71, -0.86],
    [0.63, -0.84],
    [0.63, -0.79],
    [0.68, -0.76],
    [0.65, -0.7],
    [0.54, -0.66],
    [0.46, -0.57],
    [0.36, -0.39],
    [0.27, -0.11],
    [0.25, 0.04],
    [0.42, 0.09],
    [0.45, 0.14],
    [0.42, 0.19],
    [0.24, 0.22],
  ]
  for (let i = 0; i <= 42; i++) {
    const a = -1.05 + ((0.5 * Math.PI + 1.05) * i) / 42
    profile.push([0.45 * Math.cos(a), 0.61 + 0.45 * Math.sin(a)])
  }
  return new LatheGeometry(
    profile.map(([r, y]) => new Vector2(r, y)),
    96,
  )
}

function surface(id: number, value: number) {
  const m = new MeshPhysicalMaterial({ color: 0xe79846, roughness: 0.2 })
  switch (id) {
    case 33:
    case 37:
      m.metalness = 1
      m.roughness = 0.055 + value * 0.945
      break
    case 36:
    case 249:
      m.metalness = value
      break
    case 38:
      m.color.set(0x291948)
      m.specularIntensity = value
      break
    case 53:
      m.metalness = 1
      m.anisotropy = value
      m.roughness = 0.32
      break
    case 54:
      m.color.set(0x21599d)
      m.roughness = 0.67
      m.clearcoat = value
      m.clearcoatRoughness = 0.08
      break
    case 55:
    case 57:
      m.color.set(0x192138)
      m.metalness = 0
      m.iridescenceIOR = 2.1
      m.roughness = 0.29
      m.iridescence = id === 57 ? 1 : value
      m.iridescenceThicknessRange = [100, id === 57 ? 100 + value * 800 : 390]
      break
    case 56:
      m.color.set(0x2a092e)
      m.sheenColor.set(0xff90da)
      m.sheen = value
      m.sheenRoughness = 0.63
      m.roughness = 0.9
      break
    case 58:
      m.color.set(0x052a36)
      m.emissive.set(0x00dcce)
      m.emissiveIntensity = value * 2
      break
  }
  return m
}
export function studio(canvas: HTMLCanvasElement, id: number) {
  const renderer = new WebGLRenderer({ canvas, antialias: true })
  renderer.setSize(1200, 600, false)
  renderer.toneMapping = ACESFilmicToneMapping
  const scene = new Scene(),
    camera = new OrthographicCamera(-2.6, 2.6, 1.3, -1.3, 0.01, 20)
  scene.background = new Color(0x171628)
  camera.position.set(0, 1.5, 8)
  camera.lookAt(0, 0, 0)
  const studioRoom = new RoomEnvironment()
  const pmrem = new PMREMGenerator(renderer)
  const env = pmrem.fromScene(studioRoom, 0.015)
  scene.environment = env.texture
  scene.environmentIntensity = id === 55 || id === 57 ? 1.65 : 0.75
  pmrem.dispose()
  studioRoom.dispose()
  const key = new DirectionalLight(0xfff8ee, 3)
  const model = pawn()
  const reference = new Mesh(model, surface(id, 0)),
    sample = new Mesh(model, surface(id, 0))
  reference.position.x = -1.23
  sample.position.x = 1.23
  scene.add(key, reference, sample)
  return {
    draw(amount: number, angle: number) {
      const a = (angle * Math.PI) / 180
      scene.environmentRotation.y = a
      key.position.set(Math.sin(a), 0.6, Math.cos(a))
      const next = surface(id, amount / 100)
      sample.material.copy(next)
      next.dispose()
      renderer.render(scene, camera)
      if (id === 57) return 'Left 100 nm · Right ' + (100 + 8 * amount) + ' nm'
      if (id === 55) return 'Bare lacquer vs. ' + amount + '% film response · 390 nm'
    },
    dispose() {
      model.dispose()
      reference.material.dispose()
      sample.material.dispose()
      env.dispose()
      renderer.dispose()
    },
  }
}
