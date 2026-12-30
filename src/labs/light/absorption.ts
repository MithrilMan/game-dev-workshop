import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { Study } from '../../worlds/primitives'

// One mesh for both views. Material codes denote enamel, brass, rubber, glass and the white lamp.
function makeHelmet() {
  const parts: T.BufferGeometry[] = []
  const brass = 0xe5a34d,
    red = 0xe62113,
    bronze = 0xab642d,
    rubber = 0x20232b
  const piece = (
    g: T.BufferGeometry,
    color: number,
    kind: number,
    x: number,
    y: number,
    z: number,
    ax = 0,
    ay = 0,
    az = 0,
  ) => {
    g.rotateX(ax).rotateY(ay).rotateZ(az).translate(x, y, z)
    const n = g.getAttribute('position').count
    const paint = new T.Color(color)
    const data = new Float32Array(n * 4)
    for (let i = 0; i < n; i++) data.set([paint.r, paint.g, paint.b, kind], 4 * i)
    g.setAttribute('finish', new T.BufferAttribute(data, 4))
    parts.push(g)
  }
  const tube = (r: number, h: number, n = 48) => new T.CylinderGeometry(r, r, h, n)
  const torus = (r: number, t: number) => new T.TorusGeometry(r, t, 10, 64)
  const half = Math.PI / 2
  piece(new T.SphereGeometry(1, 72, 48), red, 0, 0, 0, 0)
  // The collar flares out over a ribbed neck seal.
  piece(new T.CylinderGeometry(0.63, 1.14, 0.42, 64), red, 0, 0, -0.965, 0)
  for (const [r, h, y, c, k] of [
    [0.745, 0.13, -0.756, bronze, 1],
    [0.77, 0.075, -0.805, brass, 1],
    [0.795, 0.09, -0.87, rubber, 2],
    [1.16, 0.09, -1.18, brass, 1],
    [1.15, 0.095, -1.26, rubber, 2],
    [1.1, 0.035, -1.315, bronze, 1],
  ]) {
    piece(tube(r, h), c, k, 0, y, 0)
  }
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8
    piece(tube(0.058, 0.072, 6), brass, 1, 1.085 * Math.sin(a), -1.11, 1.085 * Math.cos(a))
  }
  // A rounded front viewport, two side ports and the guard bars across the glass.
  for (const yaw of [0, half, -half]) {
    const size = yaw === 0 ? 0.655 : 0.414,
      off = Math.sqrt(1 - size * size)
    const start = parts.length
    piece(tube(size + 0.043, 0.23), bronze, 1, 0, 0, off + 0.018, half)
    piece(torus(size + 0.025, 0.034), brass, 1, 0, 0, off + 0.121)
    piece(tube(size, 0.048), brass, 1, 0, 0, off + 0.148, half)
    piece(torus(size * 0.8, 0.044), rubber, 2, 0, 0, off + 0.188)
    const glass = new T.SphereGeometry(1, 48, 30).scale(size * 0.78, size * 0.78, 0.086)
    piece(glass, 0x0c3847, 3, 0, 0, off + 0.183)
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6
      piece(
        tube(0.032, 0.023, 6),
        bronze,
        1,
        size * 0.915 * Math.sin(a),
        size * 0.915 * Math.cos(a),
        off + 0.18,
        half,
      )
    }
    for (const n of [-1, 0, 1]) {
      const y = n * size * 0.4,
        extent = Math.sqrt((size * 0.8) ** 2 - y * y)
      const rail = new T.QuadraticBezierCurve3(
        new T.Vector3(-extent, y, off + 0.19),
        new T.Vector3(0, y, off + 0.45),
        new T.Vector3(extent, y, off + 0.19),
      )
      piece(new T.TubeGeometry(rail, 16, 0.018, 8, false), brass, 1, 0, 0, 0)
    }
    for (const part of parts.slice(start)) part.rotateY(yaw)
  }
  // Inspection light and protective handle.
  piece(new T.BoxGeometry(0.37, 0.26, 0.39), rubber, 2, 0, 0.998, 0.19)
  piece(tube(0.204, 0.35), bronze, 1, 0, 1.075, 0.405, half)
  piece(torus(0.195, 0.033), brass, 1, 0, 1.075, 0.577)
  piece(tube(0.164, 0.02), 0xffffff, 4, 0, 1.075, 0.59, half)
  piece(new T.TorusGeometry(0.295, 0.043, 10, 32, Math.PI), brass, 1, 0, 1.005, -0.05)
  // Corrugated air hose running down the back.
  const hose = new T.CatmullRomCurve3([
    new T.Vector3(0.2, 0.37, -0.84),
    new T.Vector3(0.88, 0.81, -0.65),
    new T.Vector3(1.25, 0.25, -0.47),
    new T.Vector3(1.19, -0.7, -0.26),
    new T.Vector3(0.84, -1.13, -0.23),
  ])
  piece(new T.TubeGeometry(hose, 60, 0.107, 12, false), rubber, 2, 0, 0, 0)
  for (let i = 1; i < 35; i++) {
    const t = i / 35
    const ring = tube(0.118, 0.037, 16)
    ring.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), hose.getTangentAt(t)))
    piece(ring, i % 10 === 0 ? brass : 0x47474a, i % 10 === 0 ? 1 : 2, ...hose.getPointAt(t).toArray())
  }
  const g = mergeGeometries(parts)
  for (const p of parts) p.dispose()
  return g.rotateY(-0.49).rotateX(0.11).scale(0.95, 0.95, 0.95)
}

let template: T.BufferGeometry | undefined
export function absorption({ root, a, b }: Study) {
  // The slider is loss over one meter, not a coefficient in inverse meters.
  const d = a / 100
  const remaining = [1 - b / 100, 0.7, 0.9].map((v) => (d === 0 ? 1 : v ** d))
  template ??= makeHelmet()
  const geometry = template.clone()
  for (const side of [-1, 1]) {
    const paint = new T.ShaderMaterial({
      uniforms: {
        halfScreen: { value: 0.5 * side },
        transmission: { value: new T.Vector3(...(side < 0 ? [1, 1, 1] : remaining)) },
      },
      vertexShader: `
    attribute vec4 finish;
    varying vec4 paint;
    varying vec3 N,P;
    varying float screenX;
    uniform float halfScreen;
    void main(){
      paint=finish;
      N=normalMatrix*normal;
      P=position;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_Position.x+=halfScreen*gl_Position.w;
      screenX=gl_Position.x/gl_Position.w;
    }`,
      fragmentShader: `
    varying vec4 paint;
    varying vec3 N,P;
    varying float screenX;
    uniform float halfScreen;
    uniform vec3 transmission;
    void main(){
     if(screenX*halfScreen<0.) discard;
     vec3 n=normalize(N), eye=vec3(0.,0.,1.);
     vec3 r=reflect(-eye,n);
     float metal=1.-step(.4,abs(paint.a-1.));
     float glass=1.-step(.4,abs(paint.a-3.));
     float rubber=1.-step(.4,abs(paint.a-2.));
     float fresnel=pow(1.-clamp(n.z,0.,1.),3.);
     float key=max(0.,dot(n,normalize(vec3(-.72,.88,.63))));
     float fill=max(0.,dot(n,normalize(vec3(.8,.3,-.25))));
     float window=smoothstep(.55,.62,r.y)*(1.-smoothstep(.58,.72,abs(r.x+.28)));
     float strip=1.-smoothstep(.04,.08,abs(r.x-.78));
     float light=pow(max(0.,dot(r,normalize(vec3(-.5,.72,.56)))),48.);
     vec3 reflection=vec3(.11,.18,.27)*(.6+r.y*.45)+vec3(1.,.96,.89)*(1.55*light+.77*window)+vec3(.55,.76,1.)*strip;
     float grain=fract(sin(dot(floor(P.xy*360.),vec2(6.87,51.74)))*3762.99);
     float mask=(1.-.6*rubber)*(.035+.47*metal+.21*glass+fresnel*.67);
     vec3 shaded=paint.rgb*(.17+.77*key+.23*fill)*(.94+.09*grain)+reflection*mask*mix(vec3(1.),paint.rgb,metal*.73);
     shaded+=vec3(.25,.55,.75)*glass*pow(1.-n.z,2.);
     shaded=paint.a>3.5?vec3(1.):min(shaded,vec3(1.));
     gl_FragColor=vec4(shaded*transmission,1.);
     #include <colorspace_fragment>
    }`,
    })
    const mesh = new T.Mesh(geometry, paint)
    mesh.frustumCulled = false
    root.add(mesh)
  }
  return (
    'Through water · ' +
    remaining.map((v, i) => ['Red', 'Green', 'Blue'][i] + '\u00a0' + Math.round(v * 100) + '%').join(' · ')
  )
}
