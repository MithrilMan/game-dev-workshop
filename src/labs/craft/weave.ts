import * as T from 'three'

// One crest across the whole banner. All the smaller features belong to the separate tile.
function crest() {
  const page = document.createElement('canvas')
  page.width = 448
  page.height = 512
  const ink = page.getContext('2d')!
  ink.fillStyle = '#622998'
  ink.fillRect(0, 0, 448, 512)
  ink.translate(224, 246)
  const gold = '#ffbd60'
  ink.strokeStyle = gold
  ink.fillStyle = gold
  for (const inset of [15, 29]) {
    ink.lineWidth = inset === 15 ? 8 : 3
    ink.strokeRect(-224 + inset, -246 + inset, 448 - 2 * inset, 512 - 2 * inset)
  }
  for (const y of [-178, 178]) {
    ink.beginPath()
    ink.moveTo(0, y - 18)
    ink.lineTo(12, y)
    ink.lineTo(0, y + 18)
    ink.lineTo(-12, y)
    ink.closePath()
    ink.fill()
    for (const x of [-1, 1]) ink.fillRect(x * 26, y - 3, x * 125, 6)
  }
  for (let i = 0; i < 12; i++) {
    ink.rotate(Math.PI / 6)
    ink.beginPath()
    ink.moveTo(-21, -97)
    ink.quadraticCurveTo(-4, -114, 0, i % 2 ? -151 : -132)
    ink.quadraticCurveTo(4, -114, 21, -97)
    ink.quadraticCurveTo(0, -86, -21, -97)
    ink.fill()
  }
  ink.lineWidth = 7
  ink.beginPath()
  ink.arc(0, 0, 78, 0, 2 * Math.PI)
  ink.stroke()
  ink.beginPath()
  ink.arc(0, 0, 61, 0, 2 * Math.PI)
  ink.fill()
  const print = new T.CanvasTexture(page)
  print.colorSpace = T.SRGBColorSpace
  return print
}

// Two strands across and two down form the smallest repeat of a plain weave.
// Center the tile on half gray so its average multiplier stays close to one.
function weave() {
  const size = 64
  const values = new Float32Array(size ** 2)
  let sum = 0
  for (let i = 0; i < values.length; i++) {
    const u = (((i % size) + 0.5) * 2) / size
    const v = ((Math.floor(i / size) + 0.5) * 2) / size
    const [across, along] = Math.floor(u) === Math.floor(v) ? [u % 1, v % 1] : [v % 1, u % 1]
    const strand = (across - 0.5) * 2
    const crown = Math.sqrt(Math.max(0, 1 - strand * strand))
    const twist = 0.105 * Math.sin((across * 5 + along) * Math.PI * 2)
    const light = (crown + strand * 0.1 + twist) * (0.91 + 0.09 * Math.sin(Math.PI * along))
    values[i] = light
    sum += light
  }
  const bytes = Uint8Array.from(values, (t) =>
    Math.round(255 * Math.max(0, Math.min(1, 0.5 + 0.73 * (t - sum / values.length)))),
  )
  const tile = new T.DataTexture(bytes, size, size, T.RedFormat)
  tile.wrapS = tile.wrapT = T.RepeatWrapping
  tile.magFilter = T.LinearFilter
  tile.minFilter = T.LinearMipmapLinearFilter
  tile.generateMipmaps = true
  tile.needsUpdate = true
  return tile
}

export function bannersWithWeave(root: T.Group) {
  const fabric = new T.PlaneGeometry(2.45, 2.8, 96, 24)
  const pos = fabric.getAttribute('position')
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i)
    pos.setZ(i, 0.085 * Math.sin(7 * x + y * 0.22) + 0.04 * Math.sin(4 * x - 1))
    pos.setY(i, y - 0.11 * (1 - Math.pow(x / 1.225, 2)) + 0.05)
  }
  fabric.computeVertexNormals()
  const motif = { value: crest() },
    detail = { value: weave() }
  const strength = { value: 0 },
    repeats = { value: 0 }
  const brass = new T.MeshStandardMaterial({ color: 0xc5934a, metalness: 0.4, roughness: 0.5 })
  const rod = new T.CylinderGeometry(0.036, 0.036, 2.7, 14).rotateZ(Math.PI / 2)
  const end = new T.SphereGeometry(0.072, 12, 8)
  for (const x of [-1.47, 1.47]) {
    const bar = new T.Mesh(rod, brass)
    bar.position.set(x, 1.45, -0.04)
    root.add(bar)
    for (const direction of [-1, 1]) {
      const ball = new T.Mesh(end, brass)
      ball.position.set(x + 1.35 * direction, 1.45, -0.04)
      root.add(ball)
    }
    const paint = new T.ShaderMaterial({
      side: T.DoubleSide,
      uniforms: { motif, detail, strength: x < 0 ? { value: 0 } : strength, repeats },
      vertexShader: `
        varying vec2 coord;
        varying float light;
        void main(){
          coord=uv;
          light=.42+.52*max(0.,dot(normal,normalize(vec3(-.84,.1,.78))));
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader: `
        uniform sampler2D motif,detail;
        uniform float strength,repeats;
        varying vec2 coord;
        varying float light;
        void main(){
          vec3 dye=texture2D(motif,coord).rgb;
          float thread=texture2D(detail,coord*vec2(.875,1.)*repeats).r;
          gl_FragColor=vec4(dye*light*mix(1.,2.*thread,strength),1.);
          #include <colorspace_fragment>
        }`,
    })
    const banner = new T.Mesh(fabric, paint)
    banner.position.x = x
    root.add(banner)
  }
  return (a: number, b: number) => {
    strength.value = a / 100
    repeats.value = b
    return a === 0
      ? 'Same print on both banners · Weave off'
      : 'Right banner · ' + b + ' tiles from top to bottom'
  }
}
