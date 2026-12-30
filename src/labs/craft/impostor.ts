import * as T from 'three'
import { random } from '../../worlds/primitives'
import { cos, flat, gold, material, nest, orb, rod, shape, surface, tube, turn } from './kit'

function evergreen() {
  const tree = new T.Group()
  tube(tree, 0x965437, 0, 0.51, 0, 0.12, 0.19, 1.02, 10)
  const greens = [0x096252, 0x137866, 0x179574, 0x38af7b, 0x72c474]
  greens.forEach((color, i) => {
    const skirt = new T.ConeGeometry(0.94 - i * 0.14, 1.18 - i * 0.08, 24)
    const p = skirt.getAttribute('position')
    for (let j = 0; j < p.count; j++) {
      if (p.getY(j) > 0) continue
      const k = Math.round(Math.atan2(p.getX(j), p.getZ(j)) / (15 * turn))
      const tip = k % 2 === 0
      const variation = random(i * 37 + k + 13)
      const reach = tip ? 0.95 + variation * 0.15 : 0.72
      p.setXYZ(j, p.getX(j) * reach, p.getY(j) + (tip ? -variation * 0.11 : 0.11), p.getZ(j) * reach)
    }
    skirt.computeVertexNormals()
    const leaves = new T.MeshStandardMaterial({ color, flatShading: true, side: T.DoubleSide })
    shape(tree, skirt, leaves, 0, 1.04 + i * 0.26, 0).rotation.y = i * 0.42
  })
  rod(tree, gold, 0.013, [0.26, 1.14, 0.42], [0.26, 0.9, 0.88])
  orb(tree, 0xffb000, 0.26, 0.79, 0.88, 0.155)
  tube(tree, gold, 0.26, 0.94, 0.88, 0.05, 0.05, 0.075)
  rod(tree, gold, 0.016, [0, 1.86, -0.27], [0, 1.56, -0.78])
  const red = new T.MeshStandardMaterial({ color: 0xff2545, emissive: 0x9b0622, flatShading: true })
  const gem = shape(tree, new T.OctahedronGeometry(0.165), red, 0, 1.38, -0.78)
  gem.scale.y = 1.48
  gem.rotation.y = 0.46
  return tree
}

// Capture precisely the front of the reference mesh, with the same lights and transparent surroundings.
function photograph(tree: T.Group, stage: T.Group, renderer: T.WebGLRenderer) {
  const scene = new T.Scene()
  for (const child of stage.parent!.children) if (child instanceof T.Light) scene.add(child.clone())
  scene.add(tree)
  const camera = new T.OrthographicCamera(-1.125, 1.125, 2.7, 0, 0.1, 20)
  camera.position.z = 10
  const target = new T.WebGLRenderTarget(500, 600, {
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
  })
  const last = renderer.getRenderTarget()
  const color = renderer.getClearColor(new T.Color()),
    alpha = renderer.getClearAlpha()
  try {
    renderer.setClearColor(0, 0)
    renderer.setRenderTarget(target)
    renderer.render(scene, camera)
  } finally {
    renderer.setRenderTarget(last)
    renderer.setClearColor(color, alpha)
  }
  const print = material(target.texture, 0.5)
  print.addEventListener('dispose', () => target.dispose())
  return print
}

export function impostor(root: T.Group, renderer: T.WebGLRenderer) {
  const tree = evergreen()
  const print = photograph(tree, root, renderer)
  const spinners = [-1, 1].map((side) => {
    const stand = nest(root, side * 1.52, -1.23)
    tube(stand, 0x405274, 0, -0.08, 0, 1.02, 1.1, 0.16, 32)
    const spinner = nest(stand)
    rod(spinner, flat(0xffcd6a), 0.035, [0, -0.07, 0], [0, -0.07, 1.19])
    return spinner
  })
  spinners[0].add(tree)
  const card = surface(spinners[1], print, 0, 1.35, 0, 2.25, 2.7)
  return (angle: number, amount: number) => {
    for (const spinner of spinners) spinner.rotation.y = angle * turn
    card.rotation.y = (-angle * turn * amount) / 100
    const width = Math.round(100 * cos(angle * turn * (1 - amount / 100)))
    return '3D tree   /   Photo · ' + width + '% width from front'
  }
}
