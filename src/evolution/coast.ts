import { sequence } from './geometry'
import { oval, type SetPiece, type P } from './stage'
export const coast: SetPiece = {
  sky: 0x58c4fc,
  camera: (t, v) => [
    [v === 1 ? 4 : v === 2 ? -4 : 1.8 * Math.sin(t * 5), v === 1 ? 1.54 : v === 2 ? 6.6 : 3.06, 9 - 4 * t],
    [0, 0.85, -3.6],
  ],
  build(b) {
    const r = sequence(35)
    b.tag = 1
    b.box(0, -2.62, -14, 34, 0.5, 68, 0xffdb9c)
    for (let j = 0; j < 20; j++) {
      const x = (r() - 0.5) * 12,
        z = r() * 10 - 4
      oval(b, [x, -2.1, z], [0.85, 0.56, 0.63], j % 2 ? 0xa29375 : 0xba724b, 8, 4)
    }
    for (const s of [-1, 1]) {
      const x = s * 5,
        z = s === 1 ? -2 : -6
      oval(b, [x, -1.37, z], [4.92, 2.1, 5.7], 0xffe6a1, 32, 14)
      oval(b, [x, -0.32, z - 1], [3.3, 1.3, 3.98], 0x64bf5a, 20, 8)
      b.tag = 0
      for (let k = 0; k < 4; k++) {
        const bx = x + s * (k * 0.88 - 1.6),
          bz = z - k * 0.96 + 0.6,
          h = 2.77 + r() * 1.5
        let u: P = [bx, 0.47, bz]
        for (let j = 1; j <= 9; j++) {
          const p: P = [bx - s * (j / 9) ** 2, 0.47 + (j * h) / 9, bz]
          b.tube(u, p, 0.17 - j * 0.008, j % 2 ? 0x8c4f30 : 0xa9744d, 0.13 - j * 0.005)
          u = p
        }
        for (let j = 0; j < 12; j++) {
          const a = j * 2.4,
            dx = Math.sin(a),
            dz = Math.cos(a),
            l = 1.6 + r() * 0.62
          const c = j % 2 ? 0x45b439 : 0xa9d931
          for (let k = 0; k < 6; k++) {
            const point = (m: number, w: number): P => [
              u[0] + m * l * dx + w * dz,
              u[1] + Math.sin(m * 3.1) * 0.52 - m * m * (j % 3) * 0.51,
              u[2] + m * l * dz - w * dx,
            ]
            const m = k / 6,
              n = (k + 1) / 6
            for (const side of [-1, 1])
              b.face(
                c,
                point(m, 0),
                point(n, 0),
                point(n + 0.06, side * 0.26 * Math.sin(n * 2.93)),
                point(m + 0.055, side * 0.29 * Math.sin(m * 3.1)),
              )
          }
        }
      }
      for (let i = 0; i < 15; i++)
        oval(b, [s * (3 + r() * 5), 0.05, z + 2 + r() * 2], [0.53, r() * 0.69, 0.51], 0x986955, 7, 5)
      b.tag = 1
    }
    b.tag = 0
    for (let i = 0; i < 18; i++)
      oval(b, [(r() - 0.5) * 45, -0.65, -28 - r() * 6], [5, r() * 5.4, 5], 0x4ab6bc, 7, 4)
    for (let i = 0; i < 12; i++)
      oval(b, [(r() - 0.5) * 44, 5 + r() * 2, -31], [4, r() * 1.7, 2], 0xfff9df, 9, 5)
    b.pole(0, -1, -1.4, 1.88, 0.18, 0xed3d2c)
    b.pole(0, 0.27, -1.4, 0.34, 0.19, 0xfff5e1)
    b.pole(0, 0, -1.4, 0.24, 0.51, 0xe73929, 0.38)
  },
  buffer: true,
  extra(b) {
    b.tag = 2
    for (let x = -100; x < 100; x++)
      for (let z = -103; z < 42; z++) {
        const p = (j: number, k: number): P => [j * 0.23, 0, k * 0.23]
        b.face(0xffffff, p(x, z), p(x, z + 1), p(x + 1, z + 1), p(x + 1, z))
      }
  },
  vertex: `if(tag==2.&&on(2)){
 n=vec3(0,1,0);
 for(int i=0;i<3;i++){
 float j=float(i);vec2 d=vec2(sin(j*2.3+.64),cos(j*2.3+.64));
 float k=1.63+j*1.72,h=.147/(1.+j*1.36),a=k*dot(d,position.xz)-t*(28.+11.*j);
 p.xz+=.78*h*d*cos(a);p.y+=h*sin(a);
 n.xz-=k*d*h*cos(a);n.y-=.78*k*h*sin(a);
 }
 }`,
  fragment: `
 c*=.77+.29*max(dot(N,normalize(vec3(.4,1,.4))),0.);
 if(tag==1.&&on(1)){
 c*=.75+.17*noise(p.xz*36.)+.14*sin(16.*p.x+4.*noise(p.xz*2.));
 }
 if(tag==2.)c=normalize(n)*.5+.5;`,
  post: `
 float water=texture2D(auxZ,uv).r;
 if(water<texture2D(depth,uv).r){
 vec3 s=unproject(uv,water),N=normalize(texture2D(aux,uv).rgb*2.-1.);
 float h=max(.01,s.y-p.y);float thickness=min(6.,length(p-s));
 vec2 q=uv;
 if(on(4)){
 vec3 ray=refract(normalize(s-eye),N,.7519);
 q=projectUV(s+ray*h/max(.12,-ray.y));
 if(at(q).y>s.y)q=uv;
 }
 vec3 bed=texture2D(image,q).rgb;
 if(on(32)){
 vec2 v=at(q).xz*2.4;
 v+=vec2(sin(v.y+t*21.),sin(v.x+t*15.))*.45;
 float edge=abs(sin(v.x+sin(v.y*1.35))+cos(v.y+sin(v.x*1.78)));
 bed+=vec3(.61,.71,.46)*exp(-12.*edge);
 }
 vec3 color=bed*vec3(.73,.97,.94);
 if(on(8))color*=exp(-vec3(.92,.258,.128)*thickness);
 if(on(16))color+=vec3(.01,.58,.65)*(1.-exp(-.47*thickness));
 float sun=pow(sat(dot(reflect(normalize(s-eye),N),normalize(vec3(.28,.44,-.8)))),88.);
 color+=sun+.12*max(0.,N.x);
 if(on(64)){
 color=mix(bed*.83,color,smoothstep(.03,.84,h));
 color+=vec3(.95,.99,.88)*(1.-smoothstep(.032,.15,abs(h-.23)))*smoothstep(.17,.61,noise(s.xz*14.));
 }
 if(on(128)){
 float d=distance(s.xz,vec2(0,-1.4));
 float front=fract(d*1.03-t*9.);
 color+=vec3(.52,.98,1.)*exp(-.34*d)*pow(.5+.5*cos(front*6.283),9.);
 }
 c=color;
 }`,
}
