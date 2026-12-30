import { sequence } from './geometry'
import { hoop, type SetPiece } from './stage'

export const neon: SetPiece = {
  ground: 'shops',
  vista: 'signs',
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
        // Project the matching shopfront and pictogram onto the kiosk and sign.
        b.tag = 3 + ((i + (s > 0 ? 1 : 0)) % 2)
        b.box(s * 4.77, 1.51, z, 0.077, 2.63, 3.8, 0xffffff)
        b.tag = 0
        b.box(s * 4.64, 2.96, z, 0.84, 0.12, 3.95, light)
        b.box(s * 4.55, 0.19, z, 0.55, 0.054, 3.63, light)
        b.box(s * 4.06, 4.7, z, 1.24, 2.72, 0.24, 0x120f2e)
        b.box(s * 4.06, 4.7, z + 0.13, 1.12, 2.56, 0.04, light)
        b.box(s * 4.06, 4.7, z + 0.17, 0.98, 2.4, 0.05, 0x140a39)
        b.tag = 5 + ((i + (s > 0 ? 2 : 0)) % 4)
        b.box(s * 4.06, 4.7, z + 0.212, 0.96, 2.39, 0.023, 0xffffff)
        b.tag = 0
        b.pole(s * 4.24, 0, z, 2.1, 0.07, 0x15192e)
        b.pole(s * 4.24, 1.36, z, 0.74, 0.075, light)
      }
    }
    for (let i = 0; i < 5; i++) {
      const z = -3 - i * 8
      b.box(0, 6.3, z, 10, 0.21, 0.23, 0x1f142b)
      for (let j = -5; j <= 5; j++) b.pole(j * 0.78, 5.78, z, 0.49, 0.096, signs[i % 2], 0.096)
    }
    // Suspended power lines, shop canopies and a row of compressor fans.
    for (const s of [-1, 1])
      for (let i = 0; i < 11; i++) {
        const z = 4 - i * 4,
          light = signs[(i + (s === 1 ? 2 : 1)) % 4]
        if (i % 3 !== 1) {
          for (let l = 0; l < 14; l++) {
            const u = z - 1.6 + l * 0.232
            b.tube([s * 4.85, 2.93, u], [s * 3.6, 2.48, u], 0.148, l % 2 ? 0x292041 : 0x752652, 0.148, 6)
            b.box(s * 3.59, 2.38, u, 0.05, 0.22, 0.231, l % 2 ? 0x3e2943 : 0x972d53)
          }
          for (const y of [0.5, 1.05, 1.6]) b.box(s * 4.5, y, z, 0.56, 0.11, 3.04, 0x151628)
          for (let l = 0; l < 13; l++)
            b.pole(s * 4.29, 1.13, z - 1.35 + l * 0.215, 0.18 + r() * 0.33, 0.064, l % 5 ? 0x398192 : light)
          b.box(s * 4.31, 1.54, z, 0.96, 0.04, 3, light)
          b.lamp(s * 3.79, 1.98, z + 1.43, 0.21)
        } else {
          b.box(s * 4.24, 1.15, z, 0.76, 2.16, 1.31, 0x412044)
          b.box(s * 3.84, 1.52, z, 0.05, 1.13, 1.22, light)
          for (let j = 0; j < 3; j++) {
            b.box(s * 3.77, 1.08 + 0.31 * j, z, 0.095, 0.063, 1.22, 0x1e2246)
            for (let k = 0; k < 6; k++)
              b.pole(
                s * 3.74,
                1.12 + 0.31 * j,
                z - 0.49 + k * 0.19,
                0.178,
                0.065,
                k % 2 ? 0xf9ad47 : 0xf54b70,
              )
          }
          b.box(s * 3.794, 0.56, z, 0.066, 0.3, 0.85, 0x100d22)
        }
        for (let j = 0; j < 2; j++) {
          const at = (k: number): [number, number, number] => [
            s * (5 - k * 0.5),
            5.45 + j * 0.5 - Math.sin((k * Math.PI) / 20) * (1.43 + 0.61 * r1),
            z + 0.033 * k + j * 0.36,
          ]
          const r1 = r()
          for (let k = 0; k < 20; k++) b.tube(at(k), at(k + 1), 0.019, 0x141329, 0.019, 4)
          b.box(s * 4.44, 6.42 + j * 1.12, z, 0.88, 0.92, 1.3, 0x36405e)
          b.tube([s * 3.94, 6.42 + j * 1.12, z], [s * 3.97, 6.42 + j * 1.12, z], 0.41, 0x141129, 0.41, 16)
          for (let k = 0; k < 7; k++)
            b.box(s * 3.913, 6.14 + j * 1.12 + k * 0.09, z, 0.045, 0.02, 0.71, 0x78667d)
        }
      }
    // Parked courier coupe with a raked windshield and split rear light bar.
    const x = -2.24,
      z = -8.14
    b.box(x, 0.56, z, 1.94, 0.61, 4.14, 0x141831)
    b.box(x, 0.826, z, 2.01, 0.22, 4.26, 0x973359)
    b.box(x, 0.435, z + 2.1, 2.01, 0.14, 0.24, 0x31304a)
    b.box(x, 0.89, z + 2.144, 1.9, 0.18, 0.066, 0x0b0a1a)
    for (const s of [-1, 1]) {
      b.box(x + s * 0.52, 0.89, z + 2.19, 0.82, 0.055, 0.05, '*ff1849')
      b.box(x + s * 0.73, 0.817, z + 2.19, 0.415, 0.046, 0.05, '*ff1849')
      b.box(x + s * 0.87, 0.37, z, 0.065, 0.044, 3.95, '*ff2060')
      for (const d of [-1, 1]) {
        b.tube(
          [x + s * 0.82, 0.373, z + d * 1.29],
          [x + s * 1.06, 0.373, z + d * 1.29],
          0.366,
          0x0c0a19,
          0.366,
          24,
        )
        b.tube(
          [x + s * 1.06, 0.373, z + d * 1.29],
          [x + s * 1.084, 0.373, z + d * 1.29],
          0.255,
          0x777082,
          0.255,
          16,
        )
      }
      b.face(
        0x24426a,
        [x + s * 0.94, 0.92, z + 1.38],
        [x + s * 0.72, 1.39, z + 0.47],
        [x + s * 0.72, 1.39, z - 0.62],
        [x + s * 0.94, 0.92, z - 1.44],
      )
      b.tube([x + s * 0.94, 0.92, z + 1.38], [x + s * 0.72, 1.39, z + 0.47], 0.05, 0xc14361)
      b.box(x + s * 0.79, 1.13, z + 1.77, 0.086, 0.36, 0.19, 0x2a233e)
    }
    b.face(
      0x451638,
      [x - 0.94, 0.92, z + 1.38],
      [x - 0.72, 1.39, z + 0.47],
      [x + 0.72, 1.39, z + 0.47],
      [x + 0.94, 0.92, z + 1.38],
    )
    b.box(x, 1.39, z - 0.08, 1.5, 0.07, 1.16, 0x7d305d)
    b.box(x, 1.274, z + 1.82, 2.12, 0.069, 0.29, 0x15112d)
    b.box(0, 5, -39, 15, 12, 2, 0x211438)
    hoop(b, 0, 4, -37.9, 2.8, 0.26, '*ff3581')
    // An elevated commuter line crosses the gap between the two blocks.
    for (const z of [-17.2, -18.7]) {
      b.box(0, 4.82, z, 12, 0.24, 0.25, 0x1b1933)
      b.box(0, 4.73, z + 0.14, 12, 0.044, 0.058, '*29daff')
      for (let j = -5; j <= 5; j++) b.box(j, 4.97, z, 0.082, 0.12, 1.1, 0x733773)
    }
    for (let i = 0; i < 4; i++) {
      b.tag = 12
      const x = i * 4.25
      b.box(x, 6.03, -18, 4, 1.78, 1.81, 0x202041)
      b.box(x, 6.96, -18, 4.02, 0.16, 1.77, 0x99638a)
      b.box(x, 5.48, -17.07, 4, 0.29, 0.08, 0xeb4851)
      b.box(x, 5.25, -17.07, 4, 0.066, 0.08, '*ff4266')
      for (let j = -2; j <= 2; j++) {
        b.box(x + j * 0.732, 6.21, -17.07, 0.62, 0.75, 0.063, 0x0b1635)
        b.box(x + j * 0.732, 6.21, -17.02, 0.55, 0.63, 0.03, (i + j) % 3 ? '*ffb971' : '*50cafa')
        b.box(x + j * 0.732, 6.36, -16.99, 0.56, 0.05, 0.04, 0x2d233a)
      }
    }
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
  vertex: `if(tag==12.)p.x+=6.-mod(t*84.+12.,33.);`,
  fragment: `
 a=0.;
 if(tag==2.&&!on(16))discard;
 if(tag==1.){
 a=.31;
 vec2 q=p.xz;
 c*=.39+.29*grain(p.xz*21.);
 if(on(1)){
 float mark=max(1.-smoothstep(.05,.074,abs(abs(q.x)-3.58)),(1.-smoothstep(.08,.106,abs(q.x)))*step(.45,fract(q.y*.31)));
 c=mix(c,vec3(.99,.74,.31),mark*smoothstep(.22,.41,noise(q*22.)));
 }
 if(on(2)){
 float wet=smoothstep(.16,.66,noise(q*vec2(1.52,.88)+t*1.9)+t*.29);
 c*=1.-wet*.76;
 c+=wet*vec3(.078,.013,.1);
 if(on(16)){
   vec2 cell=floor(q*2.7);float age=fract(hash(cell)+t*78.);
   float ring=length(fract(q*2.7)-.5)-age*.45;
   c+=wet*vec3(.17,.48,.72)*(1.-age)*exp(-43.*abs(ring))*step(.6,hash(cell+7.));
 }
 }
 }else if(lit>.5){c=tint;a=1.;}
 else {
 float side=.5+.5*sin(p.z*.82+sign(p.x));
 vec3 shine=mix(vec3(.97,.04,.32),vec3(.01,.71,.99),side);
 c*=.39+.23*abs(N.x)+.31*grain(p.xy*15.+p.z);
 c+=shine*(.05+.31*pow(1.-sat(dot(V,N)),3.)+.09*abs(N.y));
 }
 if(tag>=3.&&tag<12.){
 vec2 shop=vec2(.5+sign(p.x)*(mod(p.z+2.,4.)-2.)/3.8,(p.y-.195)/2.63);
 if(tag>=5.){
 vec2 v=vec2((p.x-sign(p.x)*4.06)/.96+.5,(p.y-3.505)/2.39);
 c=texture2D(vista,vec2((tag-5.+.01+.98*clamp(v.x,0.,1.))*.25,clamp(v.y,.01,.99))).rgb;
 }else c=tile(1.-clamp(shop,0.,1.),vec2(mod(tag-3.,2.),1.));
 a=max(max(c.r,c.g),c.b)>.65?1.:0.;
 }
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
 c=mix(c,refl,.76-rough*.23);
 c+=vec3(.53,.012,.099)*exp(-abs(p.x+2.24)*2.34-abs(p.z+5.)*.81);
 c*=.76+.41*noise(p.xz*vec2(9.,52.));
 }
 if(on(32)){
 vec3 glow=vec3(0.);
 for(int i=0;i<24;i++){
 float a=float(i)*2.39996;vec4 tap=texture2D(image,uv+vec2(.58*cos(a),sin(a))*(float(i)+1.)*.00245);
 glow+=tap.rgb*step(.85,tap.a)*step(texture2D(depth,uv+vec2(.58*cos(a),sin(a))*(float(i)+1.)*.00245).r,.99999);
 }
 c+=glow*.042;
 vec2 lamp=uv-projectUV(vec3(-2.24,.86,-5.95));
 c+=vec3(.87,.014,.134)*exp(-14.*length(lamp*vec2(1.,3.)));
 }
 if(on(128)){
 vec2 offset=q*dot(q,q)*.024;
 c.rb+=(vec2(texture2D(image,uv+offset).r,texture2D(image,uv-offset).b)-raw.rb)*.83;
 }`,
}
