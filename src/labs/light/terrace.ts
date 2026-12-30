import * as T from 'three'
import { block, random } from '../../worlds/primitives'

// The measured tile is at (0.6, 0, 0). The slab slides left from the side wall.
// Only these two boxes block skylight. Negative distances clamp to zero for visibility.
const wall = 2.5
const headroom = 1.55
const halfDepth = 1.42
const sampleX = 0.6
const directions = [new T.Vector3(0, 1, 0)]
for (const n of [8, 16]) {
  const r = n === 8 ? Math.sqrt(5 / 25) : Math.sqrt(17 / 25)
  for (let i = 0; i < n; i++) {
    const a = (2 * Math.PI * i) / n
    directions.push(new T.Vector3(r * Math.cos(a), Math.sqrt(1 - r * r), r * Math.sin(a)))
  }
}

function gap(x: number, y: number, z: number, lip: number) {
  const side = Math.max(0, Math.abs(z) - halfDepth)
  const dx = Math.max(0, wall - x, x - 2.95)
  const dy = Math.max(0, y - headroom)
  const sx = Math.max(0, lip - x, x - 2.95)
  const sy = Math.max(0, headroom - y, y - headroom - 0.28)
  return Math.sqrt(side * side + Math.min(dx * dx + dy * dy, sx * sx + sy * sy))
}

function sky(x: number, z: number, lip: number, slope: number, record?: number[]) {
  let total = 0
  for (let i = 0; i < directions.length; i++) {
    const d = directions[i]
    let t = 0.04,
      clear = 1
    for (let k = 0; k < 16 && t < 6; k++) {
      const delta = gap(x + t * d.x, t * d.y, z + t * d.z, lip)
      if (delta < 0.003) {
        clear = 0
        break
      }
      clear = Math.min(clear, delta / (slope * t))
      t += delta
    }
    if (record) record[i] = clear
    total += clear
  }
  return total / directions.length
}

function paint(width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  return { c: canvas.getContext('2d')!, map }
}

function vista() {
  const { c, map } = paint(1024, 512)
  const sky = c.createLinearGradient(0, 0, 0, 400)
  sky.addColorStop(0, '#5271b9')
  sky.addColorStop(0.58, '#b1dae6')
  sky.addColorStop(1, '#ffdea4')
  c.fillStyle = sky
  c.fillRect(0, 0, 1024, 512)
  for (let i = 0; i < 36; i++) {
    c.fillStyle = '#fffbec44'
    c.beginPath()
    c.ellipse(
      1024 * random(i + 0.12),
      55 + random(i + 0.17) * 140,
      15 + random(i + 0.28) * 140,
      random(i + 0.67) * 9 + 2,
      0,
      0,
      Math.PI * 2,
    )
    c.fill()
  }
  for (const [i, color] of ['#90a9cc', '#687d9c', '#385571'].entries()) {
    c.beginPath()
    c.moveTo(0, 512)
    for (let j = 0; j <= 96; j++) {
      const y =
        232 + 52 * i + Math.sin(j * 0.16 + i * 3) * 38 + Math.sin(j * 0.48 + i) * 23 + random(i + j) * 25
      c.lineTo(j * 11, y)
    }
    c.lineTo(1024, 512)
    c.fillStyle = color
    c.fill()
  }
  for (let i = 0; i < 5; i++) {
    const x = 352 + random(i + 0.11) * 170,
      y = 90 + random(2 + i * 0.15) * 70
    c.strokeStyle = '#465782'
    c.lineWidth = 2
    c.beginPath()
    c.moveTo(x - 9, y)
    c.quadraticCurveTo(x - 3, y, x, y + 5)
    c.quadraticCurveTo(x + 2, y - 2, x + 10, y - 4)
    c.stroke()
  }
  return map
}

function terraceFloor() {
  const { c, map } = paint(960, 512)
  for (let i = 0; i < 15; i++)
    for (let j = 0; j < 8; j++) {
      const n = i * 8 + j
      c.fillStyle = '#685c5c'
      c.fillRect(64 * i, 64 * j, 64, 64)
      c.fillStyle = 'hsl(35 43% ' + (73 + 9 * random(n)) + '%)'
      c.fillRect(64 * i + 1, 64 * j + 1, 62, 62)
      for (let k = 0; k < 55; k++) {
        c.fillStyle = k % 2 ? '#ffffff49' : '#72423627'
        c.fillRect(64 * i + random(n * 17 + k * 0.8) * 60, 64 * j + random(n * 23 + k * 0.4) * 60, 4, 2)
      }
    }
  // A single limestone inlay spans the joints below the marker.
  c.fillStyle = '#876754'
  c.beginPath()
  c.arc(576, 256, 51, 0, Math.PI * 2)
  c.fill()
  c.fillStyle = '#f6d69d'
  c.beginPath()
  c.arc(576, 256, 48, 0, Math.PI * 2)
  c.fill()
  const geo = new T.PlaneGeometry(6, 3.2, 60, 32).rotateX(-Math.PI / 2)
  const colors = new T.BufferAttribute(new Float32Array(geo.attributes.position.count * 3), 3)
  geo.setAttribute('color', colors)
  const mesh = new T.Mesh(geo, new T.MeshBasicMaterial({ map, vertexColors: true }))
  return {
    mesh,
    shade(lip: number, slope: number) {
      const pts = geo.attributes.position
      for (let i = 0; i < pts.count; i++) {
        const f = sky(pts.getX(i), pts.getZ(i), lip, slope)
        colors.setXYZ(i, 0.038 + f, 0.05 + f, 0.084 + f)
      }
      colors.needsUpdate = true
    },
  }
}

function skyDial(root: T.Group) {
  const { map, c } = paint(384, 384)
  const tile = new T.Mesh(new T.PlaneGeometry(1.7, 1.7), new T.MeshBasicMaterial({ map, transparent: true }))
  tile.position.set(-2.31, 0.63, 0)
  root.add(tile)
  return (samples: number[]) => {
    c.clearRect(0, 0, 384, 384)
    c.fillStyle = '#10213af7'
    c.beginPath()
    c.roundRect(0, 0, 384, 384, 30)
    c.fill()
    c.fillStyle = '#f6ffff'
    c.font = 'bold 39px sans-serif'
    c.textAlign = 'center'
    c.fillText('Sky at the ring', 192, 50)
    c.strokeStyle = '#758fa5'
    c.lineWidth = 3
    c.beginPath()
    c.arc(192, 215, 151, 0, Math.PI * 2)
    c.stroke()
    directions.forEach(({ x, z }, i) => {
      const u = 192 + 147 * x,
        v = 215 + 147 * z
      const r = i === 0 ? 24 : 19
      c.strokeStyle = i === 0 ? '#ffbf43' : '#869ab3'
      c.lineWidth = i === 0 ? 6 : 2
      c.beginPath()
      c.arc(u, v, r, 0, Math.PI * 2)
      c.stroke()
      const a = samples[i]
      if (a > 0) {
        c.beginPath()
        c.fillStyle = '#79f9fe'
        c.arc(u, v, (r - 3) * Math.sqrt(a), 0, Math.PI * 2)
        c.fill()
      }
    })
    map.needsUpdate = true
  }
}

function tileRoof(roof: T.Group) {
  const { c, map } = paint(256, 768)
  for (let i = 0; i < 12; i++) {
    for (let j = -1; j < 4; j++) {
      const x = j * 64 + (i % 2) * 32,
        y = 64 * i
      const color = c.createLinearGradient(x, y, x + 64, y)
      color.addColorStop(0, '#1b3853')
      color.addColorStop(0.12, '#27586a')
      color.addColorStop(0.42, '#438a90')
      color.addColorStop(0.56, '#86b4a8')
      color.addColorStop(0.8, '#3c7b84')
      color.addColorStop(1, '#1c3747')
      c.fillStyle = color
      c.fillRect(x, y, 64, 64)
      c.fillStyle = '#153040'
      c.fillRect(x, y + 58, 64, 6)
      c.fillStyle = '#85b1a7'
      c.fillRect(x, y + 52, 64, 6)
    }
  }
  map.wrapS = T.RepeatWrapping
  const tiles = new T.Mesh(new T.PlaneGeometry(1, 2.84), new T.MeshBasicMaterial({ map }))
  tiles.position.set(-0.5, 0.281, 0)
  tiles.rotation.x = -Math.PI / 2
  roof.add(tiles)
  block(roof, 1, 0.28, 2 * halfDepth, -0.5, 0.14, 0, 0x243b53)
  for (const y of [0.037, 0.237]) block(roof, 1.005, 0.028, 2.86, -0.501, y, 0, 0xd78c47)
  const trim = new T.Group()
  roof.add(trim)
  const fittings = Array.from({ length: 15 }, (_, i) => {
    const m = block(trim, 0.09, 0.09, 0.034, -(i + 0.5) * 0.255, 0.135, 1.43, 0xf5b758)
    m.rotation.z = Math.PI / 4
    return m
  })
  return (length: number) => {
    roof.scale.x = length
    trim.scale.x = 1 / length
    map.repeat.x = length
    fittings.forEach((stone, i) => {
      stone.visible = (i + 0.5) * 0.255 < length
    })
  }
}

export function terrace(root: T.Group) {
  const scene = new T.Group()
  root.add(scene)
  scene.rotation.x = 0.39
  scene.position.y = -0.83
  const back = new T.Mesh(new T.PlaneGeometry(6.5, 3.23), new T.MeshBasicMaterial({ map: vista() }))
  back.position.z = -2.2
  root.add(back)
  const floor = terraceFloor()
  scene.add(floor.mesh)
  block(scene, 6, 0.16, 3.2, 0, -0.09, 0, 0x897064)
  block(scene, 0.45, headroom, 2 * halfDepth, 2.725, headroom / 2, 0, 0x7d685e)
  const roof = new T.Group()
  roof.position.set(2.95, headroom, 0)
  scene.add(roof)
  const extend = tileRoof(roof)
  for (let i = 0; i < 7; i++) {
    const z = (i - 3) * 0.4
    block(scene, 0.46, 0.12, 0.394, 2.723, 0.06, z, 0x59474b)
    block(scene, 0.46, 0.12, 0.394, 2.723, 1.49, z, 0xc89662)
  }
  for (const z of [-1.4, 1.4]) {
    for (let j = 0; j < 5; j++) block(scene, 0.44, 0.288, 0.09, 2.725, 0.16 + 0.31 * j, z, 0xab8063)
    block(scene, 0.55, 0.14, 0.18, 2.725, 1.48, z, 0xefaa58)
  }
  for (const x of [2.54, 2.91]) {
    block(scene, 0.053, 1.38, 0.14, x, 0.71, 1.428, 0x533744)
    block(scene, 0.073, 0.12, 0.16, x, 0.15, 1.44, 0xd79951)
    block(scene, 0.073, 0.12, 0.16, x, 1.36, 1.44, 0xd79951)
  }
  for (const y of [0.49, 0.77, 1.05])
    block(scene, 0.105, 0.105, 0.025, 2.725, y, 1.48, 0x643e47).rotation.z = Math.PI / 4
  for (const [radius, color] of [
    [0.265, 0x231835],
    [0.238, 0xffb338],
  ]) {
    const ring = new T.Mesh(
      new T.RingGeometry(radius - 0.045, radius, 64),
      new T.MeshBasicMaterial({ color }),
    )
    ring.rotation.x = -Math.PI / 2
    ring.position.set(sampleX, 0.01 + (radius < 0.24 ? 0.006 : 0), 0)
    scene.add(ring)
  }
  const dial = skyDial(root)
  return (width: number, radius: number) => {
    const lip = wall - width * 0.01
    const slope = radius / 200
    extend(2.95 - lip)
    floor.shade(lip, slope)
    const samples: number[] = []
    const open = sky(sampleX, 0, lip, slope, samples)
    dial(samples)
    return 'Estimated sky light at the ring · ' + Math.round(open * 100) + '% of open sky'
  }
}
