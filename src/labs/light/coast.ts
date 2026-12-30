import * as T from 'three'

// Coordinates are centimeters in a miniature harbor.
function beacon() {
  const scene = new T.Scene()
  const key = new T.DirectionalLight(0xffedc4, 3.45)
  key.position.set(-420, 660, 300)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  Object.assign(key.shadow.camera, { left: -360, right: 360, top: 360, bottom: -360, near: 80, far: 1400 })
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.normalBias = 0.7
  key.shadow.bias = -0.00015
  scene.add(key, new T.HemisphereLight(0xe4f6ff, 0xada6ed, 1.05))
  const shapes = new Set<T.BufferGeometry>(),
    paints = new Map<number, T.MeshStandardMaterial>()
  function add(shape: T.BufferGeometry, x: number, y: number, z: number, color: number) {
    if (!paints.has(color))
      paints.set(color, new T.MeshStandardMaterial({ color, flatShading: true, roughness: 0.89 }))
    shapes.add(shape)
    const m = new T.Mesh(shape, paints.get(color)!)
    m.castShadow = m.receiveShadow = true
    m.position.set(x, y, z)
    scene.add(m)
    return m
  }
  const basalt = new T.DodecahedronGeometry(1, 1)
  let seed = 531
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  function rock(x: number, y: number, z: number, r: number, h: number, c: number) {
    const m = add(basalt, x, y, z, c)
    m.scale.set(r, h, r * 0.87)
    m.rotation.set((random() - 0.5) * 0.32, random() * 6.28, (random() - 0.5) * 0.28)
  }
  add(new T.PlaneGeometry(5600, 5600).rotateX(-Math.PI / 2), 0, -180, 0, 0x184868)
  rock(-35, -62, -6, 194, 163, 0x966b4d)
  rock(-33, 23, -34, 124, 96, 0x966d59)
  rock(-36, 70, -40, 112, 54, 0x80a445)
  for (let i = 0; i < 36; i++) {
    const a = 2.4 * i,
      r = 106 + random() * 69
    rock(
      -32 + r * Math.cos(a),
      -38 + random() * 25,
      -14 + r * Math.sin(a),
      26 + random() * 34,
      49 + random() * 42,
      [0x967964, 0x635366, 0xb28b6e, 0x6a6774][i % 4],
    )
  }
  // A low shelf, isolated stones and a sheer post produce different fade widths.
  rock(112, -49, 100, 103, 63, 0xe3aa64)
  rock(167, 0, 88, 41, 38, 0x77515b)
  rock(58, -22, 188, 51, 43, 0xc88961)
  rock(120, -23, 214, 21, 30, 0x957666)
  const slate = 0x203049,
    white = 0xffeed4,
    red = 0xd23a34
  function tower(top: number, base: number, h: number, y: number, c: number) {
    return add(new T.CylinderGeometry(top, base, h, 24), -41, y, -43, c)
  }
  tower(54, 58, 18, 123, slate)
  tower(39, 44, 28, 143, white)
  tower(32, 39, 42, 178, red)
  tower(26, 32, 36, 217, white)
  tower(38, 40, 9, 237, slate)
  const glass = tower(21, 21, 29, 254, 0xffdb65)
  glass.material.emissive.setHex(0xfaa331)
  tower(4, 32, 23, 279, red)
  tower(2, 2, 20, 293, slate)
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4
    add(
      new T.CylinderGeometry(1.7, 1.7, 28, 6),
      -41 + 21 * Math.cos(angle),
      254,
      -43 + 21 * Math.sin(angle),
      slate,
    )
  }
  for (const z of [-3, -9, -15]) add(new T.BoxGeometry(10, 15, 7), -41, 143 + 6.1 * (-z - 3), z, slate)
  for (let i = 0; i < 18; i++) {
    const angle = i * 2.4
    const radius = 60 + random() * 31
    rock(
      -41 + Math.cos(angle) * radius,
      98 + random() * 14,
      -43 + Math.sin(angle) * radius,
      11 + random() * 13,
      21,
      [0x4a873f, 0x86b845, 0x28684c][i % 3],
    )
  }
  for (let i = 0; i < 60; i++) {
    const angle = i * 2.4,
      r = 185 + 49 * random()
    const scale = 7 + random() * 15
    rock(
      -32 + r * Math.cos(angle),
      -32 * random() - 5,
      -14 + r * Math.sin(angle),
      scale,
      scale * 1.1,
      [0xb5876d, 0x645369, 0x9b7363][i % 3],
    )
  }
  rock(-26, -151, -20, 267, 140, 0x7d6861)
  rock(65, -139, 151, 148, 106, 0x99745c)
  const post = new T.CylinderGeometry(12, 14, 260, 12)
  for (const [x, z] of [
    [152, 165],
    [198, 141],
  ]) {
    add(post, x, -55, z, 0x603e41)
    add(new T.CylinderGeometry(13, 13, 9, 12), x, 63, z, gold)
    add(new T.CylinderGeometry(12, 12, 2, 12), x, 75, z, 0xe0a26b)
  }
  return {
    scene,
    dispose() {
      shapes.forEach((g) => g.dispose())
      key.shadow.dispose()
      paints.forEach((m) => m.dispose())
    },
  }
}
const gold = 0xffc15e

const surface = `
  varying vec2 uv0;
  uniform sampler2D opaque,depths;
  uniform float tide,width;
  uniform vec3 eye,right,up,forward;
  float hash(vec2 p) {
    vec3 n=fract(vec3(p.xyx)*.1031);
    n+=dot(n,n.yzx+33.33);
    return fract((n.x+n.y)*n.z);
  }
  float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
  }
  void main(){
    vec2 dimensions=vec2(textureSize(depths,0));
    vec2 q=(floor(vec2(fract(uv0.x*2.),uv0.y)*dimensions)+.5)/dimensions;
    vec3 color=texture2D(opaque,q).rgb;
    // Orthographic depth runs from the camera plane to 4500 cm along each parallel ray.
    vec3 origin=eye+right*(q.x-.5)+up*(q.y-.5);
    float waterDepth=(tide-origin.y)/forward.y;
    float gap=4500.*texture2D(depths,q).r-waterDepth;
    // Treat a coplanar cap as dry despite depth quantization (0.05 mm tolerance).
    if(gap>.005){
      vec2 p=(origin+waterDepth*forward).xz;
      float ripple=noise(p*vec2(.014,.083)+noise(p*.018)*1.8);
      float streak=smoothstep(.83,.97,ripple);
      vec3 sea=mix(vec3(.003,.051,.165),vec3(.012,.65,.79),.48*noise(p*.007)+ripple*.31);
      sea+=vec3(.34,.38,.31)*streak;
      float fade=uv0.x<.5 ? 1.:min(1.,gap/width);
      color=mix(color,sea,.86*fade);
    }
    if(abs(uv0.x-.5)<.004)color=vec3(.005,.01,.025);
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
  }`

export function coastView(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({ canvas })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  const camera = new T.OrthographicCamera(-300, 300, 300, -300, 0, 4500)
  const land = beacon()
  const target = new T.WebGLRenderTarget(1, 1, {
    depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
    minFilter: T.NearestFilter,
    magFilter: T.NearestFilter,
  })
  const uniforms = {
    opaque: { value: target.texture },
    depths: { value: target.depthTexture },
    eye: { value: camera.position },
    right: { value: new T.Vector3() },
    up: { value: new T.Vector3() },
    forward: { value: new T.Vector3() },
    width: { value: 1 },
    tide: { value: 0 },
  }
  const screen = new T.Scene()
  const plane = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms,
      vertexShader: 'varying vec2 uv0; void main(){uv0=uv; gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: surface,
    }),
  )
  plane.frustumCulled = false
  screen.add(plane)
  let last = ''
  return {
    draw(a: number, b: number, yaw: number, tilt: number, zoom: number) {
      const size = Math.max(
        320,
        Math.min(800, Math.round((canvas.clientWidth * Math.max(devicePixelRatio, 1.4)) / 2)),
      )
      const key = [size, yaw, tilt, zoom].join()
      if (key !== last) {
        if (size !== target.width) {
          renderer.setSize(2 * size, size, false)
          target.setSize(size, size)
        }
        // Keep a downward view throughout the tilt range.
        const x = (yaw * Math.PI) / 180,
          y = ((48 + tilt * 0.75) * Math.PI) / 180
        camera.position.set(
          1800 * Math.sin(x) * Math.cos(y),
          1800 * Math.sin(y) + 56,
          1800 * Math.cos(x) * Math.cos(y),
        )
        camera.lookAt(0, 56, 0)
        camera.zoom = zoom / 100
        camera.updateProjectionMatrix()
        camera.updateMatrixWorld()
        camera.getWorldDirection(uniforms.forward.value)
        uniforms.right.value.setFromMatrixColumn(camera.matrixWorld, 0).multiplyScalar(600 / camera.zoom)
        uniforms.up.value.setFromMatrixColumn(camera.matrixWorld, 1).multiplyScalar(600 / camera.zoom)
        renderer.setRenderTarget(target)
        renderer.render(land.scene, camera)
        renderer.setRenderTarget(null)
        last = key
      }
      uniforms.width.value = a
      uniforms.tide.value = b
      renderer.render(screen, camera)
      // Each top cap is at y = 76. Parallel rays give the same water path to either cap.
      if (b <= 76)
        return (
          'No fade / Depth fade · Post tops ' + (b === 76 ? 'at water level' : 76 - b + ' cm above water')
        )
      const gap = (b - 76) / -uniforms.forward.value.y
      return (
        'At post tops · ' +
        (b - 76) +
        ' cm underwater · ' +
        gap.toFixed(1) +
        ' cm along view · ' +
        Math.round(100 * Math.min(1, gap / a)) +
        '% tint kept'
      )
    },
    dispose() {
      target.dispose()
      land.dispose()
      plane.geometry.dispose()
      plane.material.dispose()
      renderer.dispose()
    },
  }
}
