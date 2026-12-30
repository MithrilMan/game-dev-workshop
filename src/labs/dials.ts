import {
  AmbientLight,
  CanvasTexture,
  Color,
  DirectionalLight,
  Float32BufferAttribute,
  Mesh,
  MeshPhysicalMaterial,
  OrthographicCamera,
  RingGeometry,
  Scene,
  SRGBColorSpace,
  WebGLRenderer,
} from 'three'

// A very shallow dome lets a small source make a localized spot in the
// isotropic reference. The broader axis points across the circular grain.
function face() {
  const ring = new RingGeometry(0.001, 1, 160, 40)
  const { position, normal, uv } = ring.attributes
  const tangents = []
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i),
      y = position.getY(i),
      r = Math.hypot(x, y)
    const s = 0.46 * r,
      length = Math.hypot(1, s)
    position.setZ(i, 0.23 * (1 - r * r))
    normal.setXYZ(i, (0.46 * x) / length, (0.46 * y) / length, 1 / length)
    tangents.push(x / r / length, y / r / length, -s / length, 1)
    uv.setXY(i, 0.5 + 0.5 * x, 0.5 + 0.5 * y)
  }
  ring.setAttribute('tangent', new Float32BufferAttribute(tangents, 4))
  return ring
}

function engraving() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1024
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#cec4b5'
  ctx.fillRect(0, 0, 1024, 1024)
  ctx.translate(512, 512)
  const circle = (r: number, w: number, c: string) => {
    ctx.strokeStyle = c
    ctx.lineWidth = w
    ctx.beginPath()
    ctx.arc(0, 0, r, 0, 2 * Math.PI)
    ctx.stroke()
  }
  for (let i = 0; i < 44; i++) {
    const radius = 26 + i * 10 + Math.sin(i * 7) * 1.6
    circle(radius, 2 + (i % 3) * 0.6, '#322c2c50')
    circle(radius + 3, 1.7, '#ffffff40')
  }
  circle(489, 48, '#292032')
  for (let i = 0; i < 60; i++) {
    ctx.rotate(Math.PI / 30)
    ctx.fillStyle = '#f9c372'
    ctx.fillRect(-2, 470, 4, i % 5 ? 12 : 26)
  }
  for (const r of [20, 464, 504]) circle(r, 6, '#ffd28c')
  circle(9, 18, '#382836')
  const map = new CanvasTexture(canvas)
  map.colorSpace = SRGBColorSpace
  return map
}

export function dials(renderer: WebGLRenderer, scene: Scene, camera: OrthographicCamera) {
  camera.position.set(0, 0, 6)
  camera.lookAt(0, 0, 0)
  scene.background = new Color(0x101827)
  const geometry = face(),
    map = engraving()
  const reference = new MeshPhysicalMaterial({ map, roughness: 0.215, metalness: 0.8 })
  const sample = reference.clone()
  const left = new Mesh(geometry, reference),
    right = new Mesh(geometry, sample)
  left.position.x = -1.28
  right.position.x = 1.28
  left.scale.setScalar(1.17)
  right.scale.copy(left.scale)
  const light = new DirectionalLight(0xffdeac, 1.9)
  scene.add(left, right, light, new AmbientLight(0x98baff, 2.4))
  return {
    draw(amount: number, angle: number) {
      // Resolve the fine rings at the display scale before the browser composites the canvas.
      const canvas = renderer.domElement
      const pixels = canvas.clientWidth * devicePixelRatio
      const width = pixels >= 600 ? 1200 : Math.max(2, 2 * Math.round(pixels / 2))
      if (canvas.width !== width) renderer.setSize(width, width / 2, false)
      const theta = (angle * Math.PI) / 180
      light.position.set(0.66 * Math.sin(theta), 0.66 * Math.cos(theta), 1)
      if ((amount === 0) !== (sample.anisotropy === 0)) sample.needsUpdate = true
      sample.anisotropy = amount / 100
      renderer.render(scene, camera)
      return 'Left 0% · Right ' + amount + '% · Light ' + angle + '°'
    },
    dispose() {
      map.dispose()
      geometry.dispose()
      reference.dispose()
      sample.dispose()
      renderer.dispose()
    },
  }
}
