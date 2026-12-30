import { engravedShield } from './engravedShield'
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
  const stone = ball(root, obs.clone().add(o).toArray(), r, slate)
  if (!ambient) {
    // Leave the average direction visible even if it runs inside the stone.
    stone.material.transparent = true
    stone.material.opacity = 0.72
    stone.material.depthWrite = false
  }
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
    const degrees = Math.round(Math.acos(Math.min(1, bent.y)) / rad)
    const side = Math.abs(bent.x) < 1e-6 ? '' : bent.x > 0 ? ' right' : ' left'
    const along = obs.dot(bent)
    const blocked = along > 0 && obs.lengthSq() - along * along < r * r
    return (
      open + ' of ' + count + ' clear · ' +
      (degrees === 0 ? 'Upright' : degrees + '° tilt' + side) +
      (blocked ? ' · Average hits stone' : ' · Average misses stone')
    )
  }
  return 'Blocked rays ' + (count - open) + ' / ' + count + ' · ' + pct(1 - open / count) + ' occlusion'
}

function cast(s: Study) {
  const { a, b, root } = s
  const height = 0.96,
    lightX = b * 0.01,
    sourceWidth = 2.4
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
      float x=offset+(u-.5)*widthOfLight;
      vec3 origin=vec3(receiver.x,0.,receiver.y);
      vec3 direction=normalize(vec3(x,2.,0.)-origin);
      if(sphere(origin,direction,vec3(0.,height,0.),.39)<.0)count++;
    }
    rgb=mix(vec3(.016,.023,.052),vec3(.62,.44,.28),count/num);
    rgb*=1.-.08*grid(receiver*3.,.03);
    rgb=mix(rgb,foam,ridge(length(receiver)-.12,.025));
  }
  `,
    'uniform float num,offset,widthOfLight,height;',
    {
      num: { value: a },
      offset: { value: lightX },
      widthOfLight: { value: sourceWidth },
      height: { value: height },
    },
  )
  const floorY = -0.63,
    top = 1.37
  shape(root, new T.BoxGeometry(sourceWidth, 0.085, 0.14), lightX, top, 0.16, sunGold, false)
  shape(root, new T.BoxGeometry(6, 0.027, 0.1), 0, floorY, 0.15, paper, false)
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

export function visibility(s: Study) {
  switch (s.id) {
    case 134:
      return horizon(s)
    case 135:
      return slice(s)
    case 136:
    case 138:
      return hemisphere(s)
    case 139:
      return engravedShield(s)
    case 146:
      return cast(s)
    default:
      throw Error('Missing visibility study')
  }
}
