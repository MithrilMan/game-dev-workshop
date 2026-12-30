import * as T from 'three'
import { deg, glow, group, mesh, rand, sphere, v, type Holder } from './kit'

// The rounded guide and its horizontal footprint share the same six lobes.
const puffs = [
  [0, 0, 0.64],
  [-0.52, 0.07, 0.4],
  [0.55, -0.05, 0.42],
  [-0.29, 0.35, 0.32],
  [0.36, 0.34, 0.27],
  [0.79, 0.14, 0.21],
].map(([x, z, r]) => v(x, z, r))
const altitude = 1.02,
  level = -0.52
const height = (x: number, z: number) =>
  level + 0.13 * Math.sin(2.1 * x + 1.6 * z) + 0.055 * Math.cos(4 * z - 2 * x)
const fragment = /*glsl*/ `
  uniform vec3 puffs[6];
  uniform float shift, slope;
  varying vec3 local, n, dye;
  varying float field;
  void main(){
    vec2 sampleAt=local.xz+vec2(slope*(${altitude}-local.y)-shift,0.);
    float edge=100.;
    for(int i=0;i<6;i++) edge=min(edge,length(sampleAt-puffs[i].xy)-puffs[i].z);
    float sunThrough=mix(.055,1.,smoothstep(-.09,.11,edge));
    float light=max(0.,dot(normalize(n),normalize(vec3(slope,1.,0.))));
    vec3 paint=dye;
    if(field>.5){
      float x=local.x+.18*sin(2.4*local.z);
      float z=local.z+.14*cos(3.*local.x);
      float tile=mod(floor(1.13*x+.56)+2.*floor(z*1.35+.32),5.);
      paint=tile<1.?vec3(.69,.46,.095):tile<2.?vec3(.37,.57,.125):
        tile<3.?vec3(.13,.33,.079):tile<4.?vec3(.35,.47,.057):vec3(.17,.43,.20);
      float furrow=sin(57.*(tile<2.?x:z));
      paint*=.9+.10*furrow;
      float road=min(abs(x),abs(z+.03));
      paint=mix(vec3(.86,.61,.32),paint,smoothstep(.04,.064,road));
      vec2 yard=vec2(abs(local.x)-1.05,local.z);
      paint*=.53+.47*smoothstep(.16,.4,length(yard));
    }
    vec3 result=paint*(vec3(.19,.28,.46)+vec3(1.,.88,.64)*light*sunThrough);
    result=mix(result,vec3(.40,.66,.89),smoothstep(1.2,4.35,-local.z));
    gl_FragColor=vec4(result,1.);
    #include <colorspace_fragment>
  }`

export function cloudFarms(root: Holder) {
  const land = group(root)
  land.rotation.x = 0.435
  land.updateMatrixWorld(true)
  const uniforms = {
    puffs: { value: puffs },
    slope: { value: 0 },
    shift: { value: 0 },
    toLand: { value: land.matrixWorld.clone().invert() },
  }
  if (root.parent instanceof T.Scene) root.parent.background = new T.Color(0xaacff2)
  const material = new T.ShaderMaterial({
    uniforms,
    fragmentShader: fragment,
    vertexShader: /*glsl*/ `
    uniform mat4 toLand;
    attribute vec4 pigment;
    varying vec3 local,n,dye;
    varying float field;
    void main(){
      mat4 m=toLand*modelMatrix;
      local=(m*vec4(position,1.)).xyz;
      n=mat3(m)*normal;
      dye=pigment.rgb;
      field=pigment.a;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }
  `,
  })
  function part(geometry: T.BufferGeometry, x: number, y: number, z: number, color?: number) {
    const c = new T.Color(color ?? 0),
      count = geometry.attributes.position.count
    const data = new T.Float32BufferAttribute(new Float32Array(count * 4), 4)
    for (let i = 0; i < count; i++) data.setXYZW(i, c.r, c.g, c.b, color === undefined ? 1 : 0)
    geometry.setAttribute('pigment', data)
    return mesh(land, geometry, v(x, y, z), material)
  }
  const fields = new T.PlaneGeometry(12, 12, 168, 160).rotateX(-Math.PI / 2)
  const pos = fields.attributes.position
  for (let i = 0; i < pos.count; i++) pos.setY(i, height(pos.getX(i), pos.getZ(i)))
  fields.computeVertexNormals()
  part(fields, 0, 0, 0)
  for (const x of [-1.05, 1.05]) {
    const y = height(x, 0)
    const roof = x < 0 ? 0xec4838 : 0x337ec1
    part(new T.BoxGeometry(0.48, 0.4, 0.36), x, y + 0.035, 0, 0xffe6ba)
    const gable = new T.Shape().moveTo(-0.24, 0.23).lineTo(0.24, 0.23).lineTo(0, 0.37).closePath()
    part(new T.ExtrudeGeometry(gable, { depth: 0.36, bevelEnabled: false }), x, y, -0.18, 0xffe6ba)
    for (const side of [-1, 1]) {
      part(new T.BoxGeometry(0.36, 0.055, 0.47), x + 0.142 * side, y + 0.3, 0, roof).rotation.z = -side * 0.51
    }
    part(new T.BoxGeometry(0.105, 0.18, 0.018), x, y + 0.108, 0.182, 0x563027)
    part(new T.BoxGeometry(0.085, 0.2, 0.095), x + 0.14, y + 0.36, -0.1, 0xa05d49)
  }
  for (let i = 0; i < 65; i++) {
    const x = rand(7 + i * 19) * 8 - 4,
      z = rand(3 + i * 8) * 5 - 2.6
    if (Math.abs(x) < 0.3 || Math.abs(z) < 0.35 || (Math.abs(Math.abs(x) - 1.05) < 0.5 && z > -0.42)) continue
    const y = height(x, z),
      h = 0.14 + 0.26 * rand(i * 3)
    part(new T.ConeGeometry(h * 0.35, h, 7), x, y + h * 0.38, z, i % 2 ? 0x296245 : 0x318765)
  }
  const guide = group(land, v(0, altitude))
  for (const { x, y: z, z: r } of puffs) {
    const cloud = sphere(guide, v(x, 0, z), r, 0xf6fcff)
    cloud.scale.y = 0.61
  }
  const dots = Array.from({ length: 22 }, () => sphere(land, v(), 0.023, glow(0xffde77)))
  return (cm: number, tilt: number) => {
    const x = cm / 100,
      slope = Math.tan(tilt * deg)
    uniforms.shift.value = guide.position.x = x
    uniforms.slope.value = slope
    for (const [i, dot] of dots.entries()) {
      const drop = i * 0.09
      dot.position.set(x - slope * drop, altitude - drop, 0)
      dot.visible = dot.position.y > height(dot.position.x, 0)
    }
    const drift = -slope * (altitude - level)
    return tilt
      ? 'On level ground · ' +
          Math.abs(drift).toFixed(2) +
          ' m ' +
          (drift < 0 ? 'left' : 'right') +
          ' of cloud center'
      : 'On level ground · directly below the cloud'
  }
}
