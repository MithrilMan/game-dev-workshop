import { base } from '../catalog'
import type { View } from './sequence'
import { applyView, comparison } from './comparison'
import * as T from 'three'
import { loadScenery } from './models'
import { port } from './harbor'
import { sequence } from './geometry'
import * as shaders from './shaders'

export async function createHarbor(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    powerPreference: 'high-performance',
  })
  if (!context) throw new Error('WebGL 2 unavailable')
  const [shops, launch] = await Promise.all([
    new T.TextureLoader().loadAsync(base + '/scenery/shops.webp'),
    loadScenery({
      file: 'launch.glb',
      height: 2.08,
      placements: [{ position: [0, -0.55, -0.36], angle: 0 }],
    }),
  ])
  shops.anisotropy = 4
  const renderer = new T.WebGLRenderer({ canvas, context })
  const size = new T.Vector2(),
    boat = new T.Vector3()
  const shared = {
    flags: { value: 0 },
    time: { value: 0 },
    size: { value: size },
    boat: { value: boat },
  }
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(47, 16 / 9, 0.08, 245),
    mirror = camera.clone()
  const surface = new T.ShaderMaterial({
    vertexShader: shaders.vertex,
    fragmentShader: shaders.landscape,
    side: T.DoubleSide,
    uniforms: { ...shared, shops: { value: shops }, hull: { value: launch.color }, mirror: { value: false } },
  })
  const docks = port().mesh(surface),
    ship = new T.Group()
  launch.place(ship, surface)
  const sky = new T.Mesh(
    new T.SphereGeometry(218, 32, 12),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: shared,
      vertexShader: shaders.vertex,
      fragmentShader: shaders.sky,
    }),
  )
  sky.renderOrder = -2
  const before = new T.WebGLRenderTarget(),
    after = new T.WebGLRenderTarget(),
    image = new T.WebGLRenderTarget(),
    reflection = new T.WebGLRenderTarget(),
    half = new T.WebGLRenderTarget(),
    halo = new T.WebGLRenderTarget()
  const targets = [before, after, image, reflection, half, halo]
  const sea = new T.Mesh(
    new T.PlaneGeometry(190, 190),
    new T.ShaderMaterial({
      uniforms: { ...shared, reflection: { value: reflection.texture } },
      vertexShader: shaders.vertex,
      fragmentShader: shaders.water,
    }),
  )
  sea.rotation.x = -Math.PI / 2
  sea.position.z = -52
  // Deterministic field. Both renders see the same particles at the same instant.
  const random = sequence(512),
    points = []
  for (let i = 0; i < 860; i++) points.push(random() * 12 - 6, random() * 5 + 0.12, 5 - random() * 58)
  const dust = new T.Points(
    new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(points, 3)),
    new T.ShaderMaterial({
      vertexShader: shaders.sparksVertex,
      fragmentShader: shaders.sparksFragment,
      uniforms: shared,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  )
  scene.add(sky, docks, ship, sea, dust)
  const source = { value: image.texture }
  const blur = new T.ShaderMaterial({
    vertexShader: shaders.screenVertex,
    fragmentShader: shaders.blur,
    uniforms: {
      image: { value: image.texture },
      delta: { value: new T.Vector2() },
      extract: { value: false },
    },
  })
  const finish = new T.ShaderMaterial({
    vertexShader: shaders.screenVertex,
    fragmentShader: shaders.finish,
    uniforms: { ...shared, image: source, halo: { value: halo.texture } },
  })
  const compare = new T.ShaderMaterial({
    vertexShader: shaders.screenVertex,
    fragmentShader: shaders.compare,
    uniforms: {
      before: { value: before.texture },
      after: { value: after.texture },
      divider: { value: 0 },
    },
  })
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), compare)
  quad.frustumCulled = false
  function pass(mat: T.ShaderMaterial, target: T.WebGLRenderTarget | null) {
    quad.material = mat
    renderer.setRenderTarget(target)
    renderer.render(quad, camera)
  }
  function pose(time: number, view: number, free?: View) {
    const x = 0.53 * Math.sin(time * 8),
      z = -time * 27
    boat.set(x, 0, z)
    ship.position.set(x, 0.023 * Math.sin(52 * time), z)
    ship.rotation.set(0.013 * Math.cos(40 * time), -0.15 * Math.cos(time * 8), 0.025 * Math.sin(time * 21))
    const side = view === 1 ? 2.45 : view === 2 ? -2.8 : 0
    camera.position.set(
      x + side,
      view === 1 ? 1.95 : view === 2 ? 6.42 : 3.26,
      z + (view === 1 ? 5.85 : 7.45),
    )
    camera.lookAt(
      x - side * 0.45,
      view === 1 ? 1.32 : view === 2 ? -0.4 : 1.04,
      z - (view === 1 ? 4.8 : view === 2 ? 4.25 : 9.5),
    )
    if (view === 3) {
      camera.position.set(x - 3.56, 1.6, z + 3.89)
      camera.lookAt(x, 0.76, z - 0.24)
    }
    applyView(camera, free)
    const target = camera.getWorldDirection(new T.Vector3())
    target.y *= -1
    mirror.position.copy(camera.position)
    mirror.position.y *= -1
    mirror.lookAt(target.add(mirror.position))
    shared.time.value = time
  }
  function render(mask: number, out: T.WebGLRenderTarget) {
    shared.flags.value = mask
    if (mask & 32) {
      sea.visible = dust.visible = false
      surface.uniforms.mirror.value = true
      renderer.setRenderTarget(reflection)
      renderer.render(scene, mirror)
      surface.uniforms.mirror.value = false
    }
    sea.visible = true
    dust.visible = !!(mask & 256)
    renderer.setRenderTarget(image)
    renderer.render(scene, camera)
    if (mask & 512) {
      blur.uniforms.image.value = image.texture
      blur.uniforms.delta.value.set(1 / half.width, 0)
      blur.uniforms.extract.value = true
      pass(blur, half)
      blur.uniforms.image.value = half.texture
      blur.uniforms.delta.value.set(0, 1 / half.height)
      blur.uniforms.extract.value = false
      pass(blur, halo)
    }
    pass(finish, out)
  }
  return {
    ...comparison(
      canvas,
      renderer,
      size,
      before,
      after,
      camera,
      pose,
      render,
      (width, height) => {
        targets.forEach((t) => {
          const scale = t === halo || t === half ? 0.2 : t === reflection ? 0.72 : 1
          t.setSize(Math.ceil(width * scale), Math.ceil(height * scale))
        })
      },
      (split) => {
        compare.uniforms.divider.value = split
        pass(compare, null)
      },
    ),
    dispose() {
      launch.dispose()
      for (const obj of [docks, sky, sea, dust, quad]) obj.geometry.dispose()
      for (const mat of [surface, sky.material, sea.material, dust.material, blur, finish, compare])
        mat.dispose()
      for (const target of targets) target.dispose()
      shops.dispose()
      renderer.dispose()
    },
  }
}
