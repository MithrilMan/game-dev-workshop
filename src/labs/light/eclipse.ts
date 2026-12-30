import * as T from 'three'
import { ball, bar, guide, shape, type Point } from './kit'

const length = 5.1,
  radius = 0.5,
  lampRadius = 0.56
const limit = 160,
  tolerance = 0.0004
// Trace the center of the star on the CPU for the cutaway. The wall shader
// repeats this for each fragment. Width grows with distance from the wall.
function path(h: number, lampY: number) {
  const end = Math.hypot(length, lampY)
  const dx = length / end,
    dy = lampY / end
  const steps: number[] = []
  let t = 0,
    light = 1
  for (let i = 0; i < limit && t < end; i++) {
    const gap = Math.hypot(t * dx - length / 2, t * dy - h) - radius
    if (gap < tolerance) return { t, end, steps, light: 0, dx, dy, hit: true }
    if (t > 0) light = Math.min(light, (gap * end) / (lampRadius * t))
    t = Math.min(t + gap, end)
    steps.push(t)
  }
  return { t, end, steps, light, dx, dy, hit: false }
}

function sunDisk() {
  const c = document.createElement('canvas')
  c.width = c.height = 768
  const ctx = c.getContext('2d')!
  ctx.fillStyle = '#2d1f39'
  ctx.fillRect(0, 0, 768, 768)
  ctx.translate(384, 384)
  ctx.strokeStyle = '#c58846'
  ctx.lineWidth = 5
  ctx.strokeRect(-364, -364, 728, 728)
  ctx.strokeRect(-347, -347, 694, 694)
  for (let i = 0; i < 4; i++) {
    ctx.rotate(Math.PI / 2)
    ctx.fillStyle = '#6fb8b8'
    ctx.beginPath()
    ctx.moveTo(-333, -333)
    ctx.lineTo(-110, -333)
    ctx.quadraticCurveTo(-255, -260, -333, -110)
    ctx.fill()
    ctx.fillStyle = '#db9d63'
    ctx.beginPath()
    ctx.arc(-288, -288, 21, 0, Math.PI * 2)
    ctx.fill()
  }
  const clay = ctx.createRadialGradient(0, 0, 60, 0, 0, 334)
  clay.addColorStop(0, '#ffecb3')
  clay.addColorStop(0.64, '#e1a25b')
  clay.addColorStop(1, '#994e39')
  ctx.beginPath()
  ctx.arc(0, 0, 329, 0, Math.PI * 2)
  ctx.fillStyle = clay
  ctx.fill()
  ctx.strokeStyle = '#70342a'
  for (const r of [130, 144, 236, 278, 313, 327]) {
    ctx.beginPath()
    ctx.arc(0, 0, r, 0, Math.PI * 2)
    ctx.stroke()
  }
  for (let i = 0; i < 24; i++) {
    ctx.rotate(Math.PI / 12)
    ctx.fillStyle = i % 3 ? '#ae6341' : '#803824'
    ctx.beginPath()
    ctx.moveTo(-15, 150)
    ctx.lineTo(0, i % 3 ? 202 : 268)
    ctx.lineTo(15, 150)
    ctx.fill()
    ctx.fillStyle = '#ffe2a5'
    ctx.beginPath()
    ctx.arc(0, 295, 9, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.fillStyle = '#773c2d'
  ctx.beginPath()
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8,
      r = i % 2 ? 54 : 120
    ctx.lineTo(r * Math.sin(a), r * Math.cos(a))
  }
  ctx.fill()
  ctx.fillStyle = '#fff9d8'
  ctx.beginPath()
  ctx.arc(0, 0, 40, 0, Math.PI * 2)
  ctx.fill()
  const map = new T.CanvasTexture(c)
  map.colorSpace = T.SRGBColorSpace
  return map
}

function mural(root: T.Group) {
  const height = { value: 0 },
    lamp = { value: 0 }
  const wall = new T.Mesh(
    new T.PlaneGeometry(3.06, 3.06),
    new T.ShaderMaterial({
      uniforms: {
        height,
        lamp,
        mosaic: { value: sunDisk() },
        sourceRadius: { value: lampRadius },
        orb: { value: radius },
        span: { value: length },
        epsilon: { value: tolerance },
      },
      vertexShader: `
      varying vec2 tile;
      void main(){
        tile=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,
      fragmentShader: `
      varying vec2 tile;
      uniform float height,lamp,sourceRadius,orb,span,epsilon;
      uniform sampler2D mosaic;
      void main(){
        vec3 start=vec3(0.,(tile.y-.5)*4.,(tile.x-.5)*4.);
        vec3 delta=vec3(span,lamp,0.)-start;
        float reach=length(delta);
        vec3 direction=delta/reach;
        vec3 center=vec3(span*.5,height,0.);
        float t=0.,light=1.;
        for(int i=0;i<${limit};i++){
          if(t>=reach)break;
          float gap=length(start+direction*t-center)-orb;
          if(gap<epsilon){light=0.;break;}
          if(t>0.)light=min(light,gap*reach/(sourceRadius*t));
          t+=gap;
        }
        vec3 base=texture2D(mosaic,tile).rgb;
        vec3 fill=vec3(.039,.052,.11);
        gl_FragColor=vec4(base*(fill+light*vec3(1.,.98,.86)),1.);
        #include <colorspace_fragment>
      }
    `,
    }),
  )
  wall.position.x = -1.64
  root.add(wall)
  return (h: number, y: number) => {
    height.value = h
    lamp.value = y
  }
}

function cutaway(root: T.Group) {
  const ox = 0.28,
    oy = -0.55,
    k = 0.535
  const spot = (x: number, y: number): Point => [ox + k * x, oy + k * y, 0]
  const end = ox + k * length
  const gold = 0xffc36b,
    clear = 0x5ef3d8,
    blocked = 0xff7160
  shape(root, new T.BoxGeometry(0.061, 4 * k, 0.068), ox - 0.04, oy, 0, 0xca854c, false)
  ball(root, spot(0, 0), 0.09, 0xfffcde, false)
  const orb = ball(root, spot(length / 2, 1.1), radius * k, 0x55afce)
  const lamp = shape(root, new T.BoxGeometry(0.1, 2 * lampRadius * k, 0.13), end, 0, 0, gold, false)
  for (const dy of [-1, 1]) {
    const cap = ball(root, [0, 0, 0], 0.07, 0xfff0a2, false)
    lamp.add(cap)
    cap.position.set(0, dy * lampRadius * k, 0)
  }
  const edges = [-1, 1].map(() => guide(root, spot(0, 0), spot(length, 0), 0xe6c6a9))
  const ray = bar(root, spot(0, 0), spot(length, 0), 0.019, clear)
  const marks = new T.InstancedMesh(
    new T.SphereGeometry(0.031, 10, 8),
    new T.MeshBasicMaterial({ color: 0xffcc79 }),
    limit,
  )
  marks.frustumCulled = false
  const transform = new T.Matrix4()
  root.add(marks)
  const halo = shape(root, new T.RingGeometry(0.19, 0.213, 48), 0, 0, 0, 0x95edf8, false)
  halo.position.z = 0.234
  return (h: number, lampY: number) => {
    const test = path(h, lampY)
    orb.position.y = oy + h * k
    lamp.position.y = oy + lampY * k
    for (const [i, edge] of edges.entries()) {
      const y = lampY + (2 * i - 1) * lampRadius
      const pos = edge.geometry.getAttribute('position')
      pos.setY(1, oy + k * y)
      pos.needsUpdate = true
      edge.computeLineDistances()
      edge.frustumCulled = false
    }
    const cut = test.t * k
    ray.position.set(ox + (cut * test.dx) / 2, oy + (cut * test.dy) / 2, 0)
    ray.scale.y = cut / (k * length)
    ray.rotation.z = Math.atan2(test.dy, test.dx) - Math.PI / 2
    const color = test.hit ? blocked : clear
    ray.material.color.setHex(color)
    halo.material.color.setHex(color)
    halo.position.x = ox + k * test.t * test.dx
    halo.position.y = oy + k * test.t * test.dy
    halo.scale.setScalar(0.51)
    marks.count = Math.max(0, test.steps.length - 1)
    for (let i = 0; i < marks.count; i++) {
      const cursor = k * test.steps[i]
      marks.setMatrixAt(i, transform.makeTranslation(ox + cursor * test.dx, oy + cursor * test.dy, 0.024))
    }
    marks.instanceMatrix.needsUpdate = true
    if (!test.hit && test.t < test.end) return 'Center trace unfinished · step limit'
    return (
      'Star · ' +
      (test.hit ? 'center blocked' : 'center clear') +
      ' · ' +
      test.steps.length +
      ' steps · ' +
      Math.round(100 * test.light) +
      '% estimated light'
    )
  }
}

export function eclipse(root: T.Group) {
  const update = mural(root)
  const track = cutaway(root)
  return (a: number, b: number) => {
    const h = a / 100,
      y = length * Math.tan((b * Math.PI) / 180)
    update(h, y)
    return track(h, y)
  }
}
