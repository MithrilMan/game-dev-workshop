import * as T from 'three'
import { base } from '../catalog'
import type { P } from './stage'

export type Cast = {
  file: string
  scale: number
  placements: { tag: number; angle: number; position: P; phase?: number; action?: string }[]
  isolateFirst?: boolean
  socket?: string
}

// One row per instance. The color, shadow and scout-only passes fetch the
// same matrices even when the comparison is paused or scrubbed backwards.
export const skinning = `
#ifdef USE_INSTANCING
attribute vec4 skinIndex, skinWeight;
uniform highp sampler2D poses;
mat4 joint(float index) {
 int x=int(index)*4;
 return mat4(texelFetch(poses,ivec2(x,gl_InstanceID),0),
 texelFetch(poses,ivec2(x+1,gl_InstanceID),0),
 texelFetch(poses,ivec2(x+2,gl_InstanceID),0),
 texelFetch(poses,ivec2(x+3,gl_InstanceID),0));
}
mat4 actorMatrix(){
 return instanceMatrix*(skinWeight.x*joint(skinIndex.x)+skinWeight.y*joint(skinIndex.y)
 +skinWeight.z*joint(skinIndex.z)+skinWeight.w*joint(skinIndex.w));
}
#endif
`

export async function loadActors(cast: Cast) {
  const [{ GLTFLoader }, { MeshoptDecoder }] = await Promise.all([
    import('three/addons/loaders/GLTFLoader.js'),
    import('three/addons/libs/meshopt_decoder.module.js'),
  ])
  const { scene, animations } = await new GLTFLoader()
    .setMeshoptDecoder(MeshoptDecoder)
    .loadAsync(base + '/scenery/' + cast.file)
  scene.updateMatrixWorld(true)
  const model = scene.getObjectByProperty('isSkinnedMesh', true) as T.SkinnedMesh<
    T.BufferGeometry,
    T.MeshStandardMaterial
  >
  if (!model?.material.map || !model.material.normalMap || !animations.length)
    throw Error('Expected a painted actor with a skeleton and motion')
  const { geometry, skeleton, material } = model
  const color = material.map!
  color.colorSpace = T.NoColorSpace
  const normal = material.normalMap
  const socket = cast.socket ? scene.getObjectByName(cast.socket) : null
  if (cast.socket && !socket) throw Error('Missing effect socket')
  const origin = new T.Vector3()
  const mixer = new T.AnimationMixer(scene)
  const { placements } = cast
  const transforms = placements.map(({ angle, position }) =>
    new T.Matrix4()
      .makeRotationY(angle)
      .scale(new T.Vector3().setScalar(cast.scale))
      .setPosition(...position),
  )
  const clips = placements.map(({ action }) => {
    const clip = action ? T.AnimationClip.findByName(animations, action) : animations[0]
    if (!clip) throw Error('Missing action ' + action)
    return mixer.clipAction(clip).play()
  })
  const actions = new Set(clips)
  const pixels = new Float32Array(placements.length * skeleton.bones.length * 16)
  const poses = new T.DataTexture(
    pixels,
    skeleton.bones.length * 4,
    placements.length,
    T.RGBAFormat,
    T.FloatType,
  )
  geometry.setAttribute(
    'kind',
    new T.InstancedBufferAttribute(new Float32Array(placements.map((x) => x.tag)), 1),
  )
  const matrix = new T.Matrix4()
  const instances: T.InstancedMesh[] = []
  function place(target: T.Scene, shader: T.ShaderMaterial, count: number) {
    const group = new T.InstancedMesh(geometry, shader, count)
    for (let i = 0; i < count; i++)
      group.setMatrixAt(i, matrix.multiplyMatrices(transforms[i], model.matrixWorld))
    group.frustumCulled = false
    target.add(group)
    instances.push(group)
  }
  function pose(t: number) {
    for (const [i, action] of clips.entries()) {
      for (const a of actions) a.enabled = a === action
      mixer.setTime((t * 12 + (placements[i].phase ?? 0)) % action.getClip().duration)
      scene.updateMatrixWorld(true)
      for (const [b, bone] of skeleton.bones.entries()) {
        matrix
          .multiplyMatrices(model.bindMatrixInverse, bone.matrixWorld)
          .multiply(skeleton.boneInverses[b])
          .multiply(model.bindMatrix)
        matrix.toArray(pixels, (i * skeleton.bones.length + b) * 16)
      }
      if (socket && i === 0) origin.setFromMatrixPosition(socket.matrixWorld).applyMatrix4(transforms[i])
    }
    poses.needsUpdate = true
  }
  return {
    color,
    normal,
    poses,
    origin,
    place,
    pose,
    dispose() {
      mixer.stopAllAction()
      mixer.uncacheRoot(scene)
      for (const group of instances) group.dispose()
      geometry.dispose()
      skeleton.dispose()
      poses.dispose()
      for (const texture of [color, normal]) {
        if (typeof ImageBitmap !== 'undefined' && texture?.image instanceof ImageBitmap) texture.image.close()
        texture?.dispose()
      }
      material.dispose()
    },
  }
}
