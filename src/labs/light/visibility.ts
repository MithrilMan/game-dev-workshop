import type { Study } from '../../worlds/primitives'
import {
  T,
  panel,
  shape,
  bar,
  ball,
  mint,
  sunGold,
  paper,
  rose,
  slate,
  rad,
  pct,
  type Point,
  arrow,
  arc,
  guide,
} from './kit'

const ground = -1.21
function floor(root: T.Group) {
  shape(root, new T.BoxGeometry(6.1, 0.15, 0.82), 0, ground - 0.1, -0.12, slate)
  for (let i = -5; i <= 5; i++)
    bar(root, [i * 0.5, ground - 0.16, 0.32], [i * 0.5, ground - 0.04, 0.32], 0.008, 0x849bc2)
}
function horizon({ root, a, b }: Study) {
  floor(root)
  const start: Point = [-2.65, ground, 0.24]
  const angles = [Math.atan2(a * 0.01, 1.94), Math.atan2(b * 0.01, 4.13)]
  const high = angles[0] >= angles[1] ? 0 : 1
  for (let i = 0; i < 2; i++) {
    const h = (i === 0 ? a : b) * 0.01
    const x = i === 0 ? -0.71 : 1.48
    shape(
      root,
      new T.BoxGeometry(0.52, h, 0.36),
      x + 0.26,
      ground + h / 2,
      -0.11,
      i === high ? 0xaa6353 : slate,
    )
    bar(root, start, [x, ground + h, 0.24], 0.014, i === high ? sunGold : 0x8292bf)
    ball(root, [x, ground + h, 0.24], 0.054, i === high ? sunGold : paper, false)
  }
  const t = angles[high]
  const len = Math.min(5.52 / Math.cos(t), 2.56 / Math.sin(t))
  arrow(root, start, [start[0] + Math.cos(t) * len, ground + Math.sin(t) * len, 0.27], sunGold)
  shape(root, new T.TorusGeometry(0.78, 0.017, 6, 36, t), start[0], ground, 0.28, mint, false)
  ball(root, start, 0.08, sunGold, false)
  return (high ? 'Far' : 'Near') + ' ridge sets a ' + (t / rad).toFixed(1) + '° horizon'
}

function slice({ root, a, b }: Study) {
  floor(root)
  const p: Point = [0, ground, 0.18]
  shape(root, new T.BoxGeometry(0.37, 1.28, 0.38), a * 0.01 + 0.185, ground + 0.64, -0.11, slate)
  let seen = 0,
    total = 0
  for (let i = 0; i < 63; i++) {
    const t = ((i - 31) * Math.PI) / 64,
      x = Math.sin(t),
      y = Math.cos(t)
    const w = Math.max(0, Math.cos(t - b * rad))
    const blocked = x > 0 && a * 0.01 * y < 1.28 * x
    const radius = 0.49 + 1.94 * w
    total += w
    if (!blocked) seen += w
    bar(
      root,
      [0.23 * x, ground + 0.23 * y, 0.18],
      [x * radius, ground + y * radius, 0.18],
      0.014,
      w === 0 ? slate : blocked ? rose : mint,
    )
    if (w > 0 && blocked) ball(root, [x * radius, ground + y * radius, 0.18], 0.03, rose, false)
  }
  arrow(root, p, [Math.sin(b * rad) * 2.59, ground + Math.cos(b * rad) * 2.59, 0.23], paper)
  ball(root, p, 0.083, paper, false)
  return 'Visible slice weight ' + pct(seen / total)
}

function hemisphere({ id, a, b, root }: Study) {
  const ambient = id === 136
  const r = ambient ? 0.62 : b * 0.01
  const obs = new T.Vector3(ambient ? 1.06 : a * 0.01, ambient ? 1.05 : 1.22, 0)
  const radius = ambient ? a * 0.01 : 2.33,
    count = ambient ? b : 78
  const o = new T.Vector3(0, ground, 0)
  const sum = new T.Vector3()
  floor(root)
  ball(root, obs.clone().add(o).toArray(), r, slate)
  let open = 0
  for (let i = 0; i < count; i++) {
    // Pair opposite azimuths so a clear hemisphere has exactly zero lateral bend.
    const phi = ambient ? i * 2.399963 : Math.floor(i / 2) * 2.399963 + (i % 2) * Math.PI,
      f = ambient ? (i + 0.5) / count : (2 * Math.floor(i / 2) + 1) / count
    const y = ambient ? Math.sqrt(f) : f,
      d = Math.sqrt(1 - y * y)
    const v = new T.Vector3(d * Math.sin(phi), y, d * Math.cos(phi))
    const dot = obs.dot(v)
    const delta = dot * dot - obs.lengthSq() + r * r
    const reach = delta > 0 && dot > 0 ? dot - Math.sqrt(delta) : Infinity
    const hit = reach <= radius
    if (!hit) {
      open++
      sum.add(v)
    }
    const end = v.multiplyScalar(Math.min(radius, reach)).add(o).toArray()
    bar(root, o.toArray(), end, 0.0085, hit ? rose : 0x357c91)
    ball(root, end, hit ? 0.046 : 0.029, hit ? rose : mint, false)
  }
  if (!ambient) {
    bar(root, o.toArray(), [0, ground + 2.55, 0], 0.017, paper)
    const bent = sum.normalize()
    arrow(root, o.toArray(), bent.clone().multiplyScalar(2.53).add(o).toArray(), sunGold)
    return (
      'Bent ' +
      Math.round(Math.acos(Math.min(1, bent.y)) / rad) +
      '° from vertical · ' +
      open +
      ' / ' +
      count +
      ' clear rays'
    )
  }
  return 'Blocked rays ' + (count - open) + ' / ' + count + ' · ' + pct(1 - open / count) + ' occlusion'
}

function overhang({ root, a, b }: Study) {
  const end = 2.61 - a * 0.01
  shape(root, new T.BoxGeometry(a * 0.01, 0.42, 0.65), end + a * 0.005, 0.78, 0, slate)
  shape(root, new T.BoxGeometry(0.41, 2.14, 0.65), 2.75, -0.08, 0, slate)
  floor(root)
  let close = 0
  for (let i = 0; i < 6; i++) {
    const x = -2.29 + 0.79 * i,
      y = -0.24 + 0.42 * Math.sin(i * 0.68)
    const max = b * 0.01,
      d = Math.min(2.545 - x, Math.hypot(Math.max(0, end - x), Math.max(0, 0.57 - y)))
    const r = Math.min(max, d)
    const color = max > d ? rose : mint
    if (max > d) close++
    for (const axis of ['x', 'y'] as const) {
      const shell = arc(root, [x, y, 0], r, color, 0.008)
      shell.rotation[axis] = 1.16
      shell.material.transparent = true
      shell.material.opacity = 0.48
    }
    if (max > d) {
      const request = arc(root, [x, y, -0.02], max, paper)
      request.material.transparent = true
      request.material.opacity = 0.43
    }
    arc(root, [x, y, 0], r, color)
    ball(root, [x, y, 0], 0.043, paper, false)
  }
  return close + ' / 6 probes limited by surface clearance'
}

function cascades({ root, a, b }: Study) {
  const parts = [0, a / 100, 0.72, 1],
    colors = [mint, 0x87a5ff, sunGold]
  const to = (d: number, u: number): Point => [(0.32 + 2.52 * d) * u, -1.31 + 2.62 * d, 0.18]
  for (let i = 0; i < 3; i++) {
    const near = parts[i],
      far = parts[i + 1],
      color = colors[i]
    for (let n = 0; n <= b; n++) {
      const k = n / b,
        depth = near + (far - near) * k
      bar(root, to(near, k * 2 - 1), to(far, k * 2 - 1), 0.006, color)
      bar(root, to(depth, -1), to(depth, 1), n === 0 || n === b ? 0.024 : 0.006, color)
    }
    for (const sign of [-1, 1]) bar(root, to(near, sign), to(far, sign), 0.017, color)
  }
  shape(root, new T.ConeGeometry(0.18, 0.25, 3), 0, -1.46, 0, paper, false)
  return (a / b).toFixed(2) + ' m per near depth cell · ' + ((72 - a) / b).toFixed(2) + ' m per middle cell'
}
function cast(s: Study) {
  const { id, a, b, root } = s,
    soft = id === 143
  const height = soft ? a * 0.01 : 0.96
  const lightX = soft ? 0 : b * 0.01,
    sourceWidth = soft ? b * 0.01 : 2.4
  const n = soft ? 64 : a
  // Receiver in the lower strip. The cross section above uses the same dimensions.
  panel(
    s,
    `
  if(p.y<-.64){
    vec2 receiver=vec2(p.x,(p.y+1.11)*2.03);
    float count=0.;
    for(int i=0;i<64;i++){
      if(i>=int(num))break;
      float u=(float(i)+.5)/num;
      vec2 emitter=vec2(offset,0.);
      if(isDisk){
       float theta=2.39996*float(i);
       emitter+=widthOfLight*.5*sqrt(u)*vec2(cos(theta),sin(theta));
       if(length(mix(receiver,emitter,height/2.))>.48)count++;
      }else{
       emitter.x+=(u-.5)*widthOfLight;
       vec3 origin=vec3(receiver.x,0.,receiver.y);
       vec3 direction=normalize(vec3(emitter.x,2.,0.)-origin);
       if(sphere(origin,direction,vec3(0.,height,0.),.39)<.0)count++;
      }
    }
    rgb=mix(vec3(.016,.023,.052),vec3(.62,.44,.28),count/num);
    rgb*=1.-.08*grid(receiver*3.,.03);
    if(!isDisk)rgb=mix(rgb,foam,ridge(length(receiver)-.12,.025));
  }
  `,
    'uniform float num,offset,widthOfLight,height;uniform bool isDisk;',
    {
      num: { value: n },
      offset: { value: lightX },
      widthOfLight: { value: sourceWidth },
      height: { value: height },
      isDisk: { value: soft },
    },
  )
  const floorY = -0.63,
    top = 1.37
  shape(root, new T.BoxGeometry(sourceWidth, 0.085, 0.14), lightX, top, 0.16, sunGold, false)
  shape(root, new T.BoxGeometry(6, 0.027, 0.1), 0, floorY, 0.15, paper, false)
  if (soft) {
    shape(root, new T.CylinderGeometry(0.48, 0.48, 0.076, 32), 0, floorY + height, 0.23, 0xe47250)
    for (const sign of [-1, 1])
      for (const side of [-1, 1]) {
        const x = sign * sourceWidth * 0.5
        const d = (side * 0.48 - x) / (2 - height)
        const len = Math.min(2, (3.08 - Math.sign(d) * x) / Math.max(0.00001, Math.abs(d)))
        bar(root, [x, top, 0.15], [x + len * d, top - len, 0.15], 0.011, side === sign ? mint : sunGold)
      }
    const spread = (height * sourceWidth) / (2 - height)
    const core = Math.max(0, (1.92 - height * sourceWidth) / (2 - height))
    return (
      'Edge spread ' +
      spread.toFixed(2) +
      ' m · ' +
      (core > 0 ? 'fully dark core ' + core.toFixed(2) + ' m' : 'no fully dark core')
    )
  }
  ball(root, [0, floorY + height, 0.16], 0.39, slate)
  let seen = 0
  for (let j = 0; j < a; j++) {
    const x = lightX + ((j + 0.5) / a - 0.5) * sourceWidth
    const slope = Math.atan(x / 2),
      cos = Math.cos(slope),
      sin = Math.sin(slope)
    const disc = 0.39 ** 2 - (height * sin) ** 2
    const reach = disc >= 0 ? height * cos - Math.sqrt(disc) : 2 / cos
    if (disc < 0) seen++
    bar(root, [0, floorY, 0.17], [reach * sin, floorY + reach * cos, 0.17], 0.014, disc >= 0 ? rose : mint)
  }
  ball(root, [0, floorY, 0.19], 0.06, paper, false)
  return 'Visible at the ring ' + seen + ' / ' + a + ' · ' + pct(seen / a)
}

function march({ root, a, b }: Study) {
  const y0 = -0.77,
    h = a * 0.01,
    dx = Math.cos(b * rad),
    dy = Math.sin(b * rad)
  const start: Point = [-2.55, y0, 0]
  const max = 5.1 / dx
  const end: Point = [start[0] + dx * max, y0 + dy * max, 0]
  ball(root, [0, y0 + h, 0], 0.5, slate)
  ball(root, start, 0.067, paper, false)
  ball(root, end, 0.095, sunGold, false)
  let distance = 0,
    i = 0
  for (; i < 48 && distance < max; i++) {
    const x = start[0] + dx * distance,
      y = y0 + dy * distance
    const d = Math.hypot(x, y - y0 - h) - 0.5
    ball(root, [x, y, 0.06], d < 0.005 ? 0.079 : 0.043, d < 0.005 ? rose : sunGold, false)
    if (d < 0.005) break
    // Keep the drawn portion of a clearance circle inside the viewport.
    const segments: Point[][] = []
    for (let j = 0; j <= 96; j++) {
      const t = (Math.PI * 2 * j) / 96
      const point: Point = [x + d * Math.cos(t), y + d * Math.sin(t), 0.06]
      if (Math.abs(point[0]) < 3.12 && Math.abs(point[1]) < 1.54) {
        if (!segments.length) segments.push([])
        segments.at(-1)!.push(point)
      } else if (segments.at(-1)?.length) segments.push([])
    }
    for (const seg of segments)
      if (seg.length > 1) {
        const line = new T.Line(
          new T.BufferGeometry().setFromPoints(seg.map((p) => new T.Vector3(...p))),
          new T.LineBasicMaterial({ color: sunGold }),
        )
        root.add(line)
      }
    distance += d
  }
  const stop = Math.min(max, distance)
  bar(root, start, [start[0] + dx * stop, y0 + dy * stop, 0], 0.015, distance >= max ? mint : rose)
  if (distance < max)
    for (let t = distance + 0.1; t < max; t += 0.2) {
      const u = Math.min(max, t + 0.1)
      bar(root, [start[0] + dx * t, y0 + dy * t, 0], [start[0] + dx * u, y0 + dy * u, 0], 0.012, slate)
    }
  return (
    (distance >= max ? 'Lamp reached' : i === 48 ? 'Step budget exhausted' : 'Blocked') + ' · ' + i + ' steps'
  )
}
function capsule(s: Study) {
  const { a, b, root } = s
  const x = a * 0.01,
    theta = b * rad
  panel(
    s,
    `
   if(p.y<-.76){
    vec2 q=vec2(p.x,(p.y+1.13)*2.35);
    // Use one torso footprint and distributed samples down the arms and legs.
    float shadow=.34*exp(-sq(length(q)/.61));
    for(int i=-1;i<=1;i+=2){
     float signX=float(i);
     float angle=radians(b);
     for(int j=0;j<14;j++){
      float t=float(j)/13.;
      float r=.17+.36*t;
      float d=distance(q,vec2(signX*mix(a*.01,.19,t),0.));
      shadow+=.102*exp(-sq(d/r))/(1.+1.8*t);
      float arm=signX*(.43+.75*t*cos(angle));
      float height=1.64+.75*t*sin(angle);
      shadow+=.12*exp(-sq(distance(q,vec2(arm,.03))/(.12+.205*height)))/sq(height);
     }
    }
    rgb=vec3(.14,.28,.36)*(1.-min(.94,shadow));
   }
  `,
  )
  const limb = (p: Point, q: Point, r: number, c: number) => {
    bar(root, p, q, r, c, true)
    ball(root, p, r, c)
    ball(root, q, r, c)
  }
  for (const sign of [-1, 1]) {
    const foot: Point = [sign * x, -1.08, 0.24]
    limb([sign * 0.19, -0.17, 0.23], foot, 0.133, slate)
    const wrist = sign * (0.43 + 0.75 * Math.cos(theta)),
      level = 0.56 + 0.75 * Math.sin(theta)
    limb([sign * 0.43, 0.56, 0.27], [wrist, level, 0.27], 0.11, mint)
    guide(root, [wrist, level, 0.12], [wrist, -1.11, 0.12], mint)
  }
  limb([0, -0.12, 0.24], [0, 0.54, 0.24], 0.31, 0xb27550)
  ball(root, [0, 1.07, 0.27], 0.29, sunGold)
  return 'Foot spacing ' + 2 * a + ' cm · five proxy capsules'
}

export function visibility(s: Study) {
  switch (s.id) {
    case 134:
      return horizon(s)
    case 135:
      return slice(s)
    case 136:
    case 138:
      return hemisphere(s)
    case 137:
      return overhang(s)
    case 139:
      panel(
        s,
        `
    vec2 q=p;
    float t=atan(q.y,q.x);
    float r=length(q);
    float channel=min(abs(r-1.08),abs(r-.76-.14*sin(t*8.)));
    channel=min(channel,abs(abs(q.x)-1.89+.19*cos(q.y*5.)));
    float w=a*.006;
    float pit=1.-smoothstep(w,w+.036,channel);
    float slope=clamp((-dFdx(pit)+dFdy(pit))*1.6,-.52,.62);
    vec3 plate=vec3(.43,.21,.076)*(.56+.48*noise(p*16.)+.58*st.y);
    float flecks=cloud(q*28.);
    float deposited=pit*smoothstep(.03,.72,flecks)*b*.01;
    rgb=mix(plate*(1.-.84*pit+slope),foam*(.61+.28*flecks),deposited);
    rgb+=gold*ridge(r-.23,.036);
  `,
      )
      return 'Nominal groove width ' + s.a + ' mm'
    case 141:
      return cascades(s)
    case 143:
    case 146:
      return cast(s)
    case 144:
      return march(s)
    default:
      return capsule(s)
  }
}
