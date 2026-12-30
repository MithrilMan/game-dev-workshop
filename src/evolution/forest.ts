import { sequence } from './geometry'
import { oval, hoop, type SetPiece, type P } from './stage'

export const forest: SetPiece = {
  scenery: { file: 'owl.glb', height: 2.33, placements: [{ position: [-2.18, -0.035, 1.04], angle: 1.12 }] },
  vista: 'realms',
  ground: 'terrain',
  sky: 0xfff0b5,
  sunlight: { direction: [0.54, 0.9, -0.6], span: 14, lastTag: 0 },
  camera: (t, v) =>
    v === 3
      ? [
          [-0.45 + 0.6 * t, 1.74, 4.52],
          [-1.85, 1.38, 0.83],
        ]
      : [
          [
            v === 1 ? 2.8 : v === 2 ? -3 : Math.sin(t * 5) * 1.3,
            v === 1 ? 1.1 : v === 2 ? 4 : 1.75,
            9 - t * 5,
          ],
          [0, 1.8, -2.8],
        ],
  build(b) {
    const rand = sequence(169)
    b.box(0, -0.26, -9, 80, 0.5, 70, 0x244b45)
    for (let i = 0; i < 142; i++) {
      const x = (rand() - 0.5) * 47,
        z = rand() * 37 - 28
      if (Math.abs(x) < (z < -6 ? 1.6 : 4.15)) continue
      const r = 0.2 + rand() * 0.77
      b.pole(x, 0, z, 15, r, rand() < 0.5 ? 0x422339 : 0x322339, r * 0.55)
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
      oval(b, [Math.sin(z) * 0.5, 0.018, z], [0.52 + rand() * 0.64, 0.075, 0.34], 0x998e79, 12, 5)
    }
    for (const s of [-1, 1]) {
      for (let i = 0; i < 23; i++) {
        const x = s * (2 + rand() * 3),
          z = 7 - i * 0.66
        const h = rand() * 0.71
        if (Math.hypot(x + 2.18, z - 1.04) < 1.38) continue
        oval(b, [x, 0, z], [0.9, h, 0.85], 0x23505b, 6, 4)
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
    for (let i = 0; i < 46; i++) {
      const a = i * 0.83
      oval(
        b,
        [Math.cos(a) * 7, 9 + (i % 3), -12 + Math.sin(a) * 8],
        [3.56, 2 + (i % 4) * 0.7, 3.43],
        i % 3 ? 0x285846 : 0x206861,
        9,
        5,
      )
    }
    // Fern pinnae, hanging vines and a brass astrolabe frame the clearing.
    for (let i = 0; i < 36; i++) {
      const a = (i * Math.PI) / 18,
        x = Math.cos(a),
        y = Math.sin(a)
      b.tube([x * 2.18, 2.12 + y * 2.18, -2.97], [x * 2.38, 2.12 + y * 2.38, -2.97], 0.09, 0xca9749, 0.032, 5)
    }
    for (const radius of [1.73, 2.24]) hoop(b, 0, 2.12, -2.89, radius, 0.045, 0xffbc50, 56)
    for (let i = 0; i < 85; i++) {
      const x = (rand() - 0.5) * 15,
        z = rand() * 11 - 8
      if (Math.abs(x) < 2) continue
      let u: P = [x, 7, z]
      const end = 1.6 + rand() * 3.5
      for (let j = 1; j <= 16; j++) {
        const v: P = [x + 0.14 * Math.sin(x + j * 0.5), 7 - ((7 - end) * j) / 16, z]
        b.tube(u, v, 0.014, 0x366540, 0.013, 4)
        const s = j % 2 ? 1 : -1
        b.face(
          j % 3 ? 0x398255 : 0x9cab4a,
          u,
          [v[0] + s * 0.155, v[1] + 0.065, z + 0.068],
          [v[0] + s * 0.24, v[1] - 0.175, z],
          [v[0] + s * 0.041, v[1], z],
        )
        u = v
      }
    }
    b.tag = 1
    for (let i = 0; i < 190; i++) {
      const x = rand() * 11 - 5.5,
        z = rand() * 13 - 7
      if (Math.abs(x - Math.sin(z) * 0.5) < 0.97) continue
      const scale = 0.47 + rand() * 0.63
      for (let j = 0; j < 6; j++) {
        const a = j * 2.4 + x,
          u = Math.sin(a),
          v = Math.cos(a)
        const point = (k: number, h: number): P => [
          x + scale * (u * k + v * h),
          scale * (1.34 * k - 0.91 * k * k) + h * 0.13,
          z + scale * (v * k - u * h),
        ]
        for (let l = 0; l < 9; l++) {
          const k = l / 9
          b.face(
            0x619c4a,
            point(k, -0.012),
            point(k, 0.012),
            point(k + 0.125, 0.006),
            point(k + 0.125, -0.006),
          )
          for (const d of [-1, 1])
            b.face(
              j % 2 ? 0x39a167 : 0x87be43,
              point(k, 0),
              point(k + 0.15, d * (0.122 - 0.08 * k)),
              point(k + 0.076, 0),
            )
        }
      }
    }
    for (let j = 0; j < 740; j++) {
      const x = (rand() - 0.5) * 16,
        z = rand() * 17 - 9
      if (Math.abs(x - Math.sin(z) * 0.52) < 1.07) continue
      b.tag = 1
      for (let k = 0; k < 8; k++) {
        const a = k * 0.785,
          h = 0.09 + rand() * 0.27,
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
      if (j % 9) continue
      b.tag = 2
      const h = 0.25 + rand() * 0.53
      if (Math.hypot(x + 2.18, z - 1.04) < 1.19) continue
      b.pole(x, 0, z, h, h * 0.185, 0xffddb4, h * 0.14)
      oval(b, [x, h, z], [0.5 * h, 0.31 * h, 0.5 * h], j % 4 ? 0xfb3144 : 0xff8438, 16, 8)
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
    for (const s of [-1, 1]) {
      b.pole(s * 2.1, 3.8, -3, 0.65, 0.25, '*67ffef', 0, 6)
      b.pole(s * 2.1, 3.8, -3, -0.48, 0.25, '*3cdcee', 0, 6)
    }
    // A window into the other realm. The portal plane writes depth so
    // foreground stems, leaves and shafts still stop at the right surface.
    b.tag = 4
    b.face(0xffffff, [-1.88, 0.24, -3], [1.88, 0.24, -3], [1.88, 4, -3], [-1.88, 4, -3])
    // Each moth shares a hinge between its two scalloped wings.
    for (let i = 0; i < 16; i++) {
      b.tag = 5 + i
      for (const d of [-1, 1]) {
        const outline: P[] = [
          [0, 0, -0.045],
          [d * 0.124, 0, -0.107],
          [d * 0.102, 0, 0.002],
          [d * 0.069, 0, 0.069],
          [0, 0, 0.022],
        ]
        for (let j = 1; j < 4; j++)
          b.face(i % 3 ? '*ffb741' : '*9afaff', outline[0], outline[j], outline[j + 1])
        b.face(0x483357, [d * 0.049, 0.002, -0.059], [d * 0.11, 0.002, -0.085], [d * 0.083, 0.002, -0.034])
      }
      b.tube([0, 0, -0.043], [0, 0, 0.062], 0.008, 0x281737)
    }
  },
  vertex: `if(tag>=5.){
   float wing=sin(350.*t+tag)*1.12;
   p*=1.56;p.y+=abs(p.x)*sin(wing)-p.z*.65;p.x*=cos(wing);
   vec3 center=vec3(2.42*sin(tag*2.7+t*9.),1.38+1.06*sin(t*16.+tag)+.17*cos(t*41.+tag),-.1+1.94*cos(tag*1.9+t*8.));
   // Steer the entire moth around the statue, keeping both wings attached.
   center.x+=1.3*(1.-smoothstep(.2,1.3,abs(center.z-1.04)))*(1.-smoothstep(-2.,-.8,center.x));
   p+=center;
 }
 if(tag==1.&&on(4))p.x+=p.y*.64*sin(p.z*1.6+.6*p.x+26.*t);`,
  fragment: `
 if(tag==1.&&!on(1))discard;
 vec3 L=normalize(vec3(.54,.9,-.6));
 float d=distance(eye,p);
 float sun=shade(p,N);
 vec2 bark=vec2(p.x+p.z,p.y*.17);
 float pat=grain((abs(N.y)<.59?bark:p.xz)*8.);
 if(p.y<.11&&tag==0.){
 vec3 moss=tile(p.xz*.31,vec2(1,1));
 vec3 path=tile(p.xz*.26,vec2(0,1));
 c=mix(moss*vec3(.87,1.22,1.31),path*1.52,step(.51,tint.r));
 }
 c*=(.55+.53*pat)*mix(vec3(.29,.34,.54),vec3(1.3,1.05,.74),(.22+.78*max(dot(N,L),0.))*(.25+.75*sun));
 c*=.68+.32*smoothstep(-.05,.18,p.y);
 if(p.y<.2)c+=vec3(.11,.19,.04)*smoothstep(.42,.75,grain(p.xz*4.))*(.2+.8*sun);
 if(tag==2.)c+=tint*.3;
 if(p.y<.3)c*=.52+.48*smoothstep(.55,1.03,length(p.xz-vec2(-2.18,1.04)));

 if(tag<0.){
   vec3 stone=painted;
   c=stone*(.82+.81*sun*sat(.4+dot(N,L)));
   c+=vec3(.09,.74,.72)*smoothstep(.14,.41,min(stone.g,stone.b)-stone.r);
 }
 if(on(2))c*=mix(vec3(.48,.73,.97),vec3(1.45,1.23,.57),smoothstep(.23,.78,noise(p.xz*.58+p.y*.1)));
 if(on(8)&&tag==1.)c+=vec3(.52,.81,.19)*(.06+.94*max(dot(-N,L),0.))*(.6+.4*max(dot(V,-L),0.));
 if(on(16))c*=mix(vec3(.41,.5,.75),vec3(1.),smoothstep(.3,.67,noise(p.xz*.37+t*4.-p.y*.12)));
 if(on(64)){
 float rimLight=pow(1.-sat(abs(dot(N,V))),tag<0.?2.1:3.);
 c+=vec3(.36,.67,.46)*rimLight*sat(.4+dot(L,N));
 }
 if(lit>.5)c=tint*(.81+.22*N.y); if(tag>=5.&&lit>.5)c=tint*1.52; if(tag==3.){
 vec2 q=vec2(p.x+p.z,p.y);
 float facets=pow(sat(dot(normalize(vec3(.55,.35,.72)),N)),12.);
 c=mix(vec3(.024,.12,.43),vec3(.16,.97,.94),sat(.38+.41*N.x+.36*N.y+.18*grain(q*8.)));
 c+=vec3(.62,.95,1.)*(facets+.75*pow(1.-abs(dot(N,V)),3.));
 }
 vec2 gate=p.xy-vec2(0,2.12);
 float rim=length(gate);
 if(tag==4.){
   if(rim>1.86)discard;
   vec2 lookup=.25+gate*.126+(p.xy-eye.xy)*.016;
   c=texture2D(vista,vec2(lookup.x+.25,clamp(lookup.y,.006,.494))).rgb;
   float arc=atan(gate.y,gate.x);
   float thread=1.69+.043*sin(arc*12.-t*25.);
   float pulse=pow(.5+.5*sin(arc*3.-t*33.),5.);
   c+=vec3(.02,.74,.78)*exp(-7.*abs(rim-1.82));
   c+=vec3(.43,.88,.94)*exp(-64.*abs(rim-thread))*(.2+1.8*pulse);
   c+=vec3(.37,1.,.88)*smoothstep(.88,.96,cos(arc*40.+t*13.))*smoothstep(1.72,1.8,rim);
 }else c+=vec3(.045,.5,.46)*exp(-2.2*length(vec2(rim-2.,p.z+3.)));
 c=mix(c,vec3(.12,.45,.48),1.-exp(-.037*max(0.,d-5.)));
 if(on(32))c=mix(c,vec3(.18,.7,.62),(1.-exp(-.065*max(d-2.,0.)))*exp(-max(0.,p.y)*.45));
 `,
  post: `
 for(int i=0;i<2;i++){
 vec2 bulb=(uv-projectUV(vec3(float(i)*4.2-2.1,3.8,-3.)))*vec2(1.778,1);
 c+=vec3(.04,.77,.71)*exp(-29.*length(bulb));
 }
 if(on(128)){
 vec3 ray=normalize(p-eye);float reach=min(length(p-eye),22.);float light=0.;
 for(int i=0;i<16;i++){
 vec3 s=eye+ray*reach*(float(i)+.5)/16.;
 vec2 gap=s.xz+s.y*vec2(-.68,.37);
 light+=smoothstep(.62,.86,noise(gap*1.26))*smoothstep(0.,1.4,s.y);
 }
 c+=vec3(1.,.82,.39)*light*reach*.0042;
 }
 vec2 mote=uv*vec2(44.,25.);
 float seed=hash(floor(mote));
 vec2 atSeed=.5+.4*sin(vec2(7.,11.)*seed+t*vec2(7.,11.));
 c+=vec3(1.,.89,.38)*step(.89,seed)*exp(-27.*distance(fract(mote),atSeed));`,
}
