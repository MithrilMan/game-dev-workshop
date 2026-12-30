import * as T from 'three'

const half = 2.4,
  near = 0.26,
  far = 2.25
const palette = {
  red: new T.Vector3(0.84, 0.053, 0.019),
  blue: new T.Vector3(0.018, 0.24, 0.89),
}

// Irradiance at (x,y,0) from an unobstructed Lambertian rectangle in the floor.
// Integrate y*z / (pi*((u-x)^2+y^2+z^2)^2) over z, then across the sunlit width.
const wallLight = `
 uniform vec3 red,blue;
 uniform float edge, gain;
 varying vec3 light;
 varying vec2 coord;
 float span(float left,float right,float h) {
   return (atan(right/h)-atan(left/h))/h;
 }
 float transfer(float left,float right,float y) {
   float a=length(vec2(y,${near})), b=length(vec2(y,${far}));
   return .5*y*(span(left,right,a)-span(left,right,b))/3.14159265;
 }
 void main(){
   float x=position.x,y=position.y+1.12;
   float r=transfer(-2.4-x,min(0.,edge)-x,y);
   float b=transfer(-x,max(0.,edge)-x,y);
   light=vec3(.039,.042,.062)+gain*(r*red+b*blue);
   coord=uv;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`

function screen() {
  const page = document.createElement('canvas')
  page.width = 1600
  page.height = 560
  const c = page.getContext('2d')!
  c.fillStyle = '#39436b'
  c.fillRect(0, 0, page.width, page.height)
  for (let row = 0; row < 8; row++) {
    for (let col = -1; col < 10; col++) {
      c.fillStyle = ['#a2afd0', '#acb5d1', '#b2bfd2'][(row * 7 + col * 4 + 33) % 3]
      c.fillRect(col * 160 + (row % 2) * 80, 70 * row, 157, 67)
    }
  }
  const gold = '#ffd88a'
  for (const side of [-1, 1]) {
    c.save()
    c.translate(800 + side * 300, 0)
    const arch = (radius: number, tint: string) => {
      c.fillStyle = tint
      c.beginPath()
      c.arc(0, 281, radius, Math.PI, 2 * Math.PI)
      c.lineTo(radius, 555)
      c.lineTo(-radius, 555)
      c.closePath()
      c.fill()
    }
    arch(272, '#222950')
    arch(263, gold)
    arch(255, '#3f527b')
    arch(229, '#8993be')
    arch(225, '#e3e1dd')
    for (let i = 0; i < 17; i++) {
      const angle = (Math.PI * i) / 16
      c.save()
      c.translate(Math.cos(angle) * 242, 281 - Math.sin(angle) * 242)
      c.rotate(Math.PI / 4)
      c.fillStyle = gold
      c.fillRect(-6, -6, 12, 12)
      c.restore()
    }
    for (const dir of [-1, 1]) {
      c.fillStyle = '#525876'
      c.fillRect(dir * 242 - 6, 304, 12, 218)
      c.fillStyle = gold
      c.fillRect(dir * 242 - 3, 320, 6, 181)
    }
    c.translate(0, 311)
    const disc = (r: number, t: string) => {
      c.fillStyle = t
      c.beginPath()
      c.arc(0, 0, r, 0, Math.PI * 2)
      c.fill()
    }
    disc(174, '#7c7893')
    disc(165, gold)
    disc(157, '#3a4a6c')
    if (side < 0) {
      for (let j = 0; j < 12; j++) {
        c.rotate(Math.PI / 6)
        c.fillStyle = '#fff7e2'
        c.fill(new Path2D('M-13 100L0 142L13 100L0 93Z'))
      }
      disc(82, '#fff9e9')
    } else {
      c.beginPath()
      c.arc(0, 0, 123, 0, Math.PI * 2)
      c.clip()
      c.fillStyle = '#fff9e9'
      c.fillRect(-130, -130, 260, 260)
      c.translate(47, -26)
      disc(102, '#3a4a6c')
      c.fillStyle = gold
      c.fill(new Path2D('M9 -53L19 -15L51 -3L19 6L9 46L-1 6L-32 -3L-1 -15Z'))
    }
    c.restore()
  }
  for (const x of [100, 800, 1500]) {
    for (const [w, t] of [
      [120, '#383850'],
      [97, '#cfbca3'],
      [73, '#786770'],
      [63, '#b3a5a0'],
      [22, '#ffcb71'],
    ] as const) {
      c.fillStyle = t
      c.fillRect(x - w / 2, 0, w, 560)
    }
    for (const y of [0, 76, 500, 532]) {
      c.fillStyle = '#614353'
      c.fillRect(x - 72, y, 144, 31)
      c.fillStyle = gold
      c.fillRect(x - 72, y, 144, 9)
    }
  }
  const map = new T.CanvasTexture(page)
  map.colorSpace = T.SRGBColorSpace
  return map
}

export function gallery(root: T.Group) {
  const room = new T.Group()
  root.add(room)
  room.rotation.x = 0.52
  room.position.y = -0.37
  const edge = { value: 0 },
    gain = { value: 1 }
  const colors = { red: { value: palette.red }, blue: { value: palette.blue } }
  const wall = new T.Mesh(
    new T.PlaneGeometry(6.4, 2.24, 160, 56),
    new T.ShaderMaterial({
      uniforms: { ...colors, edge, gain, stone: { value: screen() } },
      vertexShader: wallLight,
      fragmentShader: `
    varying vec3 light;
    varying vec2 coord;
    uniform sampler2D stone;
    void main(){
      gl_FragColor=vec4(texture2D(stone,coord).rgb*light,1.);
      #include <colorspace_fragment>
    }`,
    }),
  )
  wall.position.y = 1.12
  const floor = new T.Mesh(
    new T.PlaneGeometry(6.4, 2.5),
    new T.ShaderMaterial({
      uniforms: { ...colors, edge },
      vertexShader: `
    varying vec2 pos;
    void main(){
      pos=vec2(position.x,1.25-position.y);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
      fragmentShader: `
    varying vec2 pos;
    uniform vec3 red,blue;
    uniform float edge;
    void main(){
      float x=abs(pos.x),z=pos.y;
      vec2 cell=abs(fract(pos*vec2(1.7,2.6))-.5);
      vec3 color=mix(vec3(.057,.062,.105),vec3(.017),step(.49,max(cell.x,cell.y)));
      float border=min(2.4-x,min(z-${near},${far}-z));
      if(x<2.4 && z>${near} && z<${far}){
        vec3 cloth=pos.x<0.?red:blue;
        float weave=.98+.02*sin(z*180.)*sin(x*144.);
        color=cloth*(pos.x<edge?1.:.068)*weave;
      }else if(border>-.115) {
        color=abs(border+.035)<.012 || abs(border+.09)<.009 ? vec3(.41,.21,.076):vec3(.071,.034,.039);
      }
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`,
    }),
  )
  floor.rotation.x = -Math.PI * 0.5
  floor.position.z = 1.25
  room.add(floor, wall)
  return (a: number, b: number) => {
    edge.value = half * (a / 50 - 1)
    gain.value = b / 100
    return 'In sunlight · Red ' + Math.min(100, a * 2) + '% · Blue ' + Math.max(0, 2 * a - 100) + '%'
  }
}
