import * as T from 'three'
import { base } from '../catalog'
import type { P } from './stage'

export type Scenery = {
  file: string
  // Each model is normalized to its full height, with its pivot at the foot.
  height: number
  placements: { position: P; angle: number }[]
  moving?: boolean
}

export async function readModel(file: string) {
  const [{ GLTFLoader }, { MeshoptDecoder }] = await Promise.all([
    import('three/addons/loaders/GLTFLoader.js'),
    import('three/addons/libs/meshopt_decoder.module.js'),
  ])
  const asset = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(base + '/scenery/' + file)
  asset.scene.updateMatrixWorld(true)
  return asset
}

export function disposePaint(material: T.MeshStandardMaterial) {
  for (const texture of [material.map, material.normalMap]) {
    if (typeof ImageBitmap !== 'undefined' && texture?.image instanceof ImageBitmap) texture.image.close()
    texture?.dispose()
  }
  material.dispose()
}

export async function loadScenery(spec: Scenery) {
  const { scene } = await readModel(spec.file)
  const source = scene.getObjectByProperty('isMesh', true) as T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>
  if (!source?.material.map) throw Error('Missing painted scenery')
  const { geometry, material } = source
  const color = material.map!
  color.colorSpace = T.NoColorSpace
  color.anisotropy = 4
  const bounds = new T.Box3().setFromObject(scene, true)
  const offset = bounds.getCenter(new T.Vector3())
  offset.y = bounds.min.y
  const scale = spec.height / (bounds.max.y - bounds.min.y)
  // Negative tags select a painted GLB. Moving meshes skip the static depth map.
  geometry.setAttribute(
    'kind',
    new T.BufferAttribute(
      new Float32Array(geometry.getAttribute('position').count).fill(spec.moving ? -2 : -1),
      1,
    ),
  )
  function place(parent: T.Object3D, shader: T.ShaderMaterial) {
    for (const { angle, position } of spec.placements) {
      const mesh = new T.Mesh(geometry, shader)
      mesh.matrixAutoUpdate = false
      mesh.matrix
        .makeRotationY(angle)
        .scale(new T.Vector3().setScalar(scale))
        .setPosition(...position)
        .multiply(new T.Matrix4().makeTranslation(-offset.x, -offset.y, -offset.z))
        .multiply(source.matrixWorld)
      mesh.frustumCulled = !spec.moving
      parent.add(mesh)
    }
  }
  return {
    place,
    color,
    normal: material.normalMap,
    dispose() {
      geometry.dispose()
      disposePaint(material)
    },
  }
}
