import { sequence } from './geometry'
import { hoop, type SetPiece } from './stage'

export const neon: SetPiece = {
  sky: 0x47166c,
  camera: (t, v) => [
    [v === 1 ? 1.8 : v === 2 ? -2 : 0, v === 1 ? 1.2 : v === 2 ? 3.7 : 1.75, 7 - 10 * t],
    [0, 2.1, -13 - 10 * t],
  ],
  build(b) {
    const r = sequence(261)
    b.tag = 1
    b.box(0, -0.1, -19, 8, 0.2, 60, 0x55516a)
    b.tag = 0
    const signs = ['*ff1e78', '*06edf6', '*fe7026', '*9251ff']
    for (const s of [-1, 1]) {
      b.box(s * 5, 0.07, -18, 2, 0.14, 60, 0x363753)
      for (let i = 0; i < 13; i++) {
        const z = 8 - i * 4,
          light = signs[(i + (s > 0 ? 1 : 0)) % 4]
        b.box(s * 7, 4, z, 4, 8 + r() * 13, 3.98, 0x201c39)
        b.box(s * 5, 1.56, z, 0.14, 2.72, 3.5, 0x1d254e)
        for (let j = 0; j < 7; j++) {
          b.box(s * 4.85, 3.6 + j * 1.35, z, 0.12, 0.19, 3.98, 0x34304c)
          for (let k = 0; k < 4; k++)
            b.box(
              s * 4.9,
              4.18 + j * 1.35,
              z - 1.42 + 0.92 * k,
              0.09,
              0.75,
              0.72,
              r() > 0.65 ? light : 0x211c47,
            )
        }
        for (let k = 0; k < 6; k++)
          b.box(s * 4.86, 1.57, z - 1.45 + k * 0.58, 0.07, 2.42, 0.51, k % 2 ? 0x443175 : 0x274771)
        b.box(s * 4.64, 2.96, z, 0.84, 0.12, 3.95, light)
        b.box(s * 4.55, 0.19, z, 0.55, 0.054, 3.63, light)
        b.box(s * 4.06, 4.7, z, 1.24, 2.72, 0.24, 0x120f2e)
        b.box(s * 4.06, 4.7, z + 0.13, 1.12, 2.56, 0.04, light)
        b.box(s * 4.06, 4.7, z + 0.17, 0.98, 2.4, 0.05, 0x140a39)
        if (i % 2) hoop(b, s * 4.06, 4.94, z + 0.22, 0.34, 0.052, light, 10)
        for (let k = 0; k < (i % 2 ? 3 : 6); k++) {
          b.box(s * 4.06, 3.78 + k * 0.36, z + 0.23, 0.46 + r() * 0.32, 0.079, 0.04, light)
          b.box(s * 4.06 + 0.19 * Math.sin(k), 3.88 + k * 0.36, z + 0.23, 0.065, 0.24, 0.051, light)
        }
        b.pole(s * 4.24, 0, z, 2.1, 0.07, 0x15192e)
        b.pole(s * 4.24, 1.36, z, 0.74, 0.075, light)
      }
    }
    for (let i = 0; i < 5; i++) {
      const z = -3 - i * 8
      b.box(0, 6.3, z, 10, 0.21, 0.23, 0x1f142b)
      for (let j = -5; j <= 5; j++) b.pole(j * 0.78, 5.78, z, 0.49, 0.096, signs[i % 2], 0.096)
    }
    b.box(0, 5, -39, 15, 12, 2, 0x211438)
    hoop(b, 0, 4, -37.9, 2.8, 0.26, '*ff3581')
  },
  extra(b) {
    b.tag = 2
    for (let i = 0; i < 570; i++) b.face('*8adfff', [0, 0, 0], [0, 0, 0], [0, 0, 0])
  },
  update(g, t) {
    const r = sequence(614),
      a = g.getAttribute('position')
    for (let i = 0; i < a.count; i += 3) {
      const x = r() * 9 - 4.5,
        y = 8 - ((r() * 8 + 105 * t) % 8),
        z = 8 - r() * 30
      a.setXYZ(i, x, y, z)
      a.setXYZ(i + 1, x + 0.013, y, z)
      a.setXYZ(i + 2, x + 0.046, y + 0.28, z)
    }
    a.needsUpdate = true
  },
  fragment: `
 a=0.;
 if(tag==2.&&!on(16))discard;
 if(tag==1.){
 a=.31;
 vec2 q=p.xz;
 if(on(1)){
 float mark=max(1.-smoothstep(.05,.074,abs(abs(q.x)-3.58)),(1.-smoothstep(.08,.106,abs(q.x)))*step(.45,fract(q.y*.31)));
 c=mix(c,vec3(.99,.74,.31),mark*smoothstep(.22,.41,noise(q*22.)));
 }
 if(on(2)){
 float wet=smoothstep(.16,.66,noise(q*vec2(1.52,.88)+t*1.9)+t*.29);
 c*=1.-wet*.76;
 c+=wet*vec3(.078,.013,.1);
 }
 }else if(lit>.5){c=tint;a=1.;}
 else c*=.64+.35*abs(N.x);
 c=mix(c,vec3(.25,.084,.44),smoothstep(6.,49.,distance(eye,p))*.84);
 `,
  post: `
 vec2 q=uv-.5;
 if(on(64))uv=.5+q*(.87+.34*dot(q,q));
 raw=texture2D(image,uv);c=raw.rgb;p=at(uv);
 if(raw.a>.19&&raw.a<.47&&on(4)){
 vec3 ray=reflect(normalize(p-eye),vec3(0,1,0));
 float rough=on(8)?noise(p.xz*vec2(2.,11.)):0.;
 ray.xz+=rough*vec2(noise(p.xz*32.)-.5,noise(p.zx*27.)-.5)*.24;
 vec3 refl=vec3(.065,.04,.12);
 float s=.12;
 for(int i=0;i<38;i++){
 vec3 cur=p+s*ray;vec2 hit=projectUV(cur);
 if(any(greaterThan(abs(hit-.5),vec2(.5))))break;
 vec3 front=at(hit);
 if(length(cur-eye)>length(front-eye)&&front.y>.04){
 vec2 spread=vec2(.011,.019)*rough;
 refl=(texture2D(image,hit).rgb*2.+texture2D(image,hit+spread).rgb+texture2D(image,hit-spread).rgb)*.25;break;
 }
 s+=.24+.089*s;
 }
 c=mix(c,refl,.78-rough*.32);
 }
 if(on(32)){
 vec3 glow=vec3(0.);
 for(int i=0;i<24;i++){
 float a=float(i)*2.39996;vec4 tap=texture2D(image,uv+vec2(.58*cos(a),sin(a))*(float(i)+1.)*.00245);
 glow+=tap.rgb*step(.85,tap.a)*step(texture2D(depth,uv+vec2(.58*cos(a),sin(a))*(float(i)+1.)*.00245).r,.99999);
 }
 c+=glow*.066;
 }
 if(on(128)){
 vec2 offset=q*dot(q,q)*.024;
 c.rb+=(vec2(texture2D(image,uv+offset).r,texture2D(image,uv-offset).b)-raw.rb)*.83;
 }`,
}
