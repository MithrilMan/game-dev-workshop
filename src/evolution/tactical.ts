import { sequence } from './geometry'
import { oval, type SetPiece } from './stage'
export const tactical: SetPiece = {
  prop: {
    file: 'guard.glb',
    scale: 2.48,
    isolateFirst: true,
    placements: [
      { tag: 1, angle: 0.28, position: [-2, 0, -0.62], action: 'Patrol' },
      { tag: 2, angle: -0.38, position: [4.52, 0, -2.62], phase: 1.1 },
      { tag: 12, angle: -0.32, position: [4, 0, 1.2], phase: 3.8 },
      { tag: 22, angle: -0.57, position: [5.41, 0, -5.7], phase: 2.4 },
      { tag: 32, angle: 0.56, position: [-4.5, 0, -3.8], phase: 5.3 },
      { tag: 42, angle: 0.06, position: [0.37, 0, -4.24], phase: 4.6 },
    ],
  },
  ground: 'terrain',
  sky: 0x203438,
  sunlight: { direction: [-0.6, 1, 0.46], span: 16, lastTag: 0 },
  lens: 45,
  camera: (t, v) =>
    v === 3
      ? [
          [5.62, 1.92, 5.26],
          [3.91, 1.32, 1.2],
        ]
      : [
          [
            v === 1 ? 4 : v === 2 ? -2 : 1.9 * Math.sin(t * Math.PI * 2),
            v === 1 ? 7 : v === 2 ? 15 : 10.4,
            v === 1 ? 10 : v === 2 ? 5 : 10,
          ],
          [0, 0, v === 2 ? -1.57 : -0.65],
        ],
  build(b) {
    const r = sequence(193)
    b.box(0, -0.32, -22, 85, 0.53, 50, 0x497558)
    b.box(0, -0.16, -36, 3, 0.32, 29, 0xaea086)
    for (let i = -21; i < 22; i++)
      for (let j = -21; j < 22; j++) {
        const road = Math.abs(i) < 2 || Math.abs(j) < 2
        b.box(i, -0.23, j, 0.982, 0.46, 0.982, road ? 0xb7a784 : r() > 0.5 ? 0x719759 : 0x84a55e)
        if (!road && r() < 0.21)
          for (let k = 0; k < 4; k++) b.pole(i + r() - 0.5, 0, j + r() - 0.5, 0.17, 0.065, 0xc3ca54, 0, 4)
      }
    for (let i = 0; i < 2850; i++) {
      const x = r() * 19 - 9.5,
        z = r() * 17 - 9.5
      if (Math.abs(x) < 1.6 || Math.abs(z) < 1.55) continue
      const h = 0.05 + r() * 0.24
      for (let j = 0; j < 6; j++) {
        const a = j * 2.39
        b.face(
          j % 2 ? 0x8cbe4c : 0x68873b,
          [x, 0, z],
          [x + 0.14 * Math.sin(a), h * r() + 0.04, z + 0.14 * Math.cos(a)],
          [x + 0.062 * Math.cos(a), 0, z - 0.062 * Math.sin(a)],
        )
      }
      if (i % 8 === 0) oval(b, [x, h * 0.7, z], [0.055, 0.061, 0.055], i % 3 ? 0xffc073 : 0xfff9ce, 5, 3)
    }
    for (let i = -13; i <= 13; i++)
      for (const d of [-1, 1])
        if (Math.abs(i) > 1)
          for (let k = 0; k < 2; k++) {
            const offset = i + k * 0.5 - 0.25
            b.box(d * 1.52, 0.012, offset, 0.17, 0.135, 0.475, 0xafa08b)
            b.box(offset, 0.012, d * 1.52, 0.475, 0.135, 0.17, 0xafa08b)
          }
    for (let s of [-1, 1])
      for (let i = 0; i < 56; i++) {
        const x = (i < 41 ? 6.86 + r() * 4.5 : 2.55 + r() * 5.13) * s,
          z = i < 41 ? -9 + r() * 15 : -10.3 - r() * 4.5
        b.pole(x, 0, z, 1.4, 0.15, 0x67423b)
        const h = 2 + r() * 2.2
        for (let j = 0; j < 7; j++) {
          const y = 0.44 + h * j * 0.115,
            w = 1 - j * 0.112
          for (let k = 0; k < 11; k++) {
            const a = k * 0.571 + j * 2
            const pt = (d: number, m: number, l: number): [number, number, number] => [
              x + Math.cos(a + d) * w * m,
              y + l,
              z + Math.sin(a + d) * w * m,
            ]
            const color = [0x155849, 0x217751, 0x428e51, 0x88af4c][Math.floor(j / 2)]
            const len = 0.82 + r() * 0.45,
              droop = r() * 0.29,
              base = pt(0, 0, h * 0.32)
            for (const side of [-1, 1]) {
              const mid = pt(0, 0.62, h * 0.092)
              b.face(color, base, pt(0.24 * side, 0.61, h * 0.05), pt(0, len, -droop), mid)
              for (let a = 1; a < 5; a++) {
                const t = a / 5
                b.face(
                  color,
                  pt(0, t * len, (1 - t) * h * 0.19 - t * droop),
                  pt(0.35 * side * (1 - t), len * t + 0.26, (1 - t) * h * 0.09 - 0.2),
                  pt(0, (t + 0.17) * len, (0.86 - t) * h * 0.19 - t * droop),
                )
              }
            }
          }
        }
      }
    for (const [x, z] of [
      [-2, 0.6],
      [2, -1.65],
    ]) {
      for (const side of [-1, 1]) {
        const end = x + side * 1.28
        for (let l = 0; l < 6; l++) {
          b.box(end, 0.156 + 0.3 * l, z, 0.47, 0.29, 0.864, l % 2 ? 0x777e84 : 0x575367)
        }
        b.box(end, 1.72, z, 0.528, 0.118, 0.938, 0xe2be7e)
        b.box(end, 0.17, z, 0.54, 0.31, 0.92, 0x535363)
      }
      for (const y of [0.04, 1.62]) b.box(x, y, z, 3.04, 0.135, 0.93, 0x967f70)
      for (let j = 0; j < 4; j++)
        for (let i = -1; i <= 1; i++)
          b.box(x + i * 0.98, 0.213 + j * 0.426, z, 0.95, 0.406, 0.8, j % 2 ? 0x637185 : 0x88969c)
      for (let i = -2; i <= 2; i++) b.box(x + i * 0.6, 1.86, z, 0.38, 0.352, 0.81, 0xaab4ae)
    }
  },
  buffer: true,
  functions: `
 vec2 scout(){return vec2(-2.+.75*sin(t*6.2831853),-.62);}
 float gate(vec2 p,vec2 a,vec2 o){
 vec2 d=p-a;
 vec2 inv=1./(d+vec2(.0001));
 vec2 u=(o-vec2(1.47,.41)-a)*inv,v=(o+vec2(1.47,.41)-a)*inv;
 vec2 lo=min(u,v),hi=max(u,v);
 return step(min(1.,min(hi.x,hi.y)),max(0.,max(lo.x,lo.y)));
 }
 float contact(vec2 delta){
   vec2 axis=normalize(vec2(.6,-.46));
   vec2 q=vec2(dot(delta,axis)-.37,dot(delta,vec2(-axis.y,axis.x)));
   return 1.-.77*exp(-dot(q*q,vec2(1.34,4.1)))-.15*exp(-5.*length(delta));
 }
 float vision(vec2 p,vec2 a){
 float v=1.-smoothstep(4.5,4.65,length(p-a));
 if(on(4))v*=gate(p,a,vec2(-2,.6))*gate(p,a,vec2(2,-1.65));
 return v;
 }`,
  vertex: `if(tag==1.)p.x+=scout().x+2.;`,
  fragment: `
 float kindId=tag<10.?1.:2.;
 if(on(2)&&tag>=10.){
 vec2 center=tag<20.?vec2(4.,1.2):tag<30.?vec2(5.41,-5.7):tag<40.?vec2(-4.5,-3.8):vec2(.37,-4.24);
 if(vision(center,scout())<.2&&(!on(8)||vision(center,vec2(4.52,-2.62))<.2))discard;
 }
 if(tag>0.){
   vec3 cloth=texture2D(skin,st).rgb;
   float mask=smoothstep(.04,.22,cloth.r-max(cloth.g*1.6,cloth.b*1.18));
   vec3 faction=kindId==1.?vec3(.015,.94,1.38):vec3(1.37,.11,.015);
   c=mix(cloth,(on(1)?faction:vec3(.73,.7,.62))*(.36+cloth.r),mask);
 }
 vec3 light=normalize(vec3(-.6,1,.46));
 float direct=sat(dot(N,light));
 float sh=shade(p,N);
 if(tag==0.){
 float pat=grain(p.xz*4.2+p.y*.63);
 c*=.64+.61*pat;
 if(p.y>.03&&abs(p.x)<4.0)c*=.39+tile(vec2(p.x+p.z,p.y)*.45,vec2(0,1))*1.36;
 if(p.y<.03){
 float road=1.-smoothstep(1.38,1.58,min(abs(p.x),abs(p.z)));
 vec3 field=tile(p.xz*.25,vec2(1,1));
 vec3 paving=tile(p.xz*.22,vec2(0,1));
 c=mix(field*vec3(1.,1.11,1.15)+.045,paving*vec3(1.6,1.32,1.)+.085,road)*(.79+.39*pat);
 c*=contact(p.xz-scout());
 for(int i=0;i<4;i++){
 vec2 o=i==0?vec2(4.,1.2):i==1?vec2(5.41,-5.7):i==2?vec2(-4.5,-3.8):vec2(.37,-4.24);
 if(!on(2)||vision(o,scout())>=.2||(on(8)&&vision(o,vec2(4.52,-2.62))>=.2))c*=contact(p.xz-o);
 }
 c*=contact(p.xz-vec2(4.52,-2.62));
 }
 }else{
 c+=vec3(.99,.88,.59)*pow(sat(dot(normalize(light+V),N)),25.)*.34;
 c+=vec3(.34,.55,.72)*pow(1.-sat(dot(N,V)),4.)*.29;
 }
 c*=mix(vec3(.48,.54,.79),vec3(1.34,1.18,.88),sh*(.17+.83*direct));
 float visible=vision(p.xz,scout());
 if(on(8))visible=max(visible,vision(p.xz,vec2(4.52,-2.62)));
 if(on(2))c=mix(c*vec3(.36,.44,.69)+vec3(.012,.036,.095),c,visible);
 if(tag>0.){c*=1.09;a=kindId==1.?.91:.67;}else a=.1;
 if(on(16)&&p.y<.03){
 vec2 q=p.xz-vec2(4.,1.2);
 float r=length(q);
 float d=abs(r-2.45);
 float warn=(.27+.21*fract(5.*t))*step(r,2.45)+.78*(1.-smoothstep(.055,.105,d));
 c=mix(c,vec3(1.,.32,.035),sat(warn));
 c+=vec3(.98,.48,.06)*(.5*exp(-8.*d)+step(.75,fract(atan(q.y,q.x)*7.64))*step(abs(d-.2),.08));
 }
 `,
  post: `
 // Keep distant scenery independent of both teams' visibility masks.
 if(texture2D(depth,uv).r>=1.){
   vec3 ray=normalize(p-eye);
   float az=atan(ray.x,-ray.z);
   float ridge=grain(vec2(az*5.,3.))*.19;
   c=mix(vec3(.99,.77,.48),vec3(.37,.63,.74),smoothstep(.0,.32,ray.y));
   c=mix(vec3(.36,.48,.53),c,smoothstep(ridge-.01,ridge,ray.y));
   float nearRidge=.075*grain(vec2(az*8.,2.))+.024*noise(vec2(az*130.,0.));
   c=mix(vec3(.17,.33,.36),c,smoothstep(nearRidge-.006,nearRidge,ray.y));
 }else c=mix(c,vec3(.28,.39,.45),.67*smoothstep(11.,31.,length(p-eye)));
 float ally=texture2D(auxZ,uv).r;
 if(on(32)){
 float selected=0.;
 for(int i=0;i<12;i++){
 float a=float(i)*.523599;vec2 q=uv+vec2(cos(a),sin(a))*vec2(.0031,.0055);
 float u=texture2D(image,q).a;
 selected=max(selected,step(.87,u)*step(u,.97));}
 if(raw.a<.32)c=mix(c,vec3(.12,1.,1.),selected);
 }
 if(on(64)&&ally<.99999&&ally>texture2D(depth,uv).r+.00004)c=mix(c,vec3(.35,.91,1.),.78);
 if(on(128)){
 vec2 goal=projectUV(vec3(25,0,-14))-.5;
 vec2 center=goal/max(abs(goal.x)/.44,abs(goal.y)/.399);
 vec2 local=(uv-.5-center)*vec2(1.7778,1.);
 vec2 dir=normalize(goal*vec2(1.7778,1.));
 float d=length(local),x=dot(local,dir),y=abs(dot(local,vec2(-dir.y,dir.x)));
 if(d<.047)c=vec3(.06,.085,.18);
 if(abs(d-.047)<.004||(abs(x-.019+y)<.008&&y<.024))c=vec3(1.,.8,.12);
 }`,
}
