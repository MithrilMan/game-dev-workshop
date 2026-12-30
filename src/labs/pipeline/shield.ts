import * as T from 'three'

// One geometry draw list writes the two records at the same sample locations.
function makeShield() {
  const scene = new T.Scene()
  const bronze = 0xe59a42,
    gold = 0xffca66,
    enamel = 0x126782,
    dark = 0x192947
  const materials = new Map<number, T.ShaderMaterial>()
  const shapes = new Set<T.BufferGeometry>()
  function add(shape: T.BufferGeometry, color: number, z: number, x = 0, y = 0) {
    if (!materials.has(color))
      materials.set(
        color,
        new T.ShaderMaterial({
          glslVersion: T.GLSL3,
          uniforms: { paint: { value: new T.Color(color) } },
          vertexShader: `
        out vec3 facing;
        void main(){
          facing=normalMatrix*normal;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
          fragmentShader: `
        in vec3 facing;
        uniform vec3 paint;
        layout(location=0) out vec4 baseColor;
        layout(location=1) out vec4 orientation;
        void main(){
          baseColor=vec4(paint,1.);
          orientation=vec4(normalize(facing)*.5+.5,1.);
        }`,
        }),
      )
    shapes.add(shape)
    const mesh = new T.Mesh(shape, materials.get(color)!)
    mesh.position.set(x, y, z)
    scene.add(mesh)
    return mesh
  }
  function disk(r: number, h: number, z: number, color: number) {
    add(new T.CylinderGeometry(r, r, h, 128).rotateX(Math.PI / 2), color, z)
  }
  function band(r: number, t: number, z: number, color: number) {
    add(new T.TorusGeometry(r, t, 16, 128), color, z)
  }
  disk(1.38, 0.22, -0.11, dark)
  disk(1.31, 0.06, 0.02, bronze)
  disk(1.1, 0.07, 0.058, enamel)
  band(1.34, 0.066, 0.015, gold)
  band(1.11, 0.046, 0.09, gold)
  band(1.025, 0.016, 0.093, bronze)
  const stud = new T.SphereGeometry(0.055, 24, 16)
  for (let i = 0; i < 24; i++) {
    const t = (i * Math.PI) / 12
    add(stud, gold, 0.058, 1.22 * Math.cos(t), 1.22 * Math.sin(t))
  }
  // Opposite faces of a ray have different normals and meet along a sharp ridge.
  for (let i = 0; i < 16; i++) {
    const length = i % 2 ? 0.78 : 0.99
    const width = i % 2 ? 0.074 : 0.137
    const ray = new T.BufferGeometry()
    ray.setAttribute(
      'position',
      new T.Float32BufferAttribute(
        [
          0,
          length,
          0,
          -width,
          0.46,
          0,
          0,
          0.39,
          0.115,
          0,
          length,
          0,
          0,
          0.39,
          0.115,
          width,
          0.46,
          0,
          0,
          0.39,
          0.115,
          -width,
          0.46,
          0,
          0,
          0.39,
          0,
          0,
          0.39,
          0.115,
          0,
          0.39,
          0,
          width,
          0.46,
          0,
        ],
        3,
      ),
    )
    ray.computeVertexNormals()
    add(ray, i % 2 ? bronze : gold, 0.093).rotation.z = (i * Math.PI) / 8
  }
  disk(0.485, 0.1, 0.138, dark)
  band(0.458, 0.04, 0.18, bronze)
  add(new T.SphereGeometry(0.412, 80, 48), gold, 0.179).scale.z = 0.8
  return {
    scene,
    dispose() {
      shapes.forEach((geo) => geo.dispose())
      materials.forEach((material) => material.dispose())
    },
  }
}

export function deferredView(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({ canvas })
  renderer.setClearColor(0, 0)
  const camera = new T.OrthographicCamera(-1.6, 1.6, 1.6, -1.6, 0.1, 20)
  const shield = makeShield()
  const buffer = new T.WebGLRenderTarget(1, 1, {
    count: 2,
    minFilter: T.NearestFilter,
    magFilter: T.NearestFilter,
    depthBuffer: true,
  })
  const screen = new T.Scene()
  const plane = new T.PlaneGeometry(2, 2)
  const uniforms = {
    baseColor: { value: buffer.textures[0] },
    orientation: { value: buffer.textures[1] },
    lights: { value: 1 },
    angle: { value: 0 },
  }
  const shade = new T.ShaderMaterial({
    uniforms,
    depthTest: false,
    vertexShader: `
      varying vec2 point;
      void main(){
        point=uv;
        gl_Position=vec4(position.xy,0.,1.);
      }`,
    fragmentShader: `
      varying vec2 point;
      uniform sampler2D baseColor,orientation;
      uniform float angle;
      uniform int lights;
      void main(){
        vec2 p=vec2(fract(2.*point.x),point.y);
        vec4 paint=texture2D(baseColor,p);
        if(paint.a<.5){
          gl_FragColor=vec4(.063,.094,.161,1.);
          return;
        }
        vec3 encoded=texture2D(orientation,p).rgb;
        if(point.x<.5){
          gl_FragColor=vec4(encoded,1.);
          return;
        }
        vec3 n=normalize(encoded*2.-1.);
        vec3 result=.075*paint.rgb;
        for(int i=0;i<6;i++) {
          if(i>=lights)break;
          float a=angle+float(i)*2.39996;
          vec3 l=normalize(vec3(cos(a),sin(a),.42));
          vec3 energy=i==0?vec3(1.12,1.04,.92):vec3(.11,.22,.35);
          float diffuse=max(0.,dot(n,l));
          vec3 h=normalize(l+vec3(0.,0.,1.));
          float gloss=pow(max(0.,dot(n,h)),52.);
          result+=energy*(paint.rgb*diffuse+.64*gloss);
        }
        gl_FragColor=vec4(result,1.);
        #include <colorspace_fragment>
      }`,
  })
  const quad = new T.Mesh(plane, shade)
  quad.frustumCulled = false
  screen.add(quad)
  let view = ''
  return {
    draw(a: number, b: number, yaw: number, tilt: number, zoom: number) {
      const size = Math.max(
        320,
        Math.min(800, Math.round((canvas.clientWidth * Math.max(devicePixelRatio, 1.4)) / 2)),
      )
      const key = [size, yaw, tilt, zoom].join()
      if (view !== key) {
        if (size !== buffer.width) {
          renderer.setSize(size * 2, size, false)
          buffer.setSize(size, size)
        }
        const x = (yaw * Math.PI) / 180,
          y = (tilt * Math.PI) / 180
        camera.position.set(6 * Math.sin(x) * Math.cos(y), 6 * Math.sin(y), 6 * Math.cos(x) * Math.cos(y))
        camera.lookAt(0, 0, 0)
        camera.zoom = zoom / 100
        camera.updateProjectionMatrix()
        renderer.setRenderTarget(buffer)
        renderer.render(shield.scene, camera)
        renderer.setRenderTarget(null)
        view = key
      }
      uniforms.lights.value = a
      uniforms.angle.value = Math.PI * (1 - b / 100)
      renderer.render(screen, camera)
      return 'Stored normals  /  Lit shield · ' + a + (a === 1 ? ' light' : ' lights')
    },
    dispose() {
      buffer.dispose()
      shield.dispose()
      plane.dispose()
      shade.dispose()
      renderer.dispose()
    },
  }
}
