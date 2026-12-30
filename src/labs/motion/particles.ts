import type { Study } from '../../worlds/primitives'
import * as T from 'three'
import {
  aqua,
  coral,
  gold,
  ink,
  ocean,
  snow,
  violet,
  v,
  mesh,
  sphere,
  ring,
  cuboid,
  line,
  batch,
  glow,
  range,
  cos,
  sin,
  tau,
  rand,
  plane,
  texture,
  arrow,
} from './kit'
import { noise } from './noise'
function burst({ root, a, b }: Study) {
  const frame = b + Math.min(11 - b, Math.floor(a * 0.01 * (12 - b)))
  const atlas = texture(
    (ctx) => {
      for (let i = 0; i < 12; i++) {
        ctx.save()
        ctx.translate(((i % 4) + 0.5) * 128, (Math.floor(i / 4) + 0.5) * 128)
        for (let j = 0; j < 21; j++) {
          const angle = tau * rand(j * 0.28)
          const r = (0.13 + i * 0.08) * (16 + 32 * rand(j * 0.37))
          const x = r * cos(angle),
            y = r * sin(angle) - i * 0.78
          const width = 3 + sin(i * 0.28) * 14 * rand(j * 0.13)
          ctx.fillStyle = i < 2 ? '#fff9cb' : i < 5 ? '#ff8b38' : i < 8 ? '#d35c40' : '#887d92'
          ctx.beginPath()
          ctx.arc(x, y, width, 0, tau)
          ctx.fill()
        }
        if (i < 8) {
          ctx.fillStyle = i <= 4 ? '#ffe689' : '#ffc655'
          ctx.beginPath()
          ctx.arc(0, 0, (8 - i) * 2.1, 0, tau)
          ctx.fill()
        }
        ctx.restore()
      }
    },
    512,
    384,
  )
  const clone = atlas.clone()
  clone.repeat.set(0.25, 1 / 3)
  clone.offset.set((frame % 4) * 0.25, (2 - Math.floor(frame / 4)) / 3)
  const atlasMat = (map: T.Texture) => new T.MeshBasicMaterial({ map, transparent: true, side: T.DoubleSide })
  plane(root, v(-1.51), 2.96, 2.22, atlasMat(atlas))
  for (let i = 0; i < 12; i++) {
    const p = v(-1.51 + ((i % 4) - 1.5) * 0.74, (1 - Math.floor(i / 4)) * 0.74, -0.08)
    cuboid(root, p, 0.71, 0.71, 0.06, i === frame ? gold : ocean)
    if (i === frame) cuboid(root, p.clone().add(v(0, 0, 0.043)), 0.64, 0.64, 0.028, ink)
  }
  ring(root, v(1.48, 0, -0.09), 1.25, 0.025, glow(aqua))
  plane(root, v(1.48), 2.65, 2.65, atlasMat(clone))
  return (
    'Cell ' + (frame + 1) + ' of 12 · row ' + (Math.floor(frame / 4) + 1) + ' · column ' + ((frame % 4) + 1)
  )
}
function dissolve({ root, a, b }: Study) {
  for (const s of [-1, 1]) {
    const m = new T.ShaderMaterial({
      uniforms: { cut: { value: a * 0.01 }, width: { value: b * 0.01 }, mask: { value: s === -1 } },
      vertexShader: `
    varying vec3 p,n;
    void main(){p=position;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
   `,
      fragmentShader:
        noise +
        `
   varying vec3 p,n;
   uniform bool mask;
   uniform float cut,width;
   void main(){
    float h=.6*fbm(3.*p.xy+1.6*p.z)+.4*fbm(5.*p.yz-2.*p.x);
    h=clamp(.5+(h-.5)*1.6+.15*p.y,.002,.998);
    if(!mask&&h<cut)discard;
    vec3 base=mix(vec3(.03,.13,.36),vec3(.02,.95,.81),.55+.45*dot(normalize(n),normalize(vec3(-.4,.74,.5))));
    if(h<cut+width&&cut>0.)base=mix(vec3(1.,.51,.05),vec3(1.,.97,.41),1.-(h-cut)/width);
    gl_FragColor=vec4(mask?vec3(h):base,1.);
   }`,
      side: T.DoubleSide,
    })
    const crystal = mesh(root, new T.IcosahedronGeometry(1.16, 1), v(s * 1.41), m)
    crystal.rotation.set(0.28, 0.35, 0.21)
    ring(root, v(s * 1.41, -1.34, 0.04), 0.68, 0.02, glow(s < 0 ? violet : aqua)).scale.y = 0.14
  }
  return 'Noise field → surviving fragments · threshold ' + (a * 0.01).toFixed(2)
}
function collision({ root, a, b }: Study) {
  const hit = v(-0.72, -1.08)
  const incoming = v(2, -4.4)
  const after = v(incoming.x * (1 - b * 0.01), -incoming.y * a * 0.01)
  const gravity = 5.1
  const trajectory = (t: number, speed: T.Vector3) =>
    hit
      .clone()
      .addScaledVector(speed, t)
      .add(v(0, -0.5 * gravity * t * t))
  const flight = (after.y * 2) / gravity
  const points = range(22).map((i) => trajectory(-i * 0.042, incoming))
  line(root, points, 0.032, glow(violet))
  batch(
    root,
    points.filter((_, i) => !(i % 3)),
    0.058,
    snow,
  )
  if (after.y > 0) {
    const rebound = range(29).map((i) => trajectory((i / 28) * flight, after))
    line(root, rebound, 0.029, glow(aqua))
    batch(
      root,
      rebound.filter((_, i) => !(i % 4)),
      0.053,
      aqua,
    )
  }
  sphere(root, hit, 0.091, glow(gold))
  cuboid(root, v(0, -1.24), 6.2, 0.26, 0.85, ocean)
  const start = hit.clone().add(v(0, 0, 0.25))
  arrow(root, start, start.clone().add(v(0, 0.35 * after.y)), gold)
  arrow(root, start, start.clone().add(v(0.35 * after.x, 0)), coral)
  return 'Outgoing velocity · ' + after.x.toFixed(2) + ' m/s across · ' + after.y.toFixed(2) + ' m/s up'
}
export function particles(s: Study) {
  switch (s.id) {
    case 169:
      return burst(s)
    case 170:
      return dissolve(s)
    default:
      return collision(s)
  }
}
