import { oval, hoop, type SetPiece } from './stage'
export const temple: SetPiece = {
  sky: 0x84b7d1,
  camera: (t, v) => [
    [
      v === 1 ? 3.5 : v === 2 ? -4 : 3 * Math.sin((t - 0.36) * 4),
      v === 1 ? 1.5 : v === 2 ? 5 : 3.1,
      v === 2 ? 6 : 9 - t * 3,
    ],
    [0, 2.1, 0],
  ],
  build(b) {
    for (let i = 0; i < 16; i++) {
      const x = (i - 8) * 3.2
      b.pole(x, -1, -24, 5 + Math.sin(i * 7) * 3.4, 5, 0xa36e78, 0, 6)
    }
    const stone = 0xceb798,
      dark = 0x3e4760,
      gold = 0xffaa38
    for (let x = -7; x <= 7; x++)
      for (let z = -9; z < 6; z++) b.box(x * 1.65, -0.16, z * 1.65, 1.63, 0.32, 1.63, stone)
    for (let s of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const x = s * 4,
          z = 3 - i * 3
        b.box(x, 0.22, z, 1.48, 0.44, 1.48, dark)
        b.pole(x, 0.44, z, 6, 0.58, stone, 0.42, 12)
        b.pole(x, 5.75, z, 1, 0.54, stone, 0.88)
        b.tag = 1
        for (const y of [0.5, 0.82, 4.96, 5.32, 5.82])
          b.pole(x, y, z, 0.105, y < 1 ? 0.67 : 0.56, gold, 0.63, 12)
        b.tag = 0
        b.box(x, 6.6, z, 2, 0.55, 3.2, dark)
        if (i > 0) {
          b.box(x, 3.93, z + 1, 0.97, 2.54, 0.07, 0x952538)
          b.face(0x952538, [x - 0.49, 2.68, z + 1], [x, 2.06, z + 1], [x + 0.49, 2.68, z + 1])
          hoop(b, x, 3.64, z + 1.05, 0.29, 0.036, gold, 8)
        }
      }
      for (let i = 0; i < 6; i++) b.box(s * (2.6 + i * 1.4), 1.2, -11, 1.34, 2.5 + i * 1.1, 2.3, dark)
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
    b.tag = 2
    oval(b, [0, 2.85, 0], [1.18, 1.18, 1.18], gold, 48, 32)
  },
  fragment: `
 if(tag==2.)N=normalize(p-vec3(0,2.85,0));
 vec3 base=on(1)?tint:vec3(.69,.66,.6);
 vec3 L=normalize(vec3(-.64,.8,.42)),H=normalize(V+L);
 if(on(2)&&tag==0.){
 vec3 T=normalize(cross(N,abs(N.y)>.9?vec3(0,0,1):vec3(0,1,0))),B=cross(N,T);
 vec2 q=vec2(dot(T,p),dot(B,p));
 vec2 xy=vec2(noise(q*16.),noise(q*19.+9.))-.5;
 vec3 encoded=.5+.5*normalize(vec3(xy,2.85));
 N=normalize(mat3(T,B,N)*(encoded*2.-1.));}
 float metal=on(4)&&tag>0.?1.:0., rough=on(8)?(tag>0.?.24:.87):.52;
 float nl=sat(dot(N,L)),nv=max(.01,dot(N,V)),nh=sat(dot(N,H));
 vec3 f0=mix(vec3(.045),base,metal),R=reflect(-V,N);
 vec3 env=mix(vec3(.19,.084,.085),vec3(.97,.8,.58),smoothstep(-rough,rough,R.y));
 env+=.68*smoothstep(.86,1.,sin(atan(R.x,R.z)*9.))*(1.-rough);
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
 ao-=.77*exp(-2.6*max(0.,proximity))*exp(-abs(p.y)*2.5);
 ao-=.42*exp(-6.*abs(p.y-1.56))*sat(1.7-length(p.xz));
 }
 if(on(64)&&p.y<.03){
 vec2 q=p.xz+L.xz*2.85/L.y;
 shadow= .22+.78*smoothstep(.82,1.76,length(q));
 for(int i=1;i<=6;i++){vec2 h=p.xz+L.xz*(float(i)/L.y);
 h=vec2(abs(h.x)-4.,mod(h.y+1.5,3.)-1.5);
 shadow=min(shadow,.22+.78*smoothstep(.42,.62+.09*float(i),length(h)));}
 }
 c=(diffuse*.33+env*f0*(1.-.52*rough))*ao+(diffuse+spec)*nl*shadow*vec3(1.,.89,.72);
 if(on(128))c+=vec3(.36,.165,.082)*(.52-.48*N.y)*exp(-.12*p.y)*ao;
 c=mix(c,vec3(.95,.63,.4),1.-exp(-.064*max(0.,length(p-eye)-9.)));`,
  post: `if(texture2D(depth,uv).r==1.)c=mix(vec3(1.,.82,.54),vec3(.21,.41,.69),smoothstep(.42,.99,uv.y));`,
}
