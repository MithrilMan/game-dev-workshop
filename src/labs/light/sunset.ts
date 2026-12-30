import * as T from 'three'

// Integer wave counts close the tile exactly. The red and green channels encode
// tangent-space slopes around 128. A zero slope decodes to exactly zero.
function rippleMap() {
  const size = 192
  const pixels = new Uint8Array(size * size * 4)
  const waves = [
    [1, 3, 0.11],
    [-1, 4, 0.09],
    [2, 5, 0.078],
    [-3, 7, 0.055],
    [-2, 9, 0.044],
    [3, 12, 0.052],
    [7, 4, 0.04],
    [4, 17, 0.03],
    [-7, 21, 0.03],
  ]
  for (let i = 0; i < size * size; i++) {
    const u = ((i % size) + 0.5) / size,
      v = (Math.floor(i / size) + 0.5) / size
    let x = 0,
      y = 0
    for (const [a, b, steepness] of waves) {
      const k = (steepness * Math.cos(2 * Math.PI * (a * u + b * v) + a * 0.8 + b * 0.926)) / Math.hypot(a, b)
      x -= k * a
      y -= k * b
    }
    const length = Math.hypot(x, y, 1)
    pixels.set(
      [
        128 + Math.round((127 * x) / length),
        128 + Math.round((127 * y) / length),
        Math.round(255 / length),
        255,
      ],
      4 * i,
    )
  }
  const map = new T.DataTexture(pixels, size, size)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.generateMipmaps = true
  map.minFilter = T.LinearMipmapLinearFilter
  map.magFilter = T.LinearFilter
  map.needsUpdate = true
  return map
}

// The waterline is defined once by the mesh. Finer normals only affect reflections.
function swell() {
  const geom = new T.PlaneGeometry(2, 2, 290, 290).rotateX(-Math.PI / 2)
  const p = geom.getAttribute('position')
  // More triangles near the eye than at the horizon.
  const extent = (u: number) => u * (12 + 96 * u ** 4)
  for (let i = 0; i < p.count; i++) {
    const x = extent(p.getX(i)),
      z = extent(p.getZ(i))
    const y =
      0.18 * Math.sin(0.63 * x + 1.68 * z) +
      0.115 * Math.sin(1.13 * z - 0.68 * x + 4) +
      0.068 * Math.cos(2.94 * z + 1.11 * x) +
      0.038 * Math.sin(3.55 * z - 1.6 * x - 1)
    p.setXYZ(i, x, y, z)
  }
  geom.computeVertexNormals()
  return geom
}

const vertexShader = /* glsl */ `
  varying vec3 point,base;
  void main(){
    point=position;
    base=normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`
const sky = /* glsl */ `
  varying vec3 point,base;
  vec3 sun=normalize(vec3(.02,.095,-1.));
  vec3 sunshine=vec3(1.,.51,.115);
  vec3 skyDome(vec3 dir){
    float h=max(0.,dir.y);
    float d=distance(sun,dir);
    vec3 tint=mix(vec3(.94,.28,.13),vec3(.39,.085,.24),smoothstep(.012,.29,h));
    tint=mix(tint,vec3(.052,.074,.22),smoothstep(.21,.57,h));
    return tint+sunshine*(.68*exp(-4.3*d)+1.4*exp(-16.*d));
  }
`
const sunset =
  sky +
  /* glsl */ `
  void main(){
    vec3 d=normalize(point-cameraPosition);
    float x=atan(d.x,-d.z);
    vec3 light=skyDome(d);
    float coast=.06+.017*sin(35.*x)+.015*sin(16.*x)+.006*sin(91.*x)+.002*sin(223.*x);
    float left=coast*smoothstep(.15,.43,abs(x));
    light=mix(light,vec3(.28,.067,.135),1.-smoothstep(left-.003,left,d.y));
    light=mix(light,vec3(.081,.036,.13),1.-smoothstep(.45*left-.002,.45*left,d.y));
    light+=vec3(.44,.8,.68)*(1.-smoothstep(.042,.046,distance(d,sun)));
    gl_FragColor=vec4(light,1.);
    #include <colorspace_fragment>
  }`
const water =
  sky +
  /* glsl */ `
  uniform sampler2D detail;
  uniform float amount,tiles;
  void main(){
    vec3 n=normalize(base);
    vec3 across=normalize(vec3(n.y,-n.x,0.));
    vec3 along=cross(n,across);
    vec3 sampleNormal=texture2D(detail,vec2(point.x,-point.z)*tiles/36.).rgb;
    vec2 tilt=(sampleNormal.xy*255.-128.)/127.;
    vec3 normal=amount==0.?n:normalize(n*sampleNormal.z+amount*(across*tilt.x+along*tilt.y));
    vec3 eye=normalize(cameraPosition-point);
    vec3 r=reflect(-eye,normal);
    float edge=pow(1.-clamp(dot(eye,normal),0.,1.),4.);
    float d=distance(sun,r);
    vec3 deep=mix(vec3(.005,.012,.055),vec3(.008,.152,.213),smoothstep(-.4,.42,point.y+normal.z*.5));
    vec3 light=mix(deep,skyDome(r),(.17+.75*edge)*smoothstep(-.03,.22,r.y));
    light+=sunshine*.63*exp(-9.*d)+vec3(1.,.62,.21)*3.8*exp(-300.*d*d);
    light=mix(light,vec3(.87,.31,.16),smoothstep(19.,120.,length(point)));
    gl_FragColor=vec4(light,1.);
    #include <colorspace_fragment>
  }`

export function sunsetView(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true })
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(42, 2, 0.1, 310)
  const map = rippleMap()
  const uniforms = { detail: { value: map }, amount: { value: 0 }, tiles: { value: 0 } }
  const sea = new T.Mesh(swell(), new T.ShaderMaterial({ vertexShader, fragmentShader: water, uniforms }))
  const dome = new T.Mesh(
    new T.SphereGeometry(195, 32, 18),
    new T.ShaderMaterial({ vertexShader, fragmentShader: sunset, side: T.BackSide }),
  )
  scene.add(sea, dome)
  return {
    draw(a: number, b: number, yaw: number, tilt: number, zoom: number) {
      const width = Math.max(
        640,
        Math.min(1600, Math.round((canvas.clientWidth * Math.max(devicePixelRatio, 1.4)) / 2) * 2),
      )
      if (canvas.width !== width) renderer.setSize(width, width / 2, false)
      const azimuth = (yaw * Math.PI) / 180
      camera.position.set(5 * Math.sin(azimuth), 1.01 + tilt * 0.012, 5 * Math.cos(azimuth))
      camera.lookAt(0, 0, 0)
      camera.zoom = zoom / 100
      camera.updateProjectionMatrix()
      uniforms.amount.value = a / 100
      uniforms.tiles.value = b
      renderer.render(scene, camera)
      return a === 0
        ? 'Swell alone · Ripple map off'
        : 'Ripple tile · ' + Number((36 / b).toFixed(2)) + ' m across'
    },
    dispose() {
      map.dispose()
      for (const mesh of [sea, dome]) {
        mesh.geometry.dispose()
        mesh.material.dispose()
      }
      renderer.dispose()
    },
  }
}
