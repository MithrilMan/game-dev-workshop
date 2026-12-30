import * as T from 'three'

// Distances from the eye, in meters. The diagram uses the same lateral bearings.
const bannerX = 3.5,
  bannerZ = 5.15
const night = 0x352d4e,
  tiles = 0x525272,
  pale = 0xf0cdac,
  gold = 0xffae35,
  copper = 0x9f4d26

function masonry(root: T.Group) {
  // Batch repeated stones, towers and finials by shape. Only the camera changes.
  const matte = new T.MeshStandardMaterial({ roughness: 0.78, flatShading: true })
  const lit = new T.MeshBasicMaterial()
  const batches = new Map<T.BufferGeometry, { matrix: T.Matrix4; color: number }[]>()
  function piece(geometry: T.BufferGeometry, luminous = false) {
    const list: { matrix: T.Matrix4; color: number }[] = []
    batches.set(geometry, list)
    geometry.userData.lit = luminous
    return (x: number, y: number, z: number, w: number, h: number, d: number, color: number, roll = 0) => {
      const matrix = new T.Matrix4().makeRotationZ(roll)
      matrix.scale(new T.Vector3(w, h, d))
      matrix.setPosition(x, y, z)
      list.push({ matrix, color })
    }
  }
  const block = piece(new T.BoxGeometry())
  const pane = piece(new T.BoxGeometry(), true)
  const column = piece(new T.CylinderGeometry(0.5, 0.5, 1, 12))
  const roof = piece(new T.ConeGeometry(0.5, 1, 12))
  const orb = piece(new T.IcosahedronGeometry(0.5, 1))
  const gem = piece(new T.OctahedronGeometry(0.5), true)
  const sun = piece(new T.CircleGeometry(0.5, 32), true)
  function finish() {
    for (const [geo, list] of batches) {
      const mesh = new T.InstancedMesh(geo, geo.userData.lit ? lit : matte, list.length)
      list.forEach(({ matrix, color }, i) => {
        mesh.setMatrixAt(i, matrix)
        mesh.setColorAt(i, new T.Color(color))
      })
      mesh.castShadow = !geo.userData.lit
      mesh.receiveShadow = true
      root.add(mesh)
    }
  }

  // Stone bridge with two brass runners and a tiled center.
  block(0, -0.52, -16, 7.36, 1, 44, night)
  for (let i = 0; i < 43; i++) {
    const z = 4 - i
    for (let j = -4; j <= 4; j++) {
      const n = (331 + 67 * i + j * 29) % 7
      block(
        j * 0.786,
        -0.07,
        z,
        0.776,
        0.135,
        0.99,
        [0xb29388, 0xc0a49a, 0xc5aaa0, 0xbca09b, 0xbba19a, 0xbba095, 0xbba99f][n],
      )
    }
    for (const s of [-1, 1]) {
      block(s * 2.9, 0.005, z, 0.04, 0.025, 1, gold)
      block(s * 3.48, 0.21, z, 0.39, 0.61, 0.991, tiles)
      block(s * 3.48, 0.55, z, 0.5, 0.1, 1, pale)
      block(s * 3.48, 0.78, z, 0.18, 0.52, 0.18, 0xb48c78)
      block(s * 3.48, 1.08, z, 0.4, 0.14, 1, pale)
      block(s * 3.48, 1.17, z, 0.42, 0.045, 1, 0xa55c39)
    }
  }
  for (const s of [-1, 1]) {
    for (let j = 0; j < 7; j++) {
      const z = -bannerZ - j * 4.8,
        x = s * bannerX
      block(x, 0.73, z, 0.68, 1.52, 0.68, 0xac8670)
      for (const y of [0.22, 1.38, 1.58]) block(x, y, z, 0.79, 0.105, 0.79, pale)
      column(x, 1.69, z, 0.5, 0.15, 0.5, night)
      if (j === 0) {
        column(x, 2.77, z, 0.088, 2.25, 0.088, copper)
        block(x, 3.8, z, 1.12, 0.069, 0.069, gold)
        orb(x, 4.02, z, 0.18, 0.27, 0.18, gold)
        // The red pennant has its own gold sun on the camera side.
        block(x, 2.96, z + 0.04, 0.81, 1.61, 0.043, 0xbf142b)
        block(x, 2.19, z + 0.04, 0.57, 0.57, 0.04, 0xbf142b, Math.PI / 4)
        for (const sign of [-1, 1]) block(x + sign * 0.342, 2.96, z + 0.066, 0.018, 1.61, 0.012, gold)
        for (let i = 0; i < 8; i++) {
          const a = (Math.PI * i) / 4
          pane(x + 0.21 * Math.cos(a), 3.02 + 0.21 * Math.sin(a), z + 0.069, 0.097, 0.022, 0.01, 0xffd268, a)
        }
        sun(x, 3.02, z + 0.08, 0.261, 0.261, 1, 0xffdd85)
        gem(x, 2.5, z + 0.08, 0.12, 0.19, 0.04, 0xffc054)
      } else {
        pane(x, 1.96, z, 0.26, 0.38, 0.26, 0xffe691)
        for (const dx of [-0.139, 0.139]) block(x + dx, 1.96, z + 0.139, 0.04, 0.43, 0.042, copper)
        roof(x, 2.28, z, 0.57, 0.3, 0.57, night)
        orb(x, 2.45, z, 0.13, 0.19, 0.13, gold)
      }
    }
  }

  function spire(x: number, z: number, h: number, r: number, roofHeight: number) {
    column(x, (h - 5) / 2, z, 2 * r, h + 5, 2 * r, 0xd1936e)
    for (const y of [h - 2.6, h - 0.65, h - 0.24]) column(x, y, z, 2.23 * r, 0.23, 2.23 * r, pale)
    for (const u of [-0.52, 0, 0.52]) {
      const zz = z + r * Math.sqrt(1 - u * u)
      block(x + u * r, h - 1.6, zz, r * 0.29, 1.46, 0.18, night)
      pane(x + u * r, h - 1.61, zz + 0.108, r * 0.16, 1.15, 0.095, 0xffd382)
    }
    roof(x, h + roofHeight * 0.5, z, 2.48 * r, roofHeight, 2.48 * r, 0x263552)
    column(x, h + 0.03, z, 2.49 * r, 0.14, 2.49 * r, copper)
    orb(x, h + roofHeight, z, 0.34, 0.52, 0.34, gold)
  }
  block(0, -0.85, -36, 27, 11, 4, 0xc08d75)
  for (let i = -12; i <= 12; i++) block(i, 4.84, -34.2, 0.69, 0.8, 0.69, pale)
  block(0, 4.18, -33.95, 27, 0.27, 0.44, 0x843f33)
  spire(0, -42, 8, 2.6, 4.8)
  for (const s of [-1, 1]) {
    spire(s * 4, -35, 6.45, 1.67, 3.55)
    spire(s * 10, -37, 5.6, 1.62, 3.4)
    spire(s * 6.7, -44, 8.5, 1.1, 3.7)
    spire(s * 15, -42, 4, 2, 4.9)
    for (let i = 0; i < 4; i++) block(s * (5.6 + i * 0.96), 2, -33.99, 0.23, 4, 0.34, pale)
    for (let j = 0; j < 10; j++) {
      const x = s * (4.9 + j * 1.83),
        z = -31 - j * 1.9
      const h = 4.2 + 1.82 * Math.sin(j * 2.16)
      roof(x, 0.3, z, 3.3, h, 3.3, 0x193b45)
      roof(x, 1.25, z, 2.7, h, 2.7, 0x245157)
      roof(x, 2.07, z, 2, h * 0.85, 2, 0x367372)
    }
  }
  block(0, 1.25, -33.57, 3.5, 2.7, 0.3, night)
  sun(0, 2.6, -33.39, 3.5, 3.5, 1, 0xffc150)
  pane(0, 1.27, -33.26, 3.48, 2.64, 0.01, 0xffc150)
  for (let j = 0; j <= 16; j++) {
    const a = (j * Math.PI) / 16
    block(2 * Math.cos(a), 2.6 + 2 * Math.sin(a), -33.22, 0.55, 0.374, 0.41, j % 2 === 0 ? pale : 0xbe8262, a)
  }
  for (let i = -6; i <= 6; i++) {
    const x = i * 0.25,
      h = 2.6 + Math.sqrt(1.75 ** 2 - x * x)
    block(x, h / 2, -33.19, 0.06, h, 0.11, night)
  }
  for (const y of [0.5, 1.55, 2.6]) block(0, y, -33.12, 3.6, 0.083, 0.15, night)
  gem(0, 2.1, -33, 0.73, 1.11, 0.16, 0xfff8b7)
  finish()
}

function valley(root: T.Group) {
  const dome = new T.Mesh(
    new T.SphereGeometry(125, 40, 28),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      vertexShader: `
    varying vec3 dir;
    void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,
      fragmentShader: `
    varying vec3 dir;
    void main(){
      vec3 d=normalize(dir);
      float a=atan(d.x,-d.z), h=d.y;
      vec3 rgb=mix(vec3(1.,.58,.27),vec3(.078,.27,.55),smoothstep(.0,.44,h));
      float dist=length(d-normalize(vec3(-.32,.16,-1.)));
      rgb+=vec3(.82,.5,.15)*exp(-9.*dist);
      rgb=mix(rgb,vec3(1.,.91,.54),1.-smoothstep(.046,.047,dist));
      for(int i=0;i<3;i++){
       float k=float(i);
       float x=a+k*2.24;
       float ridge=.11-.052*k+.062*sin(x*11.)+.022*sin(26.*x)+.015*cos(45.*x)+.005*sin(155.*x);
       vec3 rock=mix(vec3(.44,.232,.34),vec3(.056,.087,.17),k*.49);
       if(h<ridge)rgb=mix(rock,vec3(.65,.39,.36),smoothstep(.01,.22,ridge-h)*.68);
      }
      gl_FragColor=vec4(rgb,1.);
      #include <colorspace_fragment>
    }
  `,
    }),
  )
  root.add(dome)
}

export function citadel(canvas: HTMLCanvasElement, clear: (root: T.Group) => void) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true })
  const scene = new T.Scene(),
    root = new T.Group()
  const camera = new T.PerspectiveCamera(45, 2, 0.08, 170)
  camera.position.set(0, 2.1, 0)
  const daylight = new T.HemisphereLight(0xffefeb, 0xbcc4ff, 1.45)
  const sun = new T.DirectionalLight(0xffdda1, 2.35)
  sun.position.set(-23, 19, -4)
  sun.target.position.z = -22
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  Object.assign(sun.shadow.camera, { left: -20, right: 20, bottom: -20, top: 20, near: 0.5, far: 75 })
  sun.shadow.bias = -0.00015
  sun.shadow.normalBias = 0.018
  renderer.shadowMap.enabled = true
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  scene.fog = new T.FogExp2(0xf4bea2, 0.009)
  scene.add(root, daylight, sun, sun.target)
  masonry(root)
  valley(root)
  return {
    draw(base: number, sprint: number, yaw: number, tilt: number, zoom: number) {
      const w = Math.min(
        1700,
        Math.max(640, 2 * Math.round((canvas.clientWidth * Math.max(devicePixelRatio, 1.45)) / 2)),
      )
      if (canvas.width !== w) renderer.setSize(w, w / 2, false)
      const span = base + 0.18 * sprint
      const tan = Math.tan((span * Math.PI) / 360)
      camera.fov = (Math.atan(tan / 2) * 360) / Math.PI
      camera.zoom = zoom / 100
      camera.rotation.set((tilt * Math.PI) / 180, (-yaw * Math.PI) / 180, 0, 'YXZ')
      camera.updateProjectionMatrix()
      renderer.render(scene, camera)
      const visible = (Math.atan(tan / camera.zoom) * 360) / Math.PI
      return 'Horizontal ' + visible.toFixed(1) + '° · Vertical ' + camera.getEffectiveFOV().toFixed(1) + '°'
    },
    dispose() {
      clear(root)
      sun.shadow.dispose()
      renderer.dispose()
    },
  }
}
