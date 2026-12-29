import * as T from 'three'

// Orthographic inspection of the same domed surface with two material settings.
// The texture is authored in sRGB. Normal components are linear data.
const side = 512
function relief(x: number, y: number) {
  const r = Math.hypot(x, y),
    a = Math.atan2(y, x)
  const ring = (radius: number, w: number) => Math.exp(-(((r - radius) / w) ** 2))
  const star = 0.42 + 0.19 * Math.cos(a * 8)
  return 0.65 * ring(0.84, 0.018) + ring(0.72, 0.022) + ring(star, 0.03) + 0.42 * ring(0.13, 0.027)
}
function engraving() {
  const pixels = new Uint8Array(side * side * 4),
    d = 2 / side
  for (let j = 0; j < side; j++)
    for (let i = 0; i < side; i++) {
      const x = i * d - 1,
        y = j * d - 1
      const dx = relief(x - d, y) - relief(x + d, y),
        dy = relief(x, y - d) - relief(x, y + d)
      const len = Math.hypot(dx, dy, 1)
      pixels.set([128 + (127 * dx) / len, 128 + (127 * dy) / len, 128 + 127 / len, 255], 4 * (j * side + i))
    }
  const texture = new T.DataTexture(pixels, side, side)
  texture.generateMipmaps = true
  texture.minFilter = T.LinearMipmapLinearFilter
  texture.magFilter = T.LinearFilter
  texture.needsUpdate = true
  return texture
}

function paint(canvas: HTMLCanvasElement, id: number, hue: number, stain: number) {
  const g = canvas.getContext('2d')!
  g.save()
  g.translate(256, 256)
  const gold = '#eba957'
  const blue = 'hsl(' + hue + ',66%,42%)'
  g.fillStyle = id === 33 || id === 37 ? gold : blue
  g.fillRect(-256, -256, 512, 512)
  function ring(r: number, w: number, c: string) {
    g.beginPath()
    g.arc(0, 0, r, 0, Math.PI * 2)
    g.strokeStyle = c
    g.lineWidth = w
    g.stroke()
  }
  if (id !== 39) {
    ring(190, 3, '#f8dc9c')
    ring(202, 11, '#17263e')
    ring(215, 5, '#ffecb4')
    for (let i = 0; i < 32; i++) {
      g.rotate(Math.PI / 16)
      g.fillStyle = '#ffdea0'
      g.fillRect(-2, 191, 4, i % 4 ? 7 : 14)
    }
    g.beginPath()
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8,
        r = i % 2 ? 54 : i % 4 ? 119 : 164
      g.lineTo(r * Math.cos(a), r * Math.sin(a))
    }
    g.closePath()
    g.fillStyle = '#fff0c7'
    g.strokeStyle = '#132237'
    g.lineWidth = 7
    g.stroke()
    g.fill()
    for (let i = 0; i < 8; i++) {
      g.rotate(Math.PI / 4)
      g.beginPath()
      g.moveTo(0, 0)
      g.lineTo(0, -(i % 2 ? 117 : 162))
      g.lineTo(20, -49)
      g.fillStyle = '#bf6431'
      g.fill()
    }
    ring(32, 9, '#12263a')
    ring(23, 7, '#efaa43')
    g.beginPath()
    g.arc(0, 0, 19, 0, Math.PI * 2)
    g.fillStyle = blue
    g.fill()
  } else {
    ring(219, 4, '#ecd18e')
  }
  if (stain) {
    const grad = g.createLinearGradient(-165, -50, 60, 25)
    grad.addColorStop(0, 'rgba(8,10,26,' + stain * 0.84 + ')')
    grad.addColorStop(1, 'rgba(8,10,26,0)')
    g.fillStyle = grad
    g.fillRect(-256, -256, 512, 512)
  }
  g.restore()
}

function dome() {
  const geometry = new T.SphereGeometry(1, 144, 72, 0, Math.PI * 2, 0, Math.PI / 2)
  geometry.rotateX(Math.PI / 2)
  geometry.scale(1, 1, 0.62)
  const { position, uv } = geometry.attributes
  for (let i = 0; i < position.count; i++)
    uv.setXY(i, 0.5 + 0.5 * position.getX(i), 0.5 + 0.5 * position.getY(i))
  return geometry
}
export function createMedallion(el: HTMLCanvasElement, id: number) {
  const context = el.getContext('webgl2', { alpha: true, antialias: true })
  if (!context) throw Error('WebGL unavailable')
  const renderer = new T.WebGLRenderer({ canvas: el, context })
  renderer.setSize(1000, 510, false)
  const camera = new T.OrthographicCamera(-1.11, 1.11, 1.1322, -1.1322, 0.01, 20)
  camera.position.z = 5
  const scene = new T.Scene()
  const sun = new T.DirectionalLight(0xffefd7, 3.8)
  const fill = new T.HemisphereLight(0xd8efff, 0x765588, 0.52)
  const rim = new T.DirectionalLight(0x91ceff, 2.1)
  rim.position.set(-2, 1, -1)
  scene.add(sun, fill, rim)
  const studio = new T.Scene()
  studio.background = new T.Color(0.033, 0.048, 0.095)
  function panel(x: number, y: number, z: number, w: number, h: number, intensity: number) {
    const light = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({
        color: new T.Color(intensity, intensity * 0.94, intensity * 0.82),
        side: T.DoubleSide,
      }),
    )
    light.position.set(x, y, z)
    light.lookAt(0, 0, 0)
    studio.add(light)
  }
  panel(-3, 1, 1, 1, 4, 3.6)
  panel(3, 0, -1, 0.55, 5, 5)
  panel(0, 3, -0.6, 4, 1.6, 2.4)
  const pmrem = new T.PMREMGenerator(renderer)
  const env = pmrem.fromScene(studio, 0.01, 0.1, 18)
  scene.environment = env.texture
  pmrem.dispose()
  studio.traverse((o) => {
    if (o instanceof T.Mesh) {
      o.geometry.dispose()
      o.material.dispose()
    }
  })
  const pattern = document.createElement('canvas')
  pattern.width = pattern.height = side
  const color = new T.CanvasTexture(pattern)
  color.colorSpace = T.SRGBColorSpace
  const normal = id === 39 ? engraving() : null
  const flat = new T.MeshBasicMaterial({ map: color })
  const finish = new T.MeshPhysicalMaterial({ map: color, normalMap: normal, clearcoatRoughness: 0.1 })
  const piece = new T.Mesh<T.BufferGeometry, T.Material>(dome(), finish)
  scene.add(piece)
  const pixel = new Uint8Array(4)
  const draw = (values: number[]) => {
    const [amount, angle, third] = values
    paint(pattern, id, id === 35 ? amount : 202, id === 35 ? third / 100 : 0)
    color.needsUpdate = true
    sun.position.set(Math.sin((angle * Math.PI) / 180), 0.52, Math.cos((angle * Math.PI) / 180))
    renderer.setScissorTest(true)
    const valuesAtPoint: string[] = []
    for (const k of [0, 1]) {
      const m = k ? amount : 0
      piece.material = id === 35 && !k ? flat : finish
      finish.metalness = id === 33 ? m / 100 : id === 37 ? 1 : 0
      finish.roughness = (id === 37 ? (k ? amount : 14) : id === 33 ? third : id === 54 ? third : 45) / 100
      finish.clearcoat = id === 54 ? m / 100 : 0
      finish.normalScale.setScalar(id === 39 ? m / 50 : 0)
      piece.rotation.y = id === 39 ? (third * Math.PI) / 180 : 0
      renderer.setViewport(k * 500, 0, 500, 510)
      renderer.setScissor(k * 500, 0, 500, 510)
      renderer.render(scene, camera)
      if (id === 35) {
        context.readPixels(k * 500 + 147, 309, 1, 1, context.RGBA, context.UNSIGNED_BYTE, pixel)
        valuesAtPoint.push(
          '#' +
            Array.from(pixel.slice(0, 3))
              .map((c) => c.toString(16).padStart(2, '0'))
              .join('')
              .toUpperCase(),
        )
      }
    }
    return valuesAtPoint
  }
  return {
    draw,
    dispose() {
      piece.geometry.dispose()
      color.dispose()
      normal?.dispose()
      flat.dispose()
      finish.dispose()
      env.dispose()
      renderer.dispose()
    },
  }
}
