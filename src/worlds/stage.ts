import { coinShadow } from './coinShadow'
import {
  Scene,
  OrthographicCamera,
  Color,
  Mesh,
  Group,
  DirectionalLight,
  HemisphereLight,
  PCFShadowMap,
  BasicShadowMap,
  WebGLRenderer,
  InstancedMesh,
  Texture,
  Material,
  BufferGeometry,
  LineSegments,
} from 'three'
import { scenes } from './lessons'
import { forge, relief } from './workbench'
import { island, waves } from './landscape'
import { shadows, ruins } from './courtyard'

function release(root: Group) {
  const geometry = new Set<BufferGeometry>(),
    materials = new Set<Material>(),
    textures = new Set<Texture>()
  root.traverse((obj) => {
    if (obj instanceof Mesh || obj instanceof LineSegments) {
      geometry.add(obj.geometry)
      for (const m of Array.isArray(obj.material) ? obj.material : [obj.material]) materials.add(m)
      if (obj instanceof InstancedMesh) obj.dispose()
    }
  })
  for (const g of geometry) g.dispose()
  for (const m of materials) {
    for (const prop of Object.values(m)) if (prop instanceof Texture) textures.add(prop)
    m.dispose()
  }
  for (const tex of textures) tex.dispose()
  root.clear()
}
const themes = { forge, relief, island, waves, shadows, ruins }
export function workshop(canvas: HTMLCanvasElement, id: number) {
  const renderer = new WebGLRenderer({ canvas, antialias: true })
  renderer.setSize(1200, 600, false)
  if (id === 113) return coinShadow(renderer)
  const theme = scenes[id].theme
  const scene = new Scene(),
    root = new Group(),
    camera = new OrthographicCamera(-3.3, 3.3, 1.65, -1.65, 0.1, 30)
  scene.background = new Color(0x15152b)
  const sky = new HemisphereLight(0xdce9ff, 0xa48bd1, 1.65),
    sun = new DirectionalLight(0xffe6c6, 3.5),
    rim = new DirectionalLight(0x84baff, 2.1)
  sun.position.set(-4, 6, 4)
  rim.position.set(1, 2, -4)
  scene.add(root, sky, sun, rim)
  if (theme === 'shadows') {
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = id === 142 ? PCFShadowMap : BasicShadowMap
    sun.castShadow = true
    Object.assign(sun.shadow.camera, { left: -3, right: 3, bottom: -3, top: 3, near: 0.25, far: 16 })
    sun.shadow.camera.updateProjectionMatrix()
    sun.shadow.normalBias = 0.018
    sun.shadow.bias = -0.0002
    sky.intensity = 0.7
    rim.intensity = 0
  }
  if (theme === 'island' || theme === 'shadows' || id === 28) {
    camera.zoom = 0.86
    camera.updateProjectionMatrix()
  }
  // Keep the sampled height field resident while the reader changes its influence.
  function prepareTile() {
    relief({ id, root, sun, a: 100, b: 0 })
    const tile = root.children[0]
    if (!(tile instanceof Mesh)) throw Error('Expected the brass tile')
    if (id === 41) {
      const geometry: BufferGeometry = tile.geometry
      const position = geometry.getAttribute('position')
      const heights = Float32Array.from({ length: position.count }, (_, i) => position.getZ(i))
      const triangles = geometry.index!.count / 3
      let scale = 100
      return (height: number) => {
        if (height !== scale) {
          for (let i = 0; i < heights.length; i++) position.setZ(i, (heights[i] * height) / 100)
          position.needsUpdate = true
          geometry.computeVertexNormals()
          scale = height
        }
        return (height ? 'Raised sun' : 'Flat tile') + ' · ' + triangles.toLocaleString('en-US') + ' triangles'
      }
    }
    if (!tile.material.bumpMap) throw Error('Bump tile requires a height map')
    const maximum = tile.material.bumpScale
    return (scale: number) => {
      tile.material.bumpScale = maximum * (scale / 100)
      return (scale === 0 ? 'Smooth face' : scale < 0 ? 'Engraved sun' : 'Raised sun') + ' · 2 flat triangles'
    }
  }
  const updateTile = id === 40 || id === 41 ? prepareTile() : undefined
  let previous = NaN,
    description = ''
  return {
    draw(a: number, b: number) {
      const elevation =
        theme === 'island' ? 0.54 : theme === 'shadows' ? 0.6 : theme === 'waves' ? 0.56 : 0.24
      const angle =
        ((theme === 'waves'
          ? 12
          : theme === 'shadows'
            ? 18
            : theme === 'relief' || (theme === 'forge' && id !== 28)
              ? 0
              : b) *
          Math.PI) /
        180
      camera.position.set(
        Math.sin(angle) * Math.cos(elevation) * 10,
        Math.sin(elevation) * 10,
        Math.cos(angle) * Math.cos(elevation) * 10,
      )
      camera.lookAt(0, 0, 0)
      if (updateTile) description = updateTile(a)
      else if (a !== previous || theme === 'waves' || theme === 'shadows') {
        release(root)
        description = themes[theme]({ id, root, sun, a, b })
        previous = a
      }
      if (theme === 'relief') root.children[0].rotation.x = -elevation - (b * Math.PI) / 180
      if (theme === 'forge' && id !== 28) {
        // Keep the paired models apart even when the viewer turns them edge on.
        for (const mesh of root.children) {
          if (!mesh.userData.rest) {
            const pivot = Math.sign(mesh.position.x) * (id === 21 || id === 22 ? 1.24 : 1.27)
            mesh.userData.rest = {
              pivot,
              x: mesh.position.x - pivot,
              z: mesh.position.z,
              rotation: mesh.quaternion.clone(),
            }
          }
          const { pivot, x, z, rotation } = mesh.userData.rest,
            angle = (-b * Math.PI) / 180
          mesh.position.x = pivot + x * Math.cos(angle) + z * Math.sin(angle)
          mesh.position.z = -x * Math.sin(angle) + z * Math.cos(angle)
          mesh.quaternion.copy(rotation)
          mesh.rotateOnWorldAxis(mesh.up, angle)
        }
      }
      renderer.render(scene, camera)
      return description
    },
    dispose() {
      release(root)
      sun.shadow.dispose()
      renderer.dispose()
    },
  }
}
