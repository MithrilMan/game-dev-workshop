import { Batch, sequence } from './geometry'
import { oval, type SetPiece } from './stage'
function knight(b: Batch, x: number, z: number, ally: boolean) {
  const unit = ally ? 0 : z > 0 ? 10 : x > 3 ? 20 : x < 0 ? 30 : 40
  b.tag = unit + (ally ? 1 : 2)
  b.pole(x, 0.04, z, 0.11, 0.63, 0xa9bbc0, 0.64, 16)
  b.pole(x, 0.15, z, 0.86, 0.46, 0xb7afac, 0.29)
  b.box(x, 0.93, z, 0.92, 0.35, 0.47, 0xb9c7d6)
  b.tag = unit + 3
  oval(b, [x, 1.33, z], [0.39, 0.42, 0.38], 0xf1edc3)
  b.box(x, 1.33, z + 0.34, 0.53, 0.105, 0.12, 0x151f36)
  b.tag = unit + (ally ? 1 : 2)
  b.box(x, 1.77, z, 0.146, 0.26, 0.56, 0xaaabab)
  b.box(x - 0.4, 0.73, z + 0.35, 0.54, 0.79, 0.16, 0x949eab)
  b.tag = unit + 3
  b.box(x - 0.4, 0.76, z + 0.447, 0.33, 0.083, 0.05, 0xe9f9ff)
  b.pole(x + 0.46, 0.4, z + 0.18, 1.72, 0.055, 0x5d4740)
  b.pole(x + 0.46, 2, z + 0.18, 0.41, 0.13, 0xffdb75, 0, 4)
  b.tag = 0
}
export const tactical: SetPiece = {
  sky: 0x203438,
  lens: 45,
  camera: (t, v) => [
    [
      v === 1 ? 4 : v === 2 ? -2 : 1.9 * Math.sin(t * 5),
      v === 1 ? 7 : v === 2 ? 15 : 10.4,
      v === 1 ? 10 : v === 2 ? 5 : 10,
    ],
    [0, 0, -0.65],
  ],
  build(b) {
    const r = sequence(193)
    for (let i = -21; i < 22; i++)
      for (let j = -21; j < 22; j++) {
        const road = Math.abs(i) < 2 || Math.abs(j) < 2
        b.box(i, -0.23, j, 0.982, 0.46, 0.982, road ? 0xb7a784 : r() > 0.5 ? 0x719759 : 0x84a55e)
        if (!road && r() < 0.21)
          for (let k = 0; k < 4; k++) b.pole(i + r() - 0.5, 0, j + r() - 0.5, 0.17, 0.065, 0xc3ca54, 0, 4)
      }
    for (let s of [-1, 1])
      for (let i = 0; i < 38; i++) {
        const x = (6 + r() * 5) * s,
          z = -9 + r() * 15
        b.pole(x, 0, z, 1.4, 0.15, 0x67423b)
        for (let j = 0; j < 3; j++)
          b.pole(x, 0.34 + j * 0.69, z, 1.57, 0.96 - 0.18 * j, j % 2 ? 0x186747 : 0x259362, 0, 6)
      }
    for (const [x, z] of [
      [-2, 0.6],
      [2, -1.65],
    ]) {
      for (let j = 0; j < 4; j++)
        for (let i = -1; i <= 1; i++)
          b.box(x + i * 0.98, 0.213 + j * 0.426, z, 0.95, 0.406, 0.8, j % 2 ? 0x637185 : 0x88969c)
      for (let i = -2; i <= 2; i++) b.box(x + i * 0.6, 1.86, z, 0.38, 0.352, 0.81, 0xaab4ae)
    }
    knight(b, 4.52, -2.62, true)
    for (const [x, z] of [
      [4, 1.2],
      [-4.5, -3.8],
      [0.37, -4.24],
      [5.41, -5.7],
    ])
      knight(b, x, z, false)
    knight(b, -2, -0.62, true)
  },
  extra(b) {
    knight(b, -2, -0.62, true)
  },
  buffer: true,
  functions: `
 vec2 scout(){return vec2(-2.+.75*sin(t*7.),-.62);}
 float gate(vec2 p,vec2 a,vec2 o){
 vec2 d=p-a;
 vec2 inv=1./(d+vec2(.0001));
 vec2 u=(o-vec2(1.47,.41)-a)*inv,v=(o+vec2(1.47,.41)-a)*inv;
 vec2 lo=min(u,v),hi=max(u,v);
 return step(min(1.,min(hi.x,hi.y)),max(0.,max(lo.x,lo.y)));
 }
 float vision(vec2 p,vec2 a){
 float v=1.-smoothstep(4.5,4.65,length(p-a));
 if(on(4))v*=gate(p,a,vec2(-2,.6))*gate(p,a,vec2(2,-1.65));
 return v;
 }`,
  vertex: `if(tag>0.&&distance(p.xz,vec2(-2,-.62))<.96)p.x+=scout().x+2.;`,
  fragment: `
 float kindId=mod(tag,10.);
 if(on(2)&&tag>=10.){
 vec2 center=tag<20.?vec2(4.,1.2):tag<30.?vec2(5.41,-5.7):tag<40.?vec2(-4.5,-3.8):vec2(.37,-4.24);
 if(vision(center,scout())<.2&&(!on(8)||vision(center,vec2(4.52,-2.62))<.2))discard;
 }
 if(on(1)){if(kindId==1.)c=vec3(.04,.79,1.);if(kindId==2.)c=vec3(1.,.165,.04);}
 c*=.64+.39*max(dot(N,normalize(vec3(-.6,1,.46))),0.);
 float visible=vision(p.xz,scout());
 if(on(8))visible=max(visible,vision(p.xz,vec2(4.52,-2.62)));
 if(on(2))c=mix(c*vec3(.23,.32,.54)+vec3(.012,.036,.083),c,visible);
 if(tag>0.)a=kindId==1.?.91:kindId==2.?.67:.44;else a=.1;
 if(on(16)&&p.y<.03){
 vec2 q=p.xz-vec2(4.,1.2);
 float r=length(q);
 float d=abs(r-2.45);
 float warn=(.27+.21*fract(5.*t))*step(r,2.45)+.78*(1.-smoothstep(.055,.105,d));
 c=mix(c,vec3(1.,.32,.035),sat(warn));
 }
 `,
  post: `
 float ally=texture2D(auxZ,uv).r;
 if(on(32)){
 float selected=0.;
 for(int i=0;i<12;i++){
 float a=float(i)*.523599;vec2 q=uv+vec2(cos(a),sin(a))*vec2(.0046,.0082);
 float u=texture2D(image,q).a;
 selected=max(selected,step(.87,u)*step(u,.97));}
 if(raw.a<.32)c=mix(c,vec3(.12,1.,1.),selected);
 }
 if(on(64)&&ally<.99999&&ally>texture2D(depth,uv).r+.00004)c=mix(c,vec3(.35,.91,1.),.78);
 if(on(128)){
 vec2 goal=projectUV(vec3(25,0,-14))-.5;
 vec2 center=goal/max(abs(goal.x)/.44,abs(goal.y)/.278);
 vec2 local=(uv-.5-center)*vec2(1.7778,1.);
 vec2 dir=normalize(goal*vec2(1.7778,1.));
 float d=length(local),x=dot(local,dir),y=abs(dot(local,vec2(-dir.y,dir.x)));
 if(d<.047)c=vec3(.06,.085,.18);
 if(abs(d-.047)<.004||(abs(x-.019+y)<.008&&y<.024))c=vec3(1.,.8,.12);
 }`,
}
