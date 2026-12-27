import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import { views, type Setup } from './experiments'
import { vertexShader, composite, occlusionShader } from './shaders'
import { createSparks } from './particles'

const rad = Math.PI / 180
export async function createRenderer(canvas: HTMLCanvasElement, url: string) {
  const renderer = new T.WebGLRenderer({ canvas, powerPreference: 'high-performance' })
  let temple: T.Group
  try {
    temple = (await new GLTFLoader().loadAsync(url)).scene
  } catch (e) {
    renderer.dispose()
    throw e
  }
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera()
  const sun = new T.DirectionalLight(0xffdfae, 3.2)
  const sky = new T.HemisphereLight(0x8dcaff, 0xb48189, 0.65)
  const ambient = new T.PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  const environment = ambient.fromScene(room)
  room.dispose()
  ambient.dispose()
  scene.environment = environment.texture
  scene.environmentIntensity = 0.26
  scene.background = new T.Color(0x99cad8)
  const meshes: T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>[] = []
  let triangles = 0
  temple.traverse((m) => {
    if (m instanceof T.Mesh) {
      m.castShadow = m.name !== 'Backdrop'
      m.receiveShadow = true
      meshes.push(m)
      triangles += (m.geometry.index?.count ?? m.geometry.attributes.position.count) / 3
    }
  })
  const wireframe = new T.MeshBasicMaterial({ wireframe: true, color: 0x68f3cf })
  const sparks = createSparks()
  const dark = new T.Color(0x091824)
  scene.add(temple, sun, sky, sparks.object)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFShadowMap
  renderer.shadowMap.autoUpdate = false
  sun.castShadow = true
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 0.25, far: 40 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.bias = -0.00015
  sun.shadow.normalBias = 0.018
  const hdr = renderer.extensions.has('EXT_color_buffer_float')
  const type = hdr ? T.HalfFloatType : T.UnsignedByteType
  const lit = new T.WebGLRenderTarget(1, 1, { type, depthTexture: new T.DepthTexture(1, 1) })
  const reference = new T.WebGLRenderTarget(1, 1, { type })
  const mask = new T.WebGLRenderTarget(1, 1, { depthBuffer: false })
  const selected = new T.WebGLRenderTarget(1, 1, { depthTexture: new T.DepthTexture(1, 1) })
  const heights = new T.WebGLRenderTarget(512, 512, { depthTexture: new T.DepthTexture(512, 512) })
  const fromAbove = new T.OrthographicCamera(-12, 12, 12, -12, 0, 16)
  fromAbove.position.y = 12
  fromAbove.up.set(0, 0, -1)
  fromAbove.lookAt(0, 0, 0)
  const prepass = new T.MeshDepthMaterial({
    side: T.DoubleSide,
    colorWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
  })
  const depthOnly = new T.MeshDepthMaterial()
  let mapped = false
  function depthPass(top: boolean) {
    scene.overrideMaterial = depthOnly
    renderer.setRenderTarget(top ? heights : selected)
    for (const mesh of meshes)
      mesh.visible = top
        ? mesh.name === 'Masonry'
        : ['Blade', 'Fuller', 'Gilt', 'Grip', 'Inlay', 'Gem', 'Pennants'].includes(mesh.name)
    renderer.render(scene, top ? fromAbove : camera)
    for (const mesh of meshes) mesh.visible = true
    scene.overrideMaterial = null
  }
  const indirect = new T.WebGLRenderTarget(1, 1, { type })
  const unlit = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide })
  const original = meshes
    .filter((m) => ['Gilt', 'Blade', 'Fuller', 'Bronze'].includes(m.name))
    .map((m) => ({ material: m.material, roughness: m.material.roughness, metalness: m.material.metalness }))
  const uniforms = {
    indirect: { value: indirect.texture },
    objectDepth: { value: selected.depthTexture },
    topMap: { value: heights.depthTexture },
    lit: { value: lit.texture },
    depthMap: { value: lit.depthTexture },
    reference: { value: reference.texture },
    maskMap: { value: mask.texture },
    unproject: { value: camera.projectionMatrixInverse },
    world: { value: camera.matrixWorld },
    pixel: { value: new T.Vector2() },
    p: { value: new T.Vector3() },
    divider: { value: 0.5 },
    mode: { value: 0 },
    profile: { value: 24 },
  }
  function shader(fragmentShader: string) {
    return new T.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      depthTest: false,
      depthWrite: false,
    })
  }
  const estimate = shader(occlusionShader)
  const programs = new Map<string, T.ShaderMaterial>()
  const quad = new FullScreenQuad(estimate)
  const caster = new T.Raycaster()
  function pick(x: number, y: number) {
    caster.setFromCamera(new T.Vector2(x * 2 - 1, 1 - y * 2), camera)
    const hit = caster.intersectObjects(meshes, false)[0]
    return hit ? -hit.point.applyMatrix4(camera.matrixWorldInverse).z : null
  }
  let lightKey = '',
    sceneKey = ''
  function draw({ key, view, knobs, camera: pose, split }: Setup, time: number) {
    const scale = Math.min(devicePixelRatio, 1.7, 1400 / canvas.clientWidth, 940 / canvas.clientHeight)
    const w = Math.max(2, Math.round(canvas.clientWidth * scale)),
      h = Math.max(2, Math.round(canvas.clientHeight * scale))
    if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false)
    const res = key === 'resolution' ? knobs[0] : 1
    const filter = key === 'resolution' && !knobs[1] ? T.NearestFilter : T.LinearFilter
    if (lit.texture.magFilter !== filter) {
      lit.dispose()
      lit.texture.magFilter = filter
      lit.texture.minFilter = filter
    }
    lit.setSize(Math.max(1, Math.round(w * res)), Math.max(1, Math.round(h * res)))
    if (['outline', 'xray', 'selective'].includes(key)) selected.setSize(w, h)
    if (key === 'occlusion') mask.setSize(w, h)
    if (key === 'metal') indirect.setSize(w, h)
    if (['shadow', 'sparks', 'sunlight', 'metal', 'resolution', 'cel'].includes(key)) reference.setSize(w, h)
    uniforms.pixel.value.set(1 / w, 1 / h)
    const [a, b, c] = knobs
    const [yaw, pitch, d, aim] = pose
    camera.aspect = w / h
    camera.near = key === 'depth' ? a : 0.08
    camera.far = key === 'depth' ? c : 94
    camera.fov = key === 'focus' || key === 'resolution' ? c : 39
    camera.position.set(
      0.48 + d * Math.sin(yaw * rad) * Math.cos(pitch * rad),
      Math.max(0.35, aim + d * Math.sin(pitch * rad)),
      0.42 + d * Math.cos(yaw * rad) * Math.cos(pitch * rad),
    )
    camera.lookAt(0.48, aim, 0.42)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    const wire = view === 'Wireframe'
    const az = key === 'shadow' ? a : key === 'sunlight' ? c : -61
    const size = key === 'shadow' ? 2 ** b : 2048
    if (lightKey !== [az, size].join()) {
      sun.position.set(13 * Math.sin(az * rad), 14, 13 * Math.cos(az * rad))
      if (sun.shadow.mapSize.x !== size) {
        sun.shadow.map?.dispose()
        sun.shadow.map = null
        sun.shadow.mapSize.set(size, size)
      }
      renderer.shadowMap.needsUpdate = true
      lightKey = [az, size].join()
    }
    sun.shadow.radius = key === 'shadow' ? c : 1.75
    const stream = key === 'sparks'
    const live = stream ? sparks.update(time, a, b, c, h) : 0
    const next = [
      w,
      h,
      pose,
      key,
      wire,
      ['metal', 'resolution', 'sunlight'].includes(key) ? knobs : '',
      camera.near,
      camera.far,
      camera.fov,
      lightKey,
      sun.shadow.radius,
    ].join()
    if (sceneKey !== next || stream) {
      sun.intensity = stream ? 0.32 : 3.2
      sky.intensity = stream ? 0.25 : 0.65
      scene.environmentIntensity = stream ? 0.09 : 0.26
      scene.overrideMaterial = wire ? wireframe : null
      scene.background = wire ? dark : sky.color
      sparks.object.visible = false
      if (key === 'sunlight') {
        sky.intensity = b
        sun.intensity = 0
      }
      if (!wire && key === 'cel') {
        scene.overrideMaterial = unlit
        renderer.setRenderTarget(reference)
        renderer.render(scene, camera)
        scene.overrideMaterial = null
      }
      if (
        !wire &&
        (['shadow', 'metal', 'resolution', 'sunlight'].includes(key) || (stream && sceneKey !== next))
      ) {
        sun.shadow.intensity = key === 'shadow' ? 0 : 1
        renderer.setRenderTarget(reference)
        renderer.render(scene, camera)
      }
      if (key === 'sunlight') sun.intensity = a
      if (key === 'metal' && !wire) {
        for (const { material } of original) {
          material.metalness = a
          material.roughness = b
        }
        scene.environmentIntensity = c
        sun.intensity = 0
        sky.intensity = 0
        renderer.setRenderTarget(indirect)
        renderer.render(scene, camera)
        sun.intensity = 3.2
        sky.intensity = 0.65
      }
      sun.shadow.intensity = 1
      sparks.object.visible = stream && !wire
      renderer.setRenderTarget(lit)
      if (wire) {
        // Keep only visible edges. Clearing between these draws would reveal every hidden triangle.
        scene.overrideMaterial = prepass
        renderer.render(scene, camera)
        scene.overrideMaterial = wireframe
        scene.background = null
        renderer.autoClear = false
      }
      renderer.render(scene, camera)
      renderer.autoClear = true
      if (key === 'metal')
        for (const { material, metalness, roughness } of original) {
          material.metalness = metalness
          material.roughness = roughness
        }
      if (!wire && (key === 'outline' || key === 'xray' || key === 'selective')) depthPass(false)
      if (!wire && key === 'sight' && !mapped) {
        depthPass(true)
        mapped = true
      }
      sceneKey = next
    }
    uniforms.p.value.fromArray(knobs)
    uniforms.divider.value = split / 100
    uniforms.mode.value = views.indexOf(view)
    if (key === 'occlusion' && !wire) {
      quad.material = estimate
      renderer.setRenderTarget(mask)
      quad.render(renderer)
    }
    if (!programs.has(key)) programs.set(key, shader(composite(key)))
    quad.material = programs.get(key)!
    renderer.setRenderTarget(null)
    quad.render(renderer)
    return { w, h, triangles, live, hdr }
  }
  function dispose() {
    programs.forEach((program) => program.dispose())
    quad.dispose()
    estimate.dispose()
    sparks.dispose()
    for (const m of meshes) {
      m.geometry.dispose()
      m.material.dispose()
    }
    unlit.dispose()
    indirect.dispose()
    selected.dispose()
    heights.dispose()
    prepass.dispose()
    depthOnly.dispose()
    sun.shadow.dispose()
    environment.dispose()
    wireframe.dispose()
    lit.dispose()
    mask.dispose()
    reference.dispose()
    renderer.dispose()
  }
  return { pick, draw, dispose }
}
export type Engine = Awaited<ReturnType<typeof createRenderer>>
