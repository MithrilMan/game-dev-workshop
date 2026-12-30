import { CanvasTexture, Mesh, PlaneGeometry, RepeatWrapping, ShaderMaterial } from 'three'
import { random, type Study } from '../../worlds/primitives'

// The narrow inlays run parallel to the path. Alternating tiles also supply
// detail in the direction in which rows are squeezed together.
function paving() {
  const tile = document.createElement('canvas')
  tile.height = tile.width = 512
  const ctx = tile.getContext('2d')!
  function fill(color: string, x: number, y: number, w: number, h: number) {
    ctx.fillStyle = color
    ctx.fillRect(x, y, w, h)
  }
  fill('#483137', 0, 0, 512, 512)
  for (let row = 0; row < 8; row++) {
    for (let i = -1; i < 4; i++) {
      const x = 128 * i + 64 * (row % 2),
        y = 64 * row
      const shade = random(16 * row + i + 8)
      fill('hsl(' + (7 + 6 * shade) + ' 51% ' + (43 + 20 * shade) + '%)', x + 2, y + 2, 124, 60)
      fill('#ffdda177', x + 2, y + 2, 124, 3)
      fill('#581e273d', x + 2, y + 56, 124, 6)
    }
  }
  fill('#102837', 112, 0, 288, 512)
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 16; j++) {
      const x = 128 + i * 32,
        y = 32 * j
      fill((i + j) % 2 ? '#11bcbd' : '#fff4cf', x + 1, y + 1, 30, 30)
      fill('#ffffff47', x + 1, y + 1, 30, 2)
    }
  }
  for (const x of [56, 88, 120, 392, 424, 456]) {
    fill('#132838', x - 11, 0, 22, 512)
    fill(x === 88 || x === 424 ? '#34f3ed' : '#ffce68', x - 5, 0, 10, 512)
  }
  for (let i = 0; i < 26000; i++)
    fill(i % 2 ? '#491e211f' : '#fff6ca26', random(2 * i) * 512, random(2 * i + 1) * 512, 2, 2)
  const map = new CanvasTexture(tile)
  map.wrapS = map.wrapT = RepeatWrapping
  return map
}

export function mosaic(root: Study['root']) {
  const uniforms = { paving: { value: paving() }, limit: { value: 1 }, tilt: { value: 0 } }
  const material = new ShaderMaterial({
    uniforms,
    vertexShader: `
      varying vec2 st;
      void main(){
        st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 st;
      uniform sampler2D paving;
      uniform float limit, tilt;
      void main(){
        float z=1./(1.-.94*tilt*st.y);
        vec2 uv=vec2(.5,0.)+vec2(st.x-.5, st.y*(.5+2.5*tilt))*z;
        vec2 dx=dFdx(uv), dy=dFdy(uv);
        vec2 along=length(dy)>length(dx)?dy:dx;
        float major=length(along);
        float minor=abs(dx.x*dy.y-dx.y*dy.x)/major;
        float count=clamp(ceil(major/minor-.001),1.,limit);
        float level=log2(max(minor,major/count)*float(textureSize(paving,0).x));
        vec3 result=vec3(0.);
        for(int i=0; i<12; ++i){
          if(float(i)>=count) break;
          float shift=(float(i)+.5)/count-.5;
          result+=textureLod(paving,uv+shift*along,level).rgb;
        }
        gl_FragColor=vec4(result/count,1.);
      }`,
  })
  root.add(new Mesh(new PlaneGeometry(6.6, 3.3), material))
  return (a: number, b: number) => {
    uniforms.limit.value = a
    uniforms.tilt.value = b * 0.01
    return a === 1 ? 'One square lookup per pixel' : 'Up to ' + a + ' lookups along each pixel’s footprint'
  }
}
