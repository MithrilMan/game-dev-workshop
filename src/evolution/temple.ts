import { oval, hoop, type SetPiece } from './stage'
export const temple: SetPiece = {
  scenery: {
    file: 'lion.glb',
    height: 2.32,
    placements: [
      { position: [-3.0, 0, 1.5], angle: 0.78 },
      { position: [3.0, 0, 1.5], angle: -0.78 },
    ],
  },
  normalLayer: 2,
  vista: 'realms',
  ground: 'terrain',
  sky: 0x84b7d1,
  camera: (t, v) =>
    v === 3
      ? [
          [-0.6 + 0.78 * t, 2.56, 4.74],
          [-2.81, 1.15, 1.33],
        ]
      : [
          [
            v === 1 ? 3.5 : v === 2 ? -4 : 3 * Math.sin((t - 0.36) * 4),
            v === 1 ? 1.5 : v === 2 ? 5 : 3.1,
            v === 2 ? 6 : 9 - t * 3,
          ],
          [0, 2.1, 0],
        ],
  build(b) {
    const stone = 0xceb798,
      dark = 0x3e4760,
      gold = 0xf8ba58
    for (let x = -7; x <= 7; x++)
      for (let z = -9; z < 6; z++) b.box(x * 1.65, -0.16, z * 1.65, 1.63, 0.32, 1.63, stone)
    for (let s of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const x = s * 4,
          z = 3 - i * 3
        b.box(x, 0.22, z, 1.48, 0.44, 1.48, dark)
        b.pole(x, 0.44, z, 6, 0.58, stone, 0.42, 12)
        b.pole(x, 5.75, z, 1, 0.54, stone, 0.88)
        for (let l = 0; l < 18; l++) {
          const a = (Math.PI * l) / 9,
            dx = Math.sin(a),
            dz = Math.cos(a)
          b.tube(
            [x + dx * 0.53, 0.86, z + dz * 0.53],
            [x + dx * 0.457, 5, z + dz * 0.457],
            0.071,
            stone,
            0.057,
            6,
          )
        }
        for (const y of [0.36, 0.77, 5.12, 5.6, 6.17])
          b.pole(x, y, z, 0.18, y < 1 ? 0.75 : 0.63, dark, y < 1 ? 0.69 : 0.7, 18)
        b.tag = 1
        for (const y of [0.5, 0.82, 4.96, 5.32, 5.82])
          b.pole(x, y, z, 0.105, y < 1 ? 0.67 : 0.56, gold, 0.63, 12)
        b.tag = 0
        b.box(x, 6.6, z, 2, 0.55, 3.2, dark)
        if (i > 0) {
          b.tube([x, 5.25, z], [x, 5.25, z + 1.08], 0.064, gold)
          b.box(x, 5.24, z + 1, 0.99, 0.102, 0.107, gold)
          b.box(x, 3.93, z + 1, 0.97, 2.54, 0.07, 0x952538)
          b.face(0x952538, [x - 0.49, 2.68, z + 1], [x, 2.06, z + 1], [x + 0.49, 2.68, z + 1])
          b.tag = 1
          for (const d of [-1, 1]) {
            b.box(x + 0.442 * d, 3.94, z + 1.05, 0.024, 2.52, 0.012, gold)
            b.tube([x + 0.442 * d, 2.69, z + 1.05], [x, 2.16, z + 1.05], 0.018, gold)
            b.tube([x + 0.23 * d, 3.64, z + 1.05], [x, 4.24, z + 1.05], 0.023, gold)
            b.tube([x + 0.23 * d, 3.64, z + 1.05], [x, 3.04, z + 1.05], 0.023, gold)
          }
          hoop(b, x, 3.64, z + 1.05, 0.29, 0.036, gold, 8)
          b.tag = 0
        }
      }
      for (let i = 0; i < 6; i++) b.box(s * (2.6 + i * 1.4), 1.2, -11, 1.34, 2.5 + i * 1.1, 2.3, dark)
    }
    // Inlaid stepped plinth, chamfered with narrow gold fillets.
    for (let i = 0; i < 4; i++) {
      const radius = 2.34 - i * 0.33
      for (let j = 0; j < 24; j++) {
        const a = ((j + 0.5) * Math.PI) / 12
        const x = radius * Math.cos(a) * 0.975,
          z = radius * Math.sin(a) * 0.975
        b.tag = 1
        oval(b, [x, 0.14 + i * 0.27, z], [0.04, 0.056, 0.04], gold, 8, 5)
        b.tag = 0
      }
    }
    for (let i = 0; i < 4; i++)
      b.pole(0, 0.27 * i, 0, 0.27, 2.34 - i * 0.33, i % 2 ? stone : dark, 2.34 - i * 0.33, 12)
    b.pole(0, 1.08, 0, 0.48, 0.96, dark, 1.2, 12)
    b.tag = 1
    for (let i = 0; i < 3; i++)
      b.pole(0, 0.27 * i + 0.26, 0, 0.038, 2.34 - i * 0.33, gold, 2.34 - i * 0.33, 12)
    b.pole(0, 1.55, 0, 0.09, 1.23, gold)
    hoop(b, 0, 2.85, -0.54, 1.83, 0.092, gold)
    hoop(b, 0, 2.85, -0.53, 1.58, 0.042, gold)
    for (let i = 0; i < 32; i++) {
      const a = (i * Math.PI) / 16,
        u = Math.sin(a),
        v = Math.cos(a),
        r = i % 2 ? 2.16 : 2.56
      b.tube([1.76 * u, 2.85 + 1.76 * v, -0.54], [r * u, 2.85 + r * v, -0.54], 0.128, gold, 0, 4)
    }
    for (let i = 0; i < 64; i++) {
      const a = (i * Math.PI) / 32,
        x = Math.sin(a),
        z = Math.cos(a)
      b.tube([x * 1.056, 1.33, z * 1.056], [x * 1.23, 1.5, z * 1.23], 0.037, gold, 0.021)
      const rr = i % 4 ? 2.54 : 2.86
      b.tube([x * 2.35, 0.014, z * 2.35], [x * rr, 0.014, z * rr], 0.019, gold, 0.01)
      if (i % 4 === 0) oval(b, [x * 1.84, 2.85 + 1.84 * z, -0.409], [0.073, 0.073, 0.064], gold)
    }
    for (const s of [-1, 1]) {
      for (let j = 0; j < 20; j++) {
        const z = 5 - j * 0.73
        b.box(2.85 * s, 0.006, z, 0.09, 0.015, 0.69, gold)
        b.box(3.13 * s, 0.006, z, 0.16, 0.015, 0.48, gold)
      }
      for (let j = 0; j < 4; j++) {
        const x = s * (2.5 + j * 1.78)
        b.tag = 0
        b.pole(x, 0, -13, 6 + j * 0.43, 0.66, dark, 0.44, 12)
        b.tag = 1
        b.pole(x, 6 + j * 0.43, -13, 0.96, 0.46, gold, 0, 8)
      }
    }
    // A tilted brass meridian with graduations, rotating about the orb.
    b.tag = 3
    hoop(b, 0, 2.85, 0, 1.44, 0.032, gold, 48)
    for (let i = 0; i < 48; i++) {
      const a = (i * Math.PI) / 24,
        x = Math.cos(a),
        y = Math.sin(a)
      const reach = i % 6 === 0 ? 1.33 : 1.38
      b.tube([1.44 * x, 2.85 + 1.44 * y, 0], [reach * x, 2.85 + reach * y, 0], 0.017, gold, 0.012, 5)
      if (i % 6 === 0)
        oval(b, [x * 1.44, 2.85 + y * 1.44, 0], [0.071, 0.071, 0.071], i % 12 ? gold : 0x169dba, 10, 6)
    }
    b.tag = 2
    oval(b, [0, 2.85, 0], [1.18, 1.18, 1.18], gold, 48, 32)
  },
  vertex: `
 if(tag==3.){
 float a=t*7.8+.7;mat2 orbit=mat2(cos(a),sin(a),-sin(a),cos(a));
 mat2 tilt=mat2(.83,.55776,-.55776,.83);
 p.y-=2.85;p.yz=tilt*p.yz;p.xz=orbit*p.xz;p.y+=2.85;
 n.yz=tilt*n.yz;n.xz=orbit*n.xz;
 }`,
  fragment: `
 if(tag==2.)N=normalize(p-vec3(0,2.85,0));
 vec3 base=on(1)?c:vec3(.69,.66,.6);
 vec3 L=normalize(vec3(-.64,.8,.42)),H=normalize(V+L);
 if(on(2)&&tag==0.){
 vec3 T=normalize(cross(N,abs(N.y)>.9?vec3(0,0,1):vec3(0,1,0))),B=cross(N,T);
 vec2 q=vec2(dot(T,p),dot(B,p));
 vec2 xy=vec2(noise(q*16.),noise(q*19.+9.))-.5;
 vec3 encoded=.5+.5*normalize(vec3(xy,2.85));
 N=normalize(mat3(T,B,N)*(encoded*2.-1.));}
 if(on(1)&&tag==0.){
 vec2 uv=abs(N.y)>.75?p.xz:vec2(p.x+p.z,p.y);
 float marble=grain(uv*vec2(1.7,2.8));
 float veins=abs(sin(uv.x*3.+uv.y*4.+marble*12.));
 base*=.84+.24*marble+.085*noise(uv*78.)-.17*exp(-20.*veins);
 if(p.y<.03&&abs(N.y)>.75){
 vec2 uv=p.xz/8.25+.5;
 base=tile(uv,vec2(1,0))*.94;
 }else if(tint.r>tint.g*2.){
 vec2 uv=vec2((p.x+sign(p.x)*-4.)/.97+.5,(p.y-3.64)*.58+.5);
 vec3 stitch=tile(uv,vec2(1,0));
 float gold=smoothstep(.15,.55,stitch.r-stitch.b);
 base=mix(base,stitch*.93,gold)*(.68+.32*abs(sin(17.*p.x)));
 }
 }
 float trim=tag<0.?smoothstep(.24,.56,painted.r-painted.b):step(.5,tag);
 float metal=on(4)?trim:0., rough=on(8)?mix(.87,.24,trim):.52;
 float nl=sat(dot(N,L)),nv=max(.01,dot(N,V)),nh=sat(dot(N,H));
 vec3 f0=mix(vec3(.045),base,metal),R=reflect(-V,N);
 vec3 env=mix(vec3(.19,.084,.085),vec3(.97,.8,.58),smoothstep(-rough,rough,R.y));
 float az=atan(R.x,R.z),col=abs(sin(az*8.));
 float edge=.04+rough*.36;
 float pillars=(1.-smoothstep(.21,.21+edge,col))*(1.-smoothstep(.36,.36+edge,abs(R.y-.12)));
 vec2 cityUV=vec2(.5+az/6.283,.72+.26*R.y);
 vec3 city=textureLod(vista,clamp(cityUV,vec2(.01,.52),vec2(.99,.98)),rough*8.).rgb;
 env=mix(env,city,smoothstep(-.47,.05,R.y)*.71);
 env*=1.-.83*pillars;
 env+=vec3(.86,.43,.13)*exp(-25.*abs(R.y-.33))*(1.-pillars);
 env+=vec3(.68,.35,.08)*(1.-rough)*exp(-19.*abs(R.y+.49+sin(az*12.)*.05));
 env+=vec3(.69,.45,.24)*smoothstep(.57,.82,col)*(1.-rough)*exp(-9.*abs(R.y-.27));
 env+=vec3(.21,.27,.39)*smoothstep(.4,.99,R.y);
 env+=vec3(.45,.24,.14)*exp(-32.*abs(R.y+.31));
 vec3 F=f0+(1.-f0)*pow(1.-sat(dot(V,H)),5.);
 vec3 diffuse=base*(1.-metal);
 vec3 spec=(metal>.5?base:vec3(.45))*pow(nh,2./(rough*rough))*(1.-rough);
 if(on(16)){
 float a2=pow(rough,4.);
 float D=a2/pow(1.+nh*nh*(a2-1.),2.);
 float k=(rough+1.)*(rough+1.)/8.;
 spec=D*F/(4.*mix(nv,1.,k)*mix(nl,1.,k));
 diffuse*=1.-F;
 }
 float ao=1.,shadow=1.;
 vec2 f=vec2(abs(p.x)-4.,mod(p.z+1.5,3.)-1.5);
 if(on(32)){
 float proximity=min(length(f)-.77,length(p.xz)-2.27);
 proximity=min(proximity,length((vec2(abs(p.x),p.z)-vec2(3.0,1.5))*vec2(1.2,.9))-.68);
 ao-=.77*exp(-2.6*max(0.,proximity))*exp(-abs(p.y)*2.5);
 ao-=.42*exp(-6.*abs(p.y-1.56))*sat(1.7-length(p.xz));
 }
 if(on(64)&&p.y<.03){
 vec2 q=p.xz+L.xz*2.85/L.y;
 shadow= .22+.78*smoothstep(.82,1.76,length(q));
 for(int i=1;i<=6;i++){vec2 h=p.xz+L.xz*(float(i)/L.y);
 if(i<=2)shadow=min(shadow,.22+.78*smoothstep(.31,.77,length(vec2(abs(h.x),h.y)-vec2(3.0,1.5))));
 h=vec2(abs(h.x)-4.,mod(h.y+1.5,3.)-1.5);
 shadow=min(shadow,.22+.78*smoothstep(.42,.62+.09*float(i),length(h)));}
 }
 c=(diffuse*.33+env*f0*(1.-.52*rough))*ao+(diffuse+spec)*nl*shadow*vec3(1.,.89,.72);
 if(on(128))c+=vec3(.36,.165,.082)*(.52-.48*N.y)*exp(-.12*p.y)*ao;
 if(tag==2.&&on(1)){
 vec3 q=normalize(p-vec3(0,2.85,0));
 float a=atan(q.x,q.z)+t*1.7,h=asin(clamp(q.y,-1.,1.));
 float seam=min(abs(abs(h)-.55),abs(abs(h)-.69));
 float runes=abs(sin(a*18.)*.047+abs(h)-.618);
 c*=1.-.61*max(1.-smoothstep(.004,.016,seam),1.-smoothstep(.003,.018,runes));
 }
 c=mix(c,vec3(.95,.63,.4),1.-exp(-.045*max(0.,length(p-eye)-9.)));`,
  post: `if(texture2D(depth,uv).r==1.){
 vec3 ray=normalize(p-eye);
 vec2 sky=vec2(.53+atan(ray.x,-ray.z)*.58,.74+ray.y*.56);
 c=texture2D(vista,vec2(sky.x,clamp(sky.y,.506,.996))).rgb;
 }
 c+=vec3(1.,.51,.19)*.17*exp(-4.*distance(uv,vec2(.21,.82)));`,
}
