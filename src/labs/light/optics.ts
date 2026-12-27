import type { Study } from '../../worlds/primitives'
import {
  T,
  panel,
  shape,
  bar,
  ball,
  arrow,
  guide,
  mint,
  sunGold,
  paper,
  rose,
  slate,
  rad,
  pct,
  type Point,
} from './kit'
import { ocean } from './ocean'
const mirrorBall = /* glsl */ `
vec3 room(vec3 d,float side){
 vec3 base=mix(vec3(.016,.09,.16),vec3(.27,.064,.013),side);
 vec3 light=mix(vec3(.14,.66,1.),gold,side);
 float window=rect(d.xy-vec2(mix(-.51,.44,side),.25),vec2(.21,.56));
 return base*(.6+.6*d.y)+light*(window+.24*pow(max(0.,d.y),8.))+.18*step(.97,cos(d.x*14.+side*5.));
}
vec3 orbNormal(vec2 p,float r){return normalize(vec3(p,sqrt(max(0.,r*r-dot(p,p)))));}
`
function cube({ root, a, b }: Study) {
  const ray = new T.Vector3(
    Math.sin(a * rad) * Math.cos(b * rad),
    Math.sin(b * rad),
    Math.cos(a * rad) * Math.cos(b * rad),
  )
  const hit = ray.clone().divideScalar(Math.max(...ray.toArray().map(Math.abs)))
  const index = hit.toArray().findIndex((t) => Math.abs(t) > 0.9999999)
  const names = ['X', 'Y', 'Z']
  const face = (hit.getComponent(index) < 0 ? '−' : '+') + names[index]
  const wire = [rose, mint, sunGold]
  const group = new T.Group()
  root.add(group)
  group.rotation.set(0.34, -0.53, 0.06)
  group.scale.setScalar(0.91)
  for (let k = 0; k < 3; k++)
    for (const sign of [-1, 1]) {
      const m = new T.Mesh(
        new T.PlaneGeometry(2, 2),
        new T.MeshBasicMaterial({
          color: wire[k],
          opacity: k === index && sign === Math.sign(hit.getComponent(k)) ? 0.24 : 0.036,
          transparent: true,
          side: T.DoubleSide,
          depthWrite: false,
        }),
      )
      m.position.setComponent(k, sign)
      if (k === 0) m.rotation.y = Math.PI / 2
      if (k === 1) m.rotation.x = Math.PI / 2
      group.add(m)
      const grid = new T.GridHelper(2, 4, wire[k], wire[k])
      grid.material.transparent = true
      grid.material.opacity = 0.35
      grid.rotation.x = Math.PI / 2
      m.add(grid)
    }
  const tip = hit.toArray() as Point
  arrow(group, [0, 0, 0], tip, paper)
  ball(group, [0, 0, 0], 0.07, paper, false)
  ball(group, tip, 0.08, wire[index], false)
  // Show the local coordinates next to the 3D cube.
  group.position.x = -1.24
  const uv = hit.toArray().filter((_, i) => i !== index)
  const x = 1.62
  shape(root, new T.BoxGeometry(1.86, 1.86, 0.05), x, 0, 0, wire[index]).material.color.multiplyScalar(0.24)
  for (let i = -2; i <= 2; i++) {
    bar(root, [x + i * 0.46, -0.92, 0.05], [x + i * 0.46, 0.92, 0.05], 0.008, wire[index])
    bar(root, [x - 0.92, i * 0.46, 0.05], [x + 0.92, i * 0.46, 0.05], 0.008, wire[index])
  }
  ball(root, [x + 0.92 * uv[0], 0.92 * uv[1], 0.1], 0.095, paper, false)
  return (
    face +
    ' face · ' +
    names
      .filter((_, i) => i !== index)
      .map((n, i) => n + ' ' + uv[i].toFixed(2))
      .join(' · ')
  )
}

function glider({ root, a, b }: Study) {
  for (const sign of [-1, 1]) {
    const plane = new T.Group()
    plane.position.y = sign * a * 0.01
    plane.rotation.z = sign * b * rad
    plane.scale.set(0.94, sign * 0.74, 0.84)
    root.add(plane)
    const hull = new T.ConeGeometry(0.18, 1.63, 6)
    hull.rotateX(Math.PI / 2)
    shape(plane, hull, 0, 0, 0.35, paper)
    for (const side of [-1, 1]) {
      const wing = shape(
        plane,
        new T.BoxGeometry(1.41, 0.082, 0.48),
        side * 0.67,
        0.02,
        0.08,
        side < 0 ? rose : sunGold,
      )
      wing.rotation.y = 0.35 * side
      wing.rotation.z = side * 0.16
      shape(plane, new T.BoxGeometry(0.4, 0.13, 0.51), 0.18 * side, 0.064, 0.46, slate)
      bar(plane, [side * 0.67, 0.13, -0.04], [side * 0.67, 0.13, 0.37], 0.109, paper, true)
      ball(plane, [side * 0.67, 0.13, 0.37], 0.082, slate)
      const tip: Point = [side * 1.29, 0.237, -0.16]
      ball(plane, tip, 0.055, paper, false)
      if (sign > 0) {
        const { x, y } = plane.localToWorld(new T.Vector3(...tip))
        guide(root, [x, -y, -0.6], [x, y, -0.6], side < 0 ? rose : sunGold)
      }
    }
    shape(plane, new T.BoxGeometry(0.1, 0.45, 0.39), 0, 0.22, -0.31, rose)
    plane.traverse((item) => {
      if (sign < 0 && item instanceof T.Mesh) item.material.color.multiplyScalar(0.34)
    })
  }
  shape(root, new T.BoxGeometry(6.08, 0.025, 0.04), 0, 0, 0.42, mint, false)
  for (let i = -8; i <= 8; i++) bar(root, [i * 0.34, -0.035, 0.42], [i * 0.34, 0.035, 0.42], 0.009, paper)
  return 'Mirror separation ' + 2 * a + ' cm at the center'
}

function lens(s: Study) {
  const { root, a, b } = s
  const top = 1.23,
    floor = top - b * 0.01
  const sample = (x: number) => top + 0.001 * a * Math.sin(6 * x)
  const trace = (x: number) => {
    const t = Math.atan(0.006 * a * Math.cos(x * 6))
    const out = t - Math.asin(Math.sin(t) / 1.33)
    return x + Math.tan(out) * (sample(x) - floor)
  }
  const bins = 96,
    counts = Array<number>(bins).fill(0)
  for (let i = 0; i < 2200; i++) {
    const end = trace(-2.95 + (5.9 * i) / 2199)
    const bin = Math.floor(((end + 3) * bins) / 6)
    if (bin >= 0 && bin < bins) counts[bin]++
  }
  for (let i = 0; i < 60; i++) {
    const x = -2.95 + (5.9 * i) / 59
    const p: Point = [x, sample(x), 0]
    if (i) bar(root, [x - 5.9 / 59, sample(x - 5.9 / 59), 0], p, 0.014, mint)
    bar(root, p, [trace(x), floor, 0], 0.007, sunGold)
  }
  const offset = floor - 0.11
  const mean = counts.reduce((sum, n) => sum + n, 0) / bins
  for (let i = 0; i < bins; i++) {
    const power = counts[i] / mean
    const tile = shape(
      root,
      new T.BoxGeometry(6 / bins, 1.48 + offset, 0.12),
      ((i + 0.5) / bins - 0.5) * 6,
      (offset - 1.48) / 2,
      0,
      mint,
      false,
    )
    tile.material.color.setRGB(0.018 + 0.28 * power, 0.11 + 0.27 * power, 0.22 + 0.18 * power)
  }
  return 'Peak intensity ' + (Math.max(...counts) / mean).toFixed(1) + '× the mean'
}

export function optics(s: Study) {
  const { a, b, id } = s
  switch (id) {
    case 98:
      panel(
        s,
        `
   vec3 norm=orbNormal(p,1.18),r=reflect(vec3(0.,0.,-1.),norm);
   float beacon=rect(p-vec2(a*.01,1.32),vec2(.28,.11));
   rgb=ink+.11*sky(vec3(p*.32,.4))+gold*beacon;
   vec3 source=normalize(vec3(b*.01,1.32,1.65));
   vec3 chrome=sky(r)*.34+gold*2.*pow(sat(dot(r,source)),52.);
   rgb=mix(rgb,chrome,step(length(p),1.18));
   rgb+=gold*ridge(p.y-1.32,.009)*.29;
   vec2 recorded=abs(p-vec2(b*.01,1.32))-vec2(.34,.15);
   rgb+=foam*ridge(max(recorded.x,recorded.y),.016);
  `,
        mirrorBall,
      )
      return Math.abs(a - b) + ' cm from the captured beacon position'
    case 99:
      panel(
        s,
        `
   float x=a*.01;
   vec2 q=p-vec2(x,0.);
   float mixWeight=sat(.5+a/b);
   vec3 n=orbNormal(q,.89);
   vec3 r=reflect(vec3(0.,0.,-1.),n);
   rgb=room(vec3(p*.32,.5),step(0.,p.x))*.53;
   rgb+=foam*ridge(p.x,.011)*.48;
   rgb=mix(rgb,mix(room(r,0.),room(r,1.),mixWeight)+.022,step(length(q),.89));
  `,
        mirrorBall,
      )
      return 'Copper room weight ' + pct(Math.min(1, Math.max(0, 0.5 + a / b)))
    case 100:
      return cube(s)
    case 101:
      return glider(s)
    case 102:
      panel(
        s,
        `
   vec3 n=orbNormal(p,1.26),r=reflect(vec3(0.,0.,-1.),n);
   vec3 lamp=4.*normalize(vec3(sin(radians(b)),.38,cos(radians(b))));
   vec3 tangent=normalize(cross(r,abs(r.y)<.99?vec3(0.,1.,0.):vec3(1.,0.,0.)));
   vec3 bitangent=cross(r,tangent);
   vec3 sum=vec3(0.);
   float start=hash(floor(gl_FragCoord.xy))*.61;
   for(int i=0;i<18;i++){
    float theta=2.39996*float(i)+start*9.;
    float spread=sqrt((float(i)+start)/18.)*a*.009;
    vec3 ray=normalize(r+(cos(theta)*tangent+sin(theta)*bitangent)*spread);
    float hit=sphere(n*1.26,ray,lamp,1.);
    sum+=hit>0.?gold*2.7:sky(ray)*.73;
   }
   rgb=mix(ink+.025, sum/18.,step(length(p),1.26));
   rgb+=ridge(length(p)-1.26,.012)*teal;
  `,
        mirrorBall,
      )
      return '18 secondary rays · spread up to ' + Math.round(Math.atan(a * 0.009) / rad) + '°'
    case 103:
      panel(
        s,
        `
   float d=st.x*a*.01;
   vec3 energy=exp(-d*vec3(b*.025,.48,.12));
   vec3 stripes=p.y>.45?vec3(1.,.07,.02):p.y<-.45?vec3(.07,.31,1.):vec3(.19,1.,.23);
   float pattern=step(.49,fract(p.x*1.34+.25*p.y));
   rgb=energy*mix(stripes,foam,pattern*.84);
   rgb*=1.-.7*ridge(abs(p.y)-.45,.014);
  `,
      )
      return 'Far edge · red ' + pct(Math.exp(-a * 0.00025 * b)) + ' · blue ' + pct(Math.exp(-a * 0.0012))
    case 104:
      panel(
        s,
        `
   vec2 q=p-vec2(-2.65,0.);
   float t=radians(b);
   vec2 r=mat2(cos(t),-sin(t),sin(t),cos(t))*q;
   float light=exp(-sq(r.y/(.1+.2*max(r.x,0.))))*step(0.,r.x);
   float haze=light*a*.022*exp(-a*.007*max(r.x,0.));
   float spark=step(.92,hash(floor(p*15.)))*ridge(length(fract(p*15.)-.5),.09);
   rgb=ink+vec3(.03,.16,.18)*cloud(p*2.)+.66*haze*(vec3(.31,.82,1.)+foam*spark*2.);
   rgb+=gold*rect(r+vec2(.14,0.),vec2(.16,.18));
  `,
      )
      return 'Direct light after 4 m · ' + pct(Math.exp(-a * 0.028))
    case 105:
      return lens(s)
    case 106:
      panel(
        s,
        `
   float t=radians(b);
   float wave=.5+.3*sin(7.*p.y+1.6*sin(p.x*2.5+t)-t)+.2*cos(3.2*p.x-4.*p.y+t);
   float foamMask=smoothstep(a*.01-.04,a*.01+.04,wave-.15*cloud(p*22.));
   rgb=mix(ink,vec3(.02,.53,.59),wave);
   rgb=mix(rgb,foam,foamMask);
  `,
      )
      return 'Foam threshold ' + a + '% · crest height proxy'
    case 107:
      panel(
        s,
        `
    float h=p.x-.33*sin(p.y*3.)+.59*(cloud(p*1.8)-.5)-.01*a;
    float sand=.63+.52*noise(p*84.);
    vec3 beach=mix(vec3(.29,.145,.05),vec3(.98,.68,.33),smoothstep(.0,b*.01,h))*sand;
    vec3 water=mix(vec3(.005,.067,.2),teal,exp(min(0.,h)*1.3));
    rgb=mix(water,beach,smoothstep(-.05,.05,h));
    rgb+=foam*ridge(h+.055,.038)*noise(p*45.);
    rgb+=.2*teal*ridge(h+.4,.018);
  `,
      )
      return 'Nominal wet strip ' + b + ' cm'
    default:
      return ocean(s)
  }
}
