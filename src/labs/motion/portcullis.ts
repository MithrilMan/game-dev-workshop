import * as T from 'three'
import { cuboid, glow, group, mesh, plane, rand, ring, sphere, stick, texture, v, type Holder } from './kit'
import { order } from '../../illustrations/order'

function outpost() {
  return texture((c) => {
    const fog = c.createLinearGradient(0, 0, 0, 460)
    fog.addColorStop(0, '#2d275c')
    fog.addColorStop(0.52, '#d26975')
    fog.addColorStop(0.91, '#ffc794')
    c.fillStyle = fog
    c.fillRect(0, 0, 512, 512)
    for (let i = 0; i < 60; i++) {
      c.fillStyle = '#ffe2ad9e'
      c.fillRect(rand(0.101 * i) * 512, rand(0.711 * i) * 162, 2, 2)
    }
    c.beginPath()
    c.arc(394, 110, 60, 0, Math.PI * 2)
    c.fillStyle = '#ffeca1'
    c.fill()
    for (const [i, tint] of ['#965069', '#5a3655', '#291e39'].entries()) {
      c.fillStyle = tint
      c.beginPath()
      c.moveTo(0, 512)
      for (let j = 0; j <= 32; j++)
        c.lineTo(j * 16, 201 + i * 70 + 64 * Math.sin(j * 0.33 + i) + rand(0.431 * j + i) * 50)
      c.lineTo(512, 512)
      c.fill()
    }
    c.fillStyle = '#2c1e39'
    for (let i = 0; i < 21; i++) {
      const x = 22 * i - 4,
        base = 422 + 16 * rand(i)
      c.beginPath()
      c.moveTo(x - 25, base)
      c.lineTo(x, base - 85 - 97 * rand(i + 0.46))
      c.lineTo(x + 25, base)
      c.fill()
    }
    c.fillStyle = '#241631'
    c.fillRect(0, 426, 512, 86)
    for (let i = 0; i < 4; i++) {
      c.fillStyle = '#724652'
      c.fillRect(0, 429 + i * 27, 512, 3)
    }
    c.fillStyle = '#141533'
    c.beginPath()
    c.ellipse(253, 465, 145, 20, 0, 0, 2 * Math.PI)
    c.fill()
  })
}

function sentinel(parent: Holder) {
  const red = 0xc32036,
    steel = 0x516480,
    dark = 0x151932,
    brass = 0xffad39
  const body = group(parent, v(-0.05, -0.1, 0.04))
  stick(body, v(-0.72, -1.11, 0.13), v(-0.72, 0.81, 0.13), 0.044, 0x542a22)
  for (const height of [-0.36, -0.18, 0.59, 0.65])
    sphere(body, v(-0.72, height, 0.13), 0.073, brass).scale.y = 0.62
  mesh(body, new T.OctahedronGeometry(0.15), v(-0.72, 0.86, 0.13), 0xd6d6ee).scale.y = 1.94
  stick(body, v(0, -0.8, -0.08), v(0, 0.15, -0.08), 0.74, red, 0.34).scale.z = 0.33
  for (const s of [-1, 1]) {
    cuboid(body, v(0.25 * s, -0.865, 0.09), 0.3, 0.42, 0.31, steel)
    cuboid(body, v(0.25 * s, -1.05, 0.17), 0.36, 0.16, 0.44, dark)
    sphere(body, v(0.45 * s, -0.06, 0.02), 0.243, brass).scale.y = 0.72
    sphere(body, v(s < 0 ? -0.69 : 0.57, -0.291, 0.17), 0.14, dark)
    stick(body, v(0.44 * s, -0.09, 0.04), v(0.65 * s, -0.31, 0.1), 0.115, steel)
  }
  stick(body, v(0, -0.735, 0.02), v(0, 0, 0.02), 0.43, red, 0.37)
  stick(body, v(0, -0.51, 0.02), v(0, -0.39, 0.02), 0.43, dark)
  cuboid(body, v(0, -0.45, 0.46), 0.18, 0.14, 0.037, brass)
  sphere(body, v(0, 0.32, 0), 0.442, steel)
  sphere(body, v(0, 0.283, 0.08), 0.401, dark).scale.set(0.98, 0.77, 1)
  ring(body, v(0, 0.29, 0.26), 0.358, 0.05, brass).scale.y = 0.85
  for (const s of [-1, 1]) sphere(body, v(0.139 * s, 0.299, 0.455), 0.054, glow(0xffee8e)).scale.y = 1.54
  cuboid(body, v(0, 0.615, 0.34), 0.75, 0.085, 0.097, brass)
  cuboid(body, v(0, 0.57, 0.373), 0.086, 0.26, 0.115, brass)
  sphere(body, v(0, 0.84, 0), 0.172, red).scale.y = 1.47
  sphere(body, v(0.14, 0.945, 0), 0.165, red).scale.x = 1.45
  sphere(body, v(0, 0.718, 0.01), 0.11, brass)
  stick(body, v(0, -0.108, 0.06), v(0, 0.023, 0.06), 0.44, red)
  const shield = group(body, v(0.51, -0.338, 0.49))
  mesh(shield, new T.CylinderGeometry(0.456, 0.457, 0.12, 32), v(), brass).rotation.x = Math.PI / 2
  mesh(shield, new T.CircleGeometry(0.376, 36), v(0, 0, 0.062), glow(0xbc1932))
  for (let i = 0; i < 12; i++) {
    const a = (2 * Math.PI * i) / 12
    sphere(shield, v(0.414 * Math.sin(a), 0.414 * Math.cos(a), 0.064), 0.029, dark)
  }
  cuboid(shield, v(0, 0, 0.077), 0.29, 0.29, 0.025, glow(0xffe6a3)).rotation.z = Math.PI / 4
  sphere(shield, v(0, 0, 0.112), 0.087, steel)
}

export function portcullis(root: Holder) {
  const blue = 0x2367ce
  const blend = new T.MeshBasicMaterial({
    color: blue,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
  })
  const cells = new T.ShaderMaterial({
    uniforms: { count: { value: 0 }, cell: { value: 1 }, tint: { value: new T.Color(blue) } },
    side: T.DoubleSide,
    vertexShader: 'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `
      uniform int count;
      uniform float cell;
      uniform vec3 tint;
      const int rank[16]=int[16](${order.join(',')});
      void main(){
        ivec2 p=ivec2(mod(floor(gl_FragCoord.xy/cell),4.));
        if(rank[p.x+4*p.y]>=count) discard;
        gl_FragColor=vec4(tint,1.);
        #include <colorspace_fragment>
      }`,
  })
  const background = new T.MeshBasicMaterial({ map: outpost() })
  for (const side of [-1, 1]) {
    const panel = group(root, v(1.603 * side, -0.17))
    plane(panel, v(0, 0, -0.29), 2.95, 2.77, background)
    sentinel(panel)
    plane(panel, v(0, 0, 0.877), 2.95, 2.77, side < 0 ? blend : cells)
    for (const x of [-1.486, 1.486]) {
      cuboid(panel, v(x, 0, 0.88), 0.044, 2.78, 0.045, glow(0x74deff))
      for (const y of [-1.33, 1.33]) cuboid(panel, v(x, y, 0.88), 0.085, 0.129, 0.072, 0xe39c49)
    }
    const label = texture(
      (c) => {
        c.fillStyle = '#101829'
        c.fillRect(0, 0, 512, 64)
        c.fillStyle = '#e7eaff'
        c.font = 'bold 47px sans-serif'
        c.textAlign = 'center'
        c.fillText(side < 0 ? 'Alpha blend' : 'Dithered', 256, 50)
      },
      512,
      64,
    )
    plane(panel, v(0, 1.59, 0.88), 2.82, 0.35, new T.MeshBasicMaterial({ map: label }))
  }
  return (a: number, b: number) => {
    const count = Math.round((16 * a) / 100)
    blend.opacity = a / 100
    cells.uniforms.count.value = count
    cells.uniforms.cell.value = b
    return 'Blend ' + a + '% · Dither ' + count + ' of 16 cells blue'
  }
}
