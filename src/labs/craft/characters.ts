import * as T from 'three'
import { random, type Study } from '../../worlds/primitives'
import {
  PI,
  turn,
  cos,
  sin,
  box,
  surface,
  shape,
  tube,
  disc,
  nest,
  flat,
  rod,
  orb,
  mix,
  glsl,
  canvas,
  cyan,
  coral,
  gold,
  ink,
  milk,
  petrol,
  sky,
} from './kit'

function automaton(parent: T.Group, hue: number, contrast: number, helm: number, paint = 1, solid = false) {
  const dark = flat(ink)
  const shade = (color: number) => (solid ? dark : color)
  for (const sign of [-1, 1]) {
    const x = sign * (0.28 + contrast * 0.07)
    box(parent, shade(0x465577), x, -0.69, 0, 0.26, 0.56, 0.47, 0.09)
    box(parent, shade(petrol), x, -0.97, 0.09, 0.43, 0.27, 0.68, 0.09)
    const arm = sign * (0.58 + contrast * 0.26)
    box(parent, shade(0x465577), arm, -0.02, -0.06, 0.24, 0.68, 0.36, 0.1)
    box(parent, shade(petrol), arm, -0.34, 0, 0.29, 0.25, 0.42, 0.06)
    const pad = nest(parent, sign * (0.58 + contrast * 0.26), 0.31, 0)
    pad.rotation.z = sign * (contrast - 1) * 0.19
    box(pad, shade(0x67758e), 0, 0, 0, 0.42 + contrast * 0.26, 0.46, 0.61, 0.09)
    if (paint) box(pad, shade(hue), 0, 0.05, 0.22, (0.45 + contrast * 0.26) * paint, 0.38, 0.28, 0.05)
  }
  tube(
    parent,
    shade(0x414967),
    0,
    -0.055,
    0,
    0.57 + 0.2 * contrast,
    0.43 - 0.12 * Math.abs(contrast),
    0.95,
    6,
  ).rotation.y = PI / 6
  const badgeZ = 0.46 + contrast * 0.13
  box(parent, shade(milk), 0, 0.02, badgeZ, 0.52, 0.33, 0.27, 0.06)
  disc(parent, shade(hue === coral ? ink : petrol), 0, 0.02, badgeZ + 0.139, 0.147, hue === coral ? 3 : 4)
  tube(parent, shade(ink), 0, 0.51, 0, 0.2, 0.24, 0.31, 12)
  const head = nest(parent, 0, 0.85, 0)
  head.scale.setScalar(helm)
  box(head, shade(milk), 0, 0, 0, 0.98, 0.69, 0.78, 0.2)
  box(head, shade(ink), 0, -0.015, 0.34, 0.86, 0.37, 0.27, 0.12)
  for (const x of [-0.17, 0.17]) box(head, solid ? dark : flat(gold), x, 0.0, 0.486, 0.11, 0.15, 0.03, 0.015)
}
function ridge(root: T.Group, base: number, c: number, z: number, phase: number) {
  const s = new T.Shape()
  s.moveTo(-1, -1)
  for (let i = 0; i <= 12; i++)
    s.lineTo(-1 + i / 6, base + 0.16 * sin(0.7 * i + phase) + 0.22 * random(i + phase))
  s.lineTo(1, -1)
  shape(root, new T.ShapeGeometry(s), flat(c), 0, 0, z)
}
function valley(
  root: T.Group,
  skyColor: number,
  horizon: number,
  slope: number,
  route: number,
  sunColor = 0xfffadc,
) {
  surface(root, flat(skyColor), 0, 0, -0.4, 2, 2)
  disc(root, flat(mix(skyColor, sunColor, 0.7)), 0.4, 0.56, -0.32, 0.225).scale.x =
    root.scale.y / root.scale.x
  ridge(root, 0.05, horizon, -0.25, 1)
  ridge(root, -0.3, slope, -0.16, 18)
  // Beacon and the path end at the same horizon.
  box(root, flat(slope), 0, -0.01, -0.1, 0.16, 0.46, 0.03)
  disc(root, flat(slope), 0, 0.2, -0.08, 0.14, 3).rotation.z = PI / 2
  box(root, flat(route), 0, 0.09, 0.01, 0.038, 0.12, 0.02)
  const s = new T.Shape()
  s.moveTo(-0.45, -1)
  s.bezierCurveTo(0.4, -0.54, -0.46, -0.55, -0.03, -0.21)
  s.lineTo(0.03, -0.21)
  s.bezierCurveTo(-0.19, -0.55, 0.65, -0.56, 0.29, -1)
  shape(root, new T.ShapeGeometry(s), flat(route), 0, 0, 0.02)
  for (const side of [-1, 1])
    for (let i = 0; i < 4; i++) {
      const h = 0.53 + random(i + side * 7) * 0.54
      const x = side * (0.43 + i * 0.15)
      for (let j = 0; j < 3; j++) {
        const crown = disc(
          root,
          flat(slope),
          x,
          -0.57 + h * (0.12 + j * 0.23),
          0.08,
          (0.15 - j * 0.025) * h,
          3,
        )
        crown.rotation.z = PI / 2
        crown.scale.x = 2.3
      }
    }
}
function plank(row: number, chips: number) {
  return canvas(
    (ctx) => {
      ctx.fillStyle = '#92502e'
      ctx.fillRect(0, 0, 512, 128)
      for (let i = 0; i < 120; i++) {
        const x = random(i + 2) * 512,
          y = random(i + 127) * 128
        ctx.strokeStyle = i % 3 ? '#5c222760' : '#ffb65c80'
        ctx.lineWidth = random(i + 129) * 4 + 1
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.quadraticCurveTo(x + 31, y - 8, x + 108 * random(i), y + 5)
        ctx.stroke()
      }
      ctx.strokeStyle = '#572432'
      ctx.lineWidth = 7
      ctx.strokeRect(0, 0, 512, 128)
      // Bake both halves of each painted bevel into the same UVs as the grain.
      for (let i = 0; i < chips; i++) {
        const seed = i + row * 132
        const x = 10 + 480 * random(seed)
        const y = 7 + random(seed + 47) ** 2 * 36
        const w = 9 + random(seed + 62) * 29
        for (const shadow of [1, 0]) {
          ctx.fillStyle = shadow ? '#5d2427' : i % 3 ? '#ffdb91' : '#f79544'
          ctx.beginPath()
          ctx.moveTo(x, y + shadow * 3)
          ctx.lineTo(x + w * 0.3, y - 4 + shadow * 3)
          ctx.lineTo(x + w, y - 3 + shadow * 3)
          ctx.lineTo(x + w * 0.58, y + 3 + shadow * 3)
          ctx.fill()
        }
      }
    },
    512,
    128,
  )
}

export function characters({ root, id, a, b, sun }: Study) {
  const u = a / 100,
    v = b / 100
  if (id === 1) {
    for (const s of [-1, 1]) {
      const g = nest(root, s * 1.52, -0.04, 0)
      automaton(g, cyan, -s * u, 0.7 + 0.65 * v)
      tube(g, petrol, 0, -1.2, 0, 1.05, 1.13, 0.14, 28)
    }
    return a ? 'Broad guard · Tapered scout' : 'Matching silhouettes'
  }
  if (id === 2) {
    surface(root, flat(0xffdf96), 0, 0, -1.3, 6.12, 3.1)
    const g = nest(root, -0.39, -0.07)
    g.rotation.y = -b * turn
    automaton(g, cyan, 0, 0.9, 1, true)
    const x = 0.14 + 1.68 * u
    rod(g, flat(ink), 0.11, [0.53, 0.29, 0.45], [x, 0.0, 0.81])
    tube(g, flat(ink), x, -0.04, 0.81, 0.034, 0.034, 2.24)
    tube(g, flat(ink), x, 1.24, 0.81, 0, 0.16, 0.46, 5)
    return 'Sentry facing ' + b + '° · ' + Math.round(x * 100) + ' cm reach'
  }
  if (id === 3) {
    const g = nest(root)
    g.scale.set(2.77, 1.39, 1)
    const gray = (n: number) => Math.round(n) * 0x10101
    valley(g, gray(128 + 99 * u), gray(128 - 12 * u), gray(128 - 96 * u), gray(32 + 223 * v), gray(255))
    return (
      'Sky / ridge / land / path · ' +
      [128 + 99 * u, 128 - 12 * u, 128 - 96 * u, 32 + 223 * v].map((n) => Math.round(n)).join(' / ')
    )
  }
  if (id === 4) {
    for (let i = 0; i < 3; i++) {
      const g = nest(root, 2.07 * (i - 1), 0)
      g.scale.set(0.98, 1.31, 1)
      const t = i === 2 ? u : 0
      const tint = (c: number, d: number) => (i === 1 ? mix(c, 0x030833, v * 0.94) : mix(c, d, t))
      valley(
        g,
        tint(0x699feb, 0xffab5d),
        tint(0x4165a1, 0xc35b4c),
        tint(0x183e70, 0x712a55),
        tint(0x96edff, 0xffffae),
        tint(0xfffadc, 0xffefb5),
      )
    }
    return 'Approach · Descent · Arrival'
  }
  if (id === 6) {
    const g = nest(root)
    g.scale.set(3.2, 1.55, 1)
    valley(g, 0x2a7195, 0x355b80, 0x274265, 0x428ea8)
    const halfGap = u * 1.54
    const goal = nest(root, v * 0.2, 0.2, 0.17)
    shape(goal, new T.OctahedronGeometry(0.34), flat(gold)).scale.y = 1.65
    shape(goal, new T.OctahedronGeometry(0.18), flat(milk), 0, 0, 0.32).scale.y = 1.65
    for (const sign of [-1, 1]) {
      const tower = nest(root, v * 1.4 + sign * (1.82 + halfGap), -0.33, 0.89)
      box(tower, ink, sign * 0.68, 0, 0, 5, 2.74, 0.33)
      for (let j = 0; j < 3; j++) box(tower, petrol, sign * 0.68, 1.35 - j * 0.8, 0.16, 5, 0.15, 0.19)
      for (let k = 0; k < 11; k++) box(tower, ink, sign * (-1.6 + 0.45 * k), 1.4, 0, 0.31, 0.42, 0.35)
      for (let k = 0; k < 7; k++)
        box(tower, flat(0xe38b55), sign * (-1.47 + 0.73 * k), 0.94, 0.18, 0.09, 0.35, 0.035)
    }
    const clearance = halfGap - Math.abs(v * 1.2)
    const state = !halfGap || clearance <= -0.34 ? 'hidden' : clearance < 0.34 ? 'partly visible' : 'clear'
    return Math.round(halfGap * 200) + ' cm opening · Beacon ' + state
  }
  if (id === 11) {
    sun.position.set(6 * sin(b * turn), 4, 6 * cos(b * turn))
    const g = nest(root, 0, -0.16)
    g.rotation.set(0.21, -0.31, 0)
    const chips = Math.round(36 * u)
    for (let j = 0; j < 5; j++) {
      const y = j * 0.4 - 0.78
      const wood = new T.MeshStandardMaterial({ map: plank(j, chips), roughness: 0.92 })
      box(g, wood, 0, y, 0, 3.68, 0.388, 1.63, 0.045)
    }
    for (const x of [-1.52, 1.52]) {
      box(g, 0x395375, x, 0, 0, 0.32, 2.11, 1.74, 0.055)
      for (let j = 0; j < 4; j++) orb(g, gold, x, -0.74 + 0.5 * j, 0.88, 0.058)
    }
    box(g, ink, 0, 0.28, 0.88, 3.73, 0.11, 0.07)
    box(g, gold, 0, 0.19, 0.95, 0.5, 0.68, 0.14, 0.075)
    disc(g, flat(ink), 0, 0.2, 1.032, 0.087)
    return chips + ' brush marks per plank · Key light ' + b + '°'
  }
  if (id === 12) {
    for (const j of [0, 1]) {
      disc(root, flat(0x263953), j ? 1.56 : -1.56, 0, -0.03, 1.34)
      surface(
        root,
        glsl(
          `
      vec3 paint(vec2 uv){
        vec2 p=uv*2.-1.;float r=length(p);
        if(r>.96)discard;
        float detail=sin(49.*atan(p.y,p.x)+r*7.)*.09;
        vec3 col=mix(vec3(.018,.73,.68),vec3(.01,.025,.077),smoothstep(.42,.91,r)+detail);
        if(r<.43)col=vec3(.002,.008,.024);
        if(r>.87)col=vec3(.05,.085,.16);
        vec2 d=abs(p-vec2(sin(a),cos(a))*.49);
        float soft=exp(-dot(d,d)*28.);
        float star=1.-smoothstep(.54,.6,sqrt(d.x)+sqrt(d.y));
        col+=vec3(.89,.99,1.)*mix(soft*1.4,star,side*b);
        col+=vec3(.05,.21,.23)*pow(max(0.,-p.y),2.);
        return col;
      }`,
          a * turn,
          v,
          j,
        ),
        j ? 1.56 : -1.56,
        0,
        0,
        2.68,
        2.68,
      )
    }
    return 'Soft catchlight · Shaped glint'
  }
  if (id === 14) {
    surface(root, flat(sky), 0, 0, -1.7, 6.1, 2.95)
    const g = nest(root)
    g.rotation.set(0.19, b * turn, 0.06)
    const hull = new T.MeshBasicMaterial({ side: T.BackSide, color: ink })
    function shell(geometry: T.BufferGeometry, x: number, y: number, z: number, color: number) {
      shape(g, geometry, color, x, y, z)
      const outer = geometry.clone(),
        p = outer.getAttribute('position'),
        n = outer.getAttribute('normal')
      for (let j = 0; j < p.count; j++)
        p.setXYZ(
          j,
          p.getX(j) + n.getX(j) * a * 0.01,
          p.getY(j) + n.getY(j) * a * 0.01,
          p.getZ(j) + n.getZ(j) * a * 0.01,
        )
      shape(g, outer, hull, x, y, z)
    }
    shell(new T.SphereGeometry(1.05, 48, 32), 0, 0, 0, petrol)
    for (const s of [-1, 1]) shell(new T.SphereGeometry(0.34, 24, 16), s * 1.04, 0.05, 0, coral)
    const eye = orb(g, ink, 0, 0.14, 0.83, 0.68)
    eye.scale.set(1.1, 0.73, 0.41)
    for (const s of [-1, 1]) orb(g, flat(gold), s * 0.26, 0.18, 1.087, 0.093)
    return a + ' mm shell · Paint edges stay internal'
  }
  if (id === 18) {
    const hue = new T.Color().setHSL(b / 360, 0.86, 0.52, T.SRGBColorSpace).getHex()
    for (let i = 0; i < 3; i++) automaton(nest(root, (i - 1) * 2.02, 0), i === 1 ? coral : hue, 0, 0.95, u)
    return 'Squad · Rival · Squad'
  }
  if (id === 19) {
    for (const sign of [-1, 1])
      for (let i = 0; i < 6; i++) {
        const plus = [0, 3, 5].includes(i),
          x = (i - 2.5) * 0.98,
          y = sign * 0.71
        const g = nest(root, x, y)
        tube(g, ink, 0, 0, 0, 0.48, 0.52, 0.21, 6).rotation.x = PI / 2
        disc(g, flat(plus ? 0xff6859 : mix(0x39e6ac, 0xff6859, u)), 0, 0, 0.125, 0.395, 6)
        if (sign < 0 && v) {
          if (plus)
            for (const d of [0, PI / 2])
              box(g, flat(ink), 0, 0, 0.145, 0.49 * v, 0.15 * v, 0.02).rotation.z = d
          else shape(g, new T.RingGeometry(0.138 * v, 0.251 * v, 24), flat(ink), 0, 0, 0.156)
        }
      }
    return 'Color alone · Symbols below (+ pickup, ○ hazard)'
  }
  if (id === 20) {
    const g = nest(root)
    g.scale.set(2.87, 1.34, 1)
    valley(g, 0x344972, 0x30506b, 0x244061, 0x3f7390)
    for (const s of [-1, 1]) {
      box(root, flat(0x89b4c0), s * 2.88, 0, 0.2, 0.025, 2.69, 0.035)
      box(root, flat(0x89b4c0), 0, s * 1.34, 0.2, 5.8, 0.025, 0.035)
    }
    shape(root, new T.RingGeometry(0.051, 0.076, 24), flat(milk), 0, 0, 0.38)
    const x = sin(a * turn) * cos(b * turn),
      y = sin(b * turn),
      z = cos(a * turn) * cos(b * turn)
    const f = Math.min(2.57 / (Math.abs(x) || 0.00001), 1.04 / (Math.abs(y) || 0.00001)),
      on = z > 0 && 2.1 / z <= f
    const scale = on ? 2.1 / z : f
    const m = nest(root, x * scale, y * scale, 0.57)
    if (on) {
      disc(m, flat(gold), 0, 0, 0, 0.25, 4)
      disc(m, flat(ink), 0, 0, 0.02, 0.14, 4)
    } else {
      disc(m, flat(gold), 0, 0, 0, 0.27, 3).rotation.z = Math.atan2(y, x)
      rod(root, flat(milk), 0.014, [0, 0, 0.4], [x * f, y * f, 0.4])
    }
    return z <= 0 ? 'Behind viewer · Bearing retained' : on ? 'Objective inside view' : 'Clamped to safe area'
  }
  throw Error('Missing art direction experiment')
}
