import * as T from 'three'

function painted(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const page = document.createElement('canvas')
  page.width = w
  page.height = h
  draw(page.getContext('2d')!)
  const map = new T.CanvasTexture(page)
  map.colorSpace = T.SRGBColorSpace
  return map
}

// The luminous panes share their exact coordinates with their reflection.
function lantern(c: CanvasRenderingContext2D) {
  c.translate(256, 0)
  function block(x: number, y: number, w: number, h: number, tint: string) {
    c.fillStyle = tint
    c.fillRect(x, y, w, h)
  }
  block(-14, 0, 28, 234, '#503126')
  block(-8, 0, 5, 234, '#ffb355')
  c.lineWidth = 19
  c.strokeStyle = '#c3783e'
  c.beginPath()
  c.arc(0, 227, 39, 0, Math.PI * 2)
  c.stroke()
  block(-28, 255, 56, 66, '#c67a43')
  const glass = c.createRadialGradient(0, 553, 22, 0, 553, 275)
  glass.addColorStop(0, '#ffffcf')
  glass.addColorStop(0.63, '#ffca50')
  glass.addColorStop(1, '#ff7b12')
  c.fillStyle = glass
  c.fillRect(-191, 392, 382, 358)
  for (const x of [-192, -102, 102, 192]) {
    block(x - 12, 381, 24, 370, '#48221a')
    block(x - 8, 382, 5, 367, '#e48c42')
  }
  block(-195, 450, 390, 13, '#763619')
  block(-195, 692, 390, 13, '#763619')
  const panel = (shape: string, tint: string) => {
    c.fillStyle = tint
    c.fill(new Path2D(shape))
  }
  panel('M-235 384L-86 289H86L235 384Z', '#c67539')
  panel('M-112 384L-47 290H47L112 384Z', '#663339')
  panel('M-232 757L-63 824H63L232 757Z', '#4a2324')
  panel('M-110 757L-46 824H46L110 757Z', '#a44d21')
  for (const y of [373, 730]) {
    block(-232, y, 464, 26, '#49202b')
    block(-231, y + 6, 462, 7, '#feac4c')
  }
  panel('M0 927L-44 834H44Z', '#db8647')
  block(-77, 815, 154, 22, '#52232a')
  block(-77, 815, 154, 6, '#ffb147')
}

function shutters(c: CanvasRenderingContext2D) {
  c.fillStyle = '#122139'
  c.fillRect(0, 0, 2048, 512)
  for (let i = 0; i < 32; i++) {
    const x = i * 64
    c.fillStyle = ['#294056', '#284357', '#33465d', '#324156', '#314e5a'][i % 5]
    c.fillRect(x, 0, 60, 512)
    c.fillStyle = '#516578'
    c.fillRect(x, 0, 3, 512)
    c.fillStyle = '#223449'
    for (let k = 0; k < 8; k++)
      c.fillRect(x + 5 + ((k * 17 + i * 31) % 53), (k * 151 + i * 137) % 434, 1.3, 36 + ((k * 29) % 40))
  }
  for (const x of [70, 510, 1538, 1978]) {
    for (const [width, color] of [
      [134, '#142537'],
      [118, '#406274'],
      [107, '#253541'],
      [80, '#385065'],
      [49, '#202e41'],
    ] as const) {
      c.fillStyle = color
      c.fillRect(x - width / 2, 0, width, 512)
    }
    for (const y of [65, 291, 403]) {
      c.fillStyle = '#142332'
      c.fillRect(x - 64, y, 128, 45)
      c.fillStyle = '#89603d'
      c.fillRect(x - 63, y + 3, 126, 4)
      c.fillStyle = '#bd8155'
      for (const dc of [-41, 0, 41]) {
        c.beginPath()
        c.arc(x + dc, y + 22, 6, 0, 2 * Math.PI)
        c.fill()
      }
    }
  }
  for (const y of [0, 446]) {
    c.fillStyle = '#172338'
    c.fillRect(0, y, 2048, 66)
    c.fillStyle = '#303645'
    c.fillRect(0, y + 14, 2048, 34)
    c.fillStyle = '#ab7344'
    c.fillRect(0, y + 5, 2048, 5)
    c.fillStyle = '#724635'
    c.fillRect(0, y + 44, 2048, 2)
  }
}

const floorLight = `
 uniform sampler2D pane;
 uniform float center, time;
 varying vec3 eye;
 varying vec2 p;
 float hash(vec2 p){
   vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
 }
 float noise2d(vec2 p){
   vec2 i=floor(p), f=fract(p);
   vec2 k=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1,0)),k.x),mix(hash(i+vec2(0,1)),hash(i+1.),k.x),k.y);
 }
 void main(){
   float grain=noise2d(p*67.);
   float lump=noise2d(p*4.)+.36*noise2d(p*13.);
   vec2 uv=vec2(p.x*1.41,p.y*2.35)+.035*lump;
   uv.x+=.5*mod(floor(uv.y),2.);
   float shade=hash(floor(uv));
   vec2 f=abs(fract(uv)-.5);
   vec2 q=f-vec2(.397,.36);
   float rim=.103-length(max(q,0.))-.018*grain;
   float stone=smoothstep(.008,.064,rim);
   float basin=1.-smoothstep(.66,2.38,length(vec2(p.x,(p.y-1.94)*.7))+.8*(lump-.59)+.41*(shade-.5));
   float keep=max(basin,1.-smoothstep(.003,.084,rim));
   float drying=mix(18.,60.,keep);
   float wet=clamp(min(time/24.,1.+(40.-time)/drying),0.,1.);
   float film=smoothstep(.20,.80,wet);
   vec3 rock=mix(vec3(.10,.12,.17),vec3(.25,.26,.30),shade)*(.6+.42*grain+.2*lump);
   rock*=mix(.18,1.,stone);
   rock*=1.+max(0.,-dFdy(stone))*1.6;
   vec2 d=p-vec2(center,.32);
   vec3 tint=vec3(1.,.44,.12);
   vec3 radiance=rock*(1.-.7*wet)*(vec3(.64,.8,1.)+tint*2.4/(1.+dot(d,d)*1.6));
   // Intersect the reflected, parallel view rays with the lantern plane.
   vec2 hit=vec2(d.x,0.)+d.y*vec2(-eye.x,eye.y)/max(.02,eye.z);
   vec2 coord=vec2(.5+hit.x/.8,hit.y/1.6);
   coord+=vec2(lump-.7,grain-.5)*vec2(.064,.031);
   vec4 lamp=textureLod(pane,clamp(coord,.001,.999),mix(7.5,2.,film));
   vec2 outside=max(abs(coord-.5)-.5,0.);
   float lit=exp(-length(outside)*mix(4.,65.,film))*step(0.,d.y)*step(.02,eye.z);
   radiance+=lamp.rgb*lamp.a*lit*(.04+film*.96)*(.48+.52*stone);
   gl_FragColor=vec4(radiance,1.);
   #include <colorspace_fragment>
 }`

function leaf(x: number, z: number, turn: number, size: number, tint: number) {
  const shape = new T.Shape()
  shape.moveTo(0, -0.8)
  shape.bezierCurveTo(-0.64, -0.42, -0.75, 0.28, 0, 1.3)
  shape.bezierCurveTo(0.12, 0.67, 1.22, -0.28, 0, -0.8)
  const leaf = new T.Mesh(new T.ShapeGeometry(shape), new T.MeshBasicMaterial({ color: tint }))
  leaf.position.set(x, 0.004, z)
  leaf.scale.setScalar(size)
  leaf.rotation.x = -Math.PI * 0.5
  leaf.rotateZ(turn)
  const stem = new T.Mesh(new T.PlaneGeometry(0.063, 1.87), new T.MeshBasicMaterial({ color: 0x742f20 }))
  stem.position.set(0.03, -0.21, 0.02)
  leaf.add(stem)
  return leaf
}

export function pavement(root: T.Group) {
  const set = new T.Group()
  set.position.y = 0.17
  set.rotation.x = 0.52
  root.add(set)
  const pane = painted(512, 1024, lantern)
  const wall = new T.Mesh(
    new T.PlaneGeometry(6.4, 1.6),
    new T.MeshBasicMaterial({ map: painted(2048, 512, shutters) }),
  )
  wall.position.y = 0.8
  const lanternCard = new T.Mesh(
    new T.PlaneGeometry(0.8, 1.6),
    new T.MeshBasicMaterial({ map: pane, transparent: true }),
  )
  lanternCard.position.set(0, 0.8, 0.32)
  const glow = new T.Mesh(
    new T.PlaneGeometry(6.4, 1.6),
    new T.ShaderMaterial({
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      uniforms: { center: { value: 0 } },
      vertexShader: `varying vec2 p; void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 p;uniform float center;void main(){
      vec2 d=p-vec2(center,-.09);
      gl_FragColor=vec4(1.,.45,.07,.61*exp(-dot(d,d)*2.1));
    }`,
    }),
  )
  glow.position.set(0, 0.8, 0.02)
  const paving = new T.Mesh(
    new T.PlaneGeometry(6.4, 3.54).rotateX(-Math.PI / 2).translate(0, 0, 1.77),
    new T.ShaderMaterial({
      uniforms: { pane: { value: pane }, center: glow.material.uniforms.center, time: { value: 0 } },
      vertexShader: `varying vec3 eye; varying vec2 p;
     void main(){
       eye=vec3(modelViewMatrix[0][2],modelViewMatrix[1][2],modelViewMatrix[2][2]);
       p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,
      fragmentShader: floorLight,
    }),
  )
  set.add(
    wall,
    glow,
    paving,
    lanternCard,
    leaf(0.64, 1.84, 0.85, 0.173, 0xffbc47),
    leaf(2.94, 1.5, -1.3, 0.141, 0xce6532),
    leaf(-2.51, 2.77, -1.2, 0.176, 0xd66a35),
    leaf(-2.14, 2.89, -0.64, 0.136, 0xe39c42),
    leaf(-2.72, 0.52, -1.1, 0.19, 0xa44921),
  )
  return (time: number, offset: number) => {
    lanternCard.position.x = glow.material.uniforms.center.value = offset / 25
    paving.material.uniforms.time.value = time
    return time === 0
      ? 'Dry paving'
      : time < 40
        ? 'Raining · ' + time + ' s'
        : time === 40
          ? 'Rain stops'
          : time - 40 + ' s since rain stopped'
  }
}
