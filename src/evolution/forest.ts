import { sequence } from './geometry'
import { oval, hoop, type SetPiece, type P } from './stage'

export const forest: SetPiece = {
  sky: 0x9beacf,
  camera: (t, v) => [
    [v === 1 ? 2.8 : v === 2 ? -3 : Math.sin(t * 5) * 1.3, v === 1 ? 1.1 : v === 2 ? 4 : 1.75, 9 - t * 5],
    [0, 1.8, -2.8],
  ],
  build(b) {
    const rand = sequence(169)
    b.box(0, -0.26, -9, 80, 0.5, 70, 0x337365)
    for (let i = 0; i < 142; i++) {
      const x = (rand() - 0.5) * 47,
        z = rand() * 37 - 28
      if (Math.abs(x) < (z < -6 ? 1.6 : 4.15)) continue
      const r = 0.2 + rand() * 0.77
      b.pole(x, 0, z, 15, r, rand() < 0.5 ? 0x493255 : 0x30405a, r * 0.55)
      for (let j = 0; j < 5; j++) {
        const u = Math.cos(j * 2.5),
          v = Math.sin(j * 2.5)
        b.tube([x, 1.9, z], [x + u * r * 2.8, 0, z + v * r * 2.8], r * 0.72, 0x443253, 0.1)
        b.tube([x, 3.8 + j * 0.8, z], [x + u * 3, 6 + j * 0.8, z + v * 3], r * 0.52, 0x392740, 0.13)
      }
      oval(b, [x, 7 + rand() * 2, z], [3.6, 2.4, 3.6], rand() > 0.5 ? 0x13796c : 0x1d525b, 7, 4)
    }
    for (let i = 0; i < 36; i++) {
      const z = 8 - i * 0.44
      oval(b, [Math.sin(z) * 0.5, 0.018, z], [0.52 + rand() * 0.64, 0.075, 0.34], 0x819285, 7, 3)
    }
    for (const s of [-1, 1]) {
      for (let i = 0; i < 23; i++) {
        const x = s * (2 + rand() * 3),
          z = 7 - i * 0.66
        oval(b, [x, 0, z], [0.9, rand() * 0.71, 0.85], 0x23505b, 6, 4)
      }
      b.pole(s * 2.1, 0, -3, 3.5, 0.46, 0x255768, 0.32)
      for (let j = 0; j < 6; j++) b.box(s * 2.1, 0.42 + j * 0.54, -3, 0.82, 0.055, 0.82, 0x8cbe83)
    }
    hoop(b, 0, 2.12, -3, 2.04, 0.24, 0x293f5d)
    hoop(b, 0, 2.12, -2.78, 1.96, 0.041, '*7effdf')
    for (let j = 0; j < 12; j++) {
      const a = (j * Math.PI) / 6
      b.pole(1.95 * Math.cos(a), 1.96 + 1.95 * Math.sin(a), -2.65, 0.32, 0.085, '*f9ce79', 0, 4)
    }
    b.tag = 1
    for (let j = 0; j < 370; j++) {
      const x = (rand() - 0.5) * 16,
        z = rand() * 17 - 9
      if (Math.abs(x - Math.sin(z) * 0.52) < 1.07) continue
      b.tag = 1
      for (let k = 0; k < 8; k++) {
        const a = k * 0.785,
          h = 0.27 + rand() * 0.72,
          dx = Math.sin(a) * 0.1,
          dz = Math.cos(a) * 0.1
        const tip: P = [x + dx * 6, h, z + dz * 6]
        b.face(
          rand() < 0.5 ? 0x48ae65 : 0x0f9168,
          [x, 0, z],
          [x + dx * 3 + dz, h * 0.6, z + dz * 3 - dx],
          tip,
          [x + dx * 3 - dz, h * 0.6, z + dz * 3 + dx],
        )
      }
      if (j % 6) continue
      b.tag = 2
      const h = 0.45 + rand() * 0.84
      b.pole(x, 0, z, h, h * 0.185, 0xffddb4, h * 0.14)
      oval(b, [x, h, z], [0.5 * h, 0.31 * h, 0.5 * h], j % 4 ? 0xf6425c : 0xff8438)
      for (let k = 0; k < 7; k++)
        oval(
          b,
          [x + h * 0.32 * Math.cos(k), h * 1.21, z + h * 0.32 * Math.sin(k)],
          [0.071 * h, 0.061 * h, 0.07 * h],
          0xffe6c6,
          5,
          3,
        )
    }
    b.tag = 3
    b.pole(0, 1.71, -2.8, 1.07, 0.52, '*67ffef', 0, 5)
    b.pole(0, 1.71, -2.8, -0.84, 0.52, '*3cdcee', 0, 5)
  },
  vertex: `if(tag==1.&&on(4))p.x+=p.y*.64*sin(p.z*1.6+.6*p.x+26.*t);`,
  fragment: `
 if(tag==1.&&!on(1))discard;
 vec3 L=normalize(vec3(.54,.9,-.6));
 float d=distance(eye,p);
 float leaf=tag==1.?1.:0.;
 c*=.47+.54*max(dot(N,L),0.);
 if(on(2))c*=mix(vec3(.48,.73,.97),vec3(1.45,1.23,.57),smoothstep(.23,.78,noise(p.xz*.58+p.y*.1)));
 if(on(8)&&tag==1.)c+=vec3(.65,.94,.13)*(.25+.75*max(dot(-N,L),0.))*(.6+.4*max(dot(V,-L),0.));
 if(on(16))c*=mix(vec3(.41,.5,.75),vec3(1.),smoothstep(.3,.67,noise(p.xz*.37+t*4.-p.y*.12)));
 if(on(64))c+=vec3(.44,.87,.61)*pow(1.-abs(dot(N,V)),3.)*sat(.4+dot(L,N));
 if(lit>.5)c=tint*(.81+.22*N.y); if(tag==3.)c=tint*(.69+.45*N.x+.25*N.y);
 c+=vec3(.05,.46,.39)*exp(-1.3*length(p-vec3(0,1.71,-2.8)));
 c=mix(c,vec3(.12,.45,.48),1.-exp(-.037*max(0.,d-5.)));
 if(on(32))c=mix(c,vec3(.37,.84,.75),(1.-exp(-.092*max(d-2.,0.)))*exp(-max(0.,p.y)*.45));
 `,
  post: `if(on(128)){
 vec3 ray=normalize(p-eye);float reach=min(length(p-eye),22.);float light=0.;
 for(int i=0;i<16;i++){
 vec3 s=eye+ray*reach*(float(i)+.5)/16.;
 vec2 gap=s.xz+s.y*vec2(-.68,.37);
 light+=smoothstep(.62,.86,noise(gap*1.26))*smoothstep(0.,1.4,s.y);
 }
 c+=vec3(1.,.91,.46)*light*reach*.0035;
 }`,
}
