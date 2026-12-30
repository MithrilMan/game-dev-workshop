import {
  Scene,
  WebGLRenderer,
  OrthographicCamera,
  Color,
  Group,
  DirectionalLight,
  HemisphereLight,
  Mesh,
  Points,
  Line,
  Texture,
  Material,
  BufferGeometry,
  InstancedMesh,
  Sprite,
  ShaderMaterial,
} from 'three'
import type { Study } from '../worlds/primitives'
import { domain } from './registry'

type Draw = (input: Study) => string
type Mount = (
  root: Group,
  id: number,
  renderer: WebGLRenderer,
) => ((a: number, b: number) => string) | undefined
const modules = import.meta.glob<{ draw: Draw; mount?: Mount }>('./*/render.ts')

function clear(root: Group) {
  const meshes = new Set<BufferGeometry>(),
    paints = new Set<Material>(),
    textures = new Set<Texture>()
  function track(value: unknown) {
    if (value instanceof Texture) textures.add(value)
    else if (Array.isArray(value)) value.forEach(track)
  }
  root.traverse((obj) => {
    if (obj instanceof Mesh || obj instanceof Points || obj instanceof Line || obj instanceof Sprite) {
      if (!(obj instanceof Sprite)) meshes.add(obj.geometry)
      for (const material of Array.isArray(obj.material) ? obj.material : [obj.material]) paints.add(material)
      if (obj instanceof InstancedMesh) obj.dispose()
    }
  })
  for (const g of meshes) g.dispose()
  for (const m of paints) {
    Object.values(m).forEach(track)
    if (m instanceof ShaderMaterial) Object.values(m.uniforms).forEach((u) => track(u.value))
    m.dispose()
  }
  textures.forEach((t) => t.dispose())
  root.clear()
}
export async function makeView(canvas: HTMLCanvasElement, id: number) {
  if (id === 92) return (await import('./light/coast')).coastView(canvas)
  if (id === 97) return (await import('./light/sunset')).sunsetView(canvas)
  if (id === 225) return (await import('./pipeline/citadel')).citadel(canvas, clear)
  if (id === 247) return (await import('./pipeline/shield')).deferredView(canvas)
  const { draw, mount } = await modules['./' + domain(id) + '/render.ts']()
  const renderer = new WebGLRenderer({ canvas, antialias: true, stencil: id === 203 })
  const scene = new Scene(),
    root = new Group(),
    camera = new OrthographicCamera(-3.3, 3.3, 1.65, -1.65, 0.1, 40)
  const sky = new HemisphereLight(0xdce9ff, 0xa48bd1, 1.65),
    sun = new DirectionalLight(0xffe6c6, 3.5),
    rim = new DirectionalLight(0x84baff, 2.1)
  rim.position.set(1, 2, -4)
  scene.background = new Color(0x101829)
  scene.add(root, sky, sun, rim)
  sun.position.set(-4, 6, 4)
  if (id === 201) canvas.style.imageRendering = 'pixelated'
  const animate = mount?.(root, id, renderer)
  let last = '',
    description = ''
  return {
    draw(a: number, b: number, yaw: number, tilt: number, zoom: number) {
      const stamp = [a, b].join()
      if (stamp !== last) {
        if (animate) description = animate(a, b)
        else {
          clear(root)
          root.rotation.set(0, 0, 0)
          root.position.set(0, 0, 0)
          root.scale.setScalar(1)
          sun.position.set(-4, 6, 4)
          sun.intensity = 3.5
          sun.color.setHex(0xffe6c6)
          description = draw({ root, sun, id, a, b })
        }
        last = stamp
      }
      // A one-pixel dither pattern aliases into larger squares if we supersample
      // the canvas and let the browser resize it to a different pixel grid.
      const width = id === 201
        ? Math.max(2, Math.min(2048, Math.round(canvas.clientWidth * devicePixelRatio)))
        : Math.max(640, Math.min(1600, Math.round(canvas.clientWidth * Math.max(devicePixelRatio, 1.4) / 2) * 2))
      const height = id === 201
        ? Math.max(1, Math.min(1024, Math.round(canvas.clientHeight * devicePixelRatio)))
        : width / 2
      if (width !== canvas.width || height !== canvas.height) renderer.setSize(width, height, false)
      const x = (yaw * Math.PI) / 180,
        y = (tilt * Math.PI) / 180
      camera.position.set(10 * Math.sin(x) * Math.cos(y), 10 * Math.sin(y), 10 * Math.cos(x) * Math.cos(y))
      camera.lookAt(0, 0, 0)
      camera.zoom = zoom / 100
      camera.updateProjectionMatrix()
      renderer.render(scene, camera)
      return description
    },
    dispose() {
      if (id === 201) canvas.style.removeProperty('image-rendering')
      clear(root)
      renderer.dispose()
    },
  }
}
