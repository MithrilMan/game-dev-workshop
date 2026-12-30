import * as T from 'three'
import { glow, mesh, plane, rand, sphere, stick, tau, texture, v, type Holder } from './kit'
import { noise } from './noise'

function night() {
  return texture((c) => {
    const sky = c.createLinearGradient(0, 0, 0, 512)
    sky.addColorStop(0, '#130e39')
    sky.addColorStop(0.46, '#2555a4')
    sky.addColorStop(0.82, '#e87497')
    c.fillStyle = sky
    c.fillRect(0, 0, 512, 512)
    for (let i = 0; i < 200; i++) {
      const x = 512 * rand(i + 0.35),
        y = 352 * rand(i + 0.9),
        r = rand(i + 0.62)
      c.fillStyle = '#e2faff'
      c.beginPath()
      c.arc(x, y, 0.4 + r * 1.35, 0, tau)
      c.fill()
      if (r > 0.93) {
        c.fillRect(x - 6, y - 0.7, 12, 1.4)
        c.fillRect(x - 0.65, y - 6, 1.3, 12)
      }
    }
    const halo = c.createRadialGradient(252, 255, 42, 252, 255, 156)
    halo.addColorStop(0, '#72ffff')
    halo.addColorStop(1, '#44dcff00')
    c.fillStyle = halo
    c.fillRect(0, 0, 512, 512)
    c.fillStyle = '#ecffff'
    c.beginPath()
    c.arc(252, 255, 58, 0, tau)
    c.fill()
    for (const [i, tone] of ['#4f548f', '#302b65', '#14183d'].entries()) {
      c.fillStyle = tone
      c.beginPath()
      c.moveTo(0, 512)
      for (let j = 0; j <= 32; j++) {
        const d = Math.sin(j * 0.5 + i)
        c.lineTo(j * 16, 330 + 44 * i + d * 23 + rand(j + i * 1.12) * 22 - Math.abs(j - 16) * 4)
      }
      c.lineTo(512, 512)
      c.fill()
    }
    c.fillStyle = '#0c112d'
    for (let i = 0; i < 52; i++) {
      const x = i * 10,
        y = 404 + rand(i + 0.2) * 57
      c.fillRect(x, y, 12, 512 - y)
      if (i % 6 === 1) {
        c.fillRect(x, y - 38, 14, 54)
        c.beginPath()
        c.moveTo(x - 3, y - 36)
        c.lineTo(x + 7, y - 59)
        c.lineTo(x + 17, y - 36)
        c.fill()
        c.fillStyle = '#ffba83'
        c.fillRect(x + 5, y - 30, 4, 11)
        c.fillStyle = '#0c112d'
      }
    }
    c.strokeStyle = '#685582'
    c.lineWidth = 7
    c.strokeRect(4, 4, 504, 504)
    c.strokeStyle = '#e3b887'
    c.lineWidth = 2
    c.strokeRect(12, 12, 488, 488)
  })
}

function embroidery() {
  return texture((c) => {
    c.fillStyle = '#502581'
    c.fillRect(0, 0, 512, 512)
    c.strokeStyle = '#c694d9'
    for (let i = 0; i < 12; i++) {
      c.lineWidth = 1.5
      c.save()
      c.translate(256, 249)
      c.rotate((i * tau) / 12)
      c.beginPath()
      c.moveTo(0, 116)
      c.lineTo(0, 176)
      c.stroke()
      c.translate(0, 188)
      c.rotate(tau / 8)
      c.fillStyle = '#efb277'
      c.fillRect(-6, -6, 12, 12)
      c.restore()
    }
    c.strokeStyle = '#f0ba77'
    for (const r of [78, 101, 110, 156]) {
      c.lineWidth = r === 101 ? 7 : 2
      c.beginPath()
      c.arc(256, 249, r, 0, tau)
      c.stroke()
    }
    c.fillStyle = '#fff0c1'
    c.beginPath()
    for (let i = 0; i < 16; i++) {
      const r = i % 2 ? 24 : i % 4 ? 56 : 90
      c.lineTo(256 + r * Math.sin((tau * i) / 16), 249 + r * Math.cos((tau * i) / 16))
    }
    c.fill()
    c.strokeStyle = '#eeba7f'
    c.lineWidth = 6
    c.strokeRect(13, 13, 486, 486)
    c.lineWidth = 2
    c.strokeRect(35, 35, 442, 442)
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 20; j++) {
        c.save()
        c.translate(28 + j * 24, 24)
        c.rotate(tau / 8)
        c.fillRect(-4, -4, 8, 8)
        c.restore()
      }
      c.translate(512, 0)
      c.rotate(tau / 4)
    }
  })
}

const fragmentShader =
  noise +
  `
  varying vec2 cloth;
  varying float light;
  uniform bool showMask;
  uniform sampler2D silk;
  uniform float cutoff, band;
  void main(){
    float h=clamp(.05+.9*cloth.y+.78*(fbm(cloth*4.6+vec2(2.,1.))-.5),.004,.996);
    if(showMask){
      gl_FragColor=vec4(vec3(h),1.);
      return;
    }
    if(h<cutoff)discard;
    vec3 dye=texture2D(silk,cloth).rgb*light;
    float margin=h-cutoff;
    if(cutoff>0. && margin<band)
      dye=mix(vec3(1.,.092,.005),vec3(1.,.98,.45),pow(1.-margin/band,2.));
    gl_FragColor=vec4(dye,1.);
    #include <colorspace_fragment>
  }`

export function veil(root: Holder) {
  const cloth = new T.PlaneGeometry(2.44, 2.56, 88, 24)
  const pos = cloth.getAttribute('position')
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i)
    pos.setZ(i, 0.09 * Math.sin(x * 11 + y * 0.48) + 0.032 * Math.cos(x * 7))
    pos.setY(i, y - (1.28 - y) * 0.036 * Math.cos(x * 4.6))
  }
  cloth.computeVertexNormals()
  const cutoff = { value: 0 },
    band = { value: 0 },
    silk = { value: embroidery() }
  const backdrop = new T.MeshBasicMaterial({ map: night(), side: T.DoubleSide })
  for (const x of [-1.57, 1.57]) {
    plane(root, v(x, 0, -0.34), 2.72, 2.86, backdrop)
    stick(root, v(x - 1.36, 1.305, 0.08), v(x + 1.36, 1.305, 0.08), 0.035, 0xbb865b)
    for (const side of [-1, 1]) sphere(root, v(x + 1.37 * side, 1.305, 0.08), 0.082, glow(0xf8c37e))
    mesh(
      root,
      cloth,
      v(x),
      new T.ShaderMaterial({
        uniforms: { showMask: { value: x < 0 }, cutoff, band, silk },
        side: T.DoubleSide,
        vertexShader: `
        varying vec2 cloth;
        varying float light;
        void main(){
          cloth=uv;
          light=.34+1.2*max(0.,dot(normal,normalize(vec3(-.72,.1,1.))));
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
        fragmentShader,
      }),
    )
  }
  return (a: number, b: number) => {
    cutoff.value = a / 100
    band.value = b / 100
    if (!a) return 'Curtain intact · no rim'
    if (a === 100) return 'Curtain gone · window uncovered'
    return a + b >= 100
      ? 'Hide values below ' + a + '% · all remaining cloth glows'
      : 'Hide values below ' + a + '% · glow ends at ' + (a + b) + '%'
  }
}
