import { sequence } from './geometry'
import { crag, oval, type SetPiece, type P } from './stage'
export const coast: SetPiece = {
  vista: 'coast',
  sky: 0x58c4fc,
  sunlight: { direction: [0.66, 1, -0.38], span: 14, lastTag: 1 },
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
        const bx = x + s * (k * 0.88 - 1.0),
          bz = z - k * 0.96 + 0.6,
          h = 2.05 + r() * 1.82
        let u: P = [bx, 0.47, bz]
        for (let j = 1; j <= 9; j++) {
          const p: P = [bx - s * (j / 9) ** 2, 0.47 + (j * h) / 9, bz]
          b.tube(u, p, 0.17 - j * 0.008, j % 2 ? 0x8c4f30 : 0xa9744d, 0.13 - j * 0.005)
          u = p
        }
        for (let j = 0; j < 6; j++)
          oval(
            b,
            [u[0] + Math.cos(j) * 0.18, u[1] - 0.12, u[2] + Math.sin(j) * 0.18],
            [0.105, 0.14, 0.12],
            0x725023,
            6,
            4,
          )
        for (let j = 0; j < 17; j++) {
          const a = j * 2.4,
            dx = Math.sin(a),
            dz = Math.cos(a),
            l = 1.6 + r() * 0.62
          const c = [0x21734a, 0x82bd44, 0x429645, 0xaac943][j % 4]
          for (let k = 0; k < 20; k++) {
            const point = (m: number, w: number): P => [
              u[0] + m * l * dx + w * dz,
              u[1] +
                Math.sin(m * 2.8) * (0.44 + (j % 4) * 0.135) -
                m * m * (j % 3) * 0.65 -
                Math.abs(w) * 0.51,
              u[2] + m * l * dz - w * dx,
            ]
            const m = k / 20,
              n = (k + 1) / 20
            for (const side of [-1, 1])
              b.face(
                c,
                point(m, 0),
                point(n, 0),
                point(n + 0.101, side * (0.22 + 0.054 * Math.sin(k * 17 + j)) * Math.sin(n * 3.1)),
                point(m + 0.111, side * (0.157 + 0.033 * Math.sin(k * 17 + j)) * Math.sin(m * 3.1)),
              )
          }
        }
      }
      for (let i = 0; i < 15; i++)
        oval(b, [s * (3 + r() * 5), 0.05, z + 2 + r() * 2], [0.53, r() * 0.69, 0.51], 0x986955, 7, 5)
      b.tag = 1
    }
    b.tag = 0
    for (const s of [-1, 1]) {
      const z = s === 1 ? -2 : -6
      for (let j = 0; j < 165; j++) {
        const x = 5 + s * (r() - 0.5) * 4.65,
          off = (r() - 0.5) * 5.45
        const y = 1.3 * Math.sqrt(Math.max(0, 1 - ((x - 5) / 3.3) ** 2 - (off / 3.98) ** 2)) - 0.37
        for (let l = 0; l < 9; l++) {
          const a = l * 2.4,
            dx = Math.sin(a),
            dz = Math.cos(a),
            q = r() * 0.39
          b.face(
            l % 2 ? 0x438e36 : 0x9cba36,
            [s * x, y, z + off - 1],
            [s * x + dx * q, y + 0.12 + r() * 0.49, z + off - 1 + dz * q],
            [s * x + 0.125 * dz, y, z + off - 1 - 0.125 * dx],
          )
        }
      }
      for (let j = 0; j < 40; j++)
        crag(b, [s * (3 + r() * 5), -0.12, z + 2 + r() * 2], [0.12, 0.05 + r() * 0.25, 0.15], 0x95816f, j, 6)
    }
    // A small timber landing gives the buoy a readable scale reference.
    for (let i = 0; i < 18; i++) {
      const z = -3.78 + i * 0.185
      b.box(-3.89, 0.51, z, 1.04, 0.087, 0.17, i % 3 ? 0xab603a : 0xbf7a43)
      if (i % 4 === 0)
        for (const d of [-1, 1]) {
          const x = -3.89 + 0.44 * d
          b.pole(x, -1.52, z, 2.4, 0.067, 0x733e27)
          b.pole(x, 0.77, z, 0.064, 0.076, 0xffdb94)
          if (i > 0) b.tube([x, 0.739, z - 0.74], [x, 0.739, z], 0.016, 0xe89c61)
        }
    }
    // Moored lateen skiff. Hull, boom and stitched sail rock as a unit.
    b.tag = 3
    oval(b, [0, 0, 0], [1.33, 0.32, 0.49], 0x10496a, 24, 8)
    oval(b, [0, 0.15, 0], [1.35, 0.17, 0.5], 0xff9f40, 24, 8)
    oval(b, [0, 0.24, 0], [1.26, 0.09, 0.46], 0xffedb5, 24, 8)
    b.pole(-0.29, 0.21, 0, 2.38, 0.036, 0x512939)
    b.tube([-0.96, 0.45, 0], [0.98, 1.37, 0], 0.029, 0x5d3540)
    b.tube([-0.29, 2.5, 0], [1.18, 0.27, 0], 0.009, 0x542a24)
    for (let i = 0; i < 9; i++) {
      const point = (k: number, edge: number): P => {
        const f = k / 9
        return [-0.26 + edge * f * 1.25, 2.52 - f * (2.06 - 0.9 * edge), 0.19 * Math.sin(Math.PI * f)]
      }
      b.face(
        i === 6 || i === 7 ? 0xe84032 : 0xfff0c7,
        point(i, 0),
        point(i + 1, 0),
        point(i + 1, 1),
        point(i, 1),
      )
    }
    b.face(0xffdf83, [-0.34, 2.34, 0], [-0.34, 0.53, 0], [-1.11, 0.53, 0])
    b.face(0xcd3029, [-0.29, 2.59, 0], [-0.29, 2.36, 0], [-0.84, 2.48, 0])
    b.tag = 4
    for (let i = 0; i < 6; i++) b.pole(0, 0.82 + i * 0.044, -1.4, 0.032, 0.2 - i * 0.014, 0x9a2725)
    b.pole(0, 1.08, -1.4, 0.15, 0.082, 0xffdb74)
    b.pole(0, 1.23, -1.4, 0.045, 0.112, 0x5d2737)
    b.pole(0, -1, -1.4, 1.88, 0.18, 0xed3d2c)
    b.pole(0, 0.27, -1.4, 0.34, 0.19, 0xfff5e1)
    b.pole(0, 0, -1.4, 0.24, 0.51, 0xe73929, 0.38)
  },
  buffer: true,
  extra(b) {
    b.tag = 2
    b.face(0xffffff, [-100, 0, -23.66], [-100, 0, -98], [100, 0, -98], [100, 0, -23.66])
    // Continue the plane past both side edges for low, oblique viewpoints.
    for (const side of [-1, 1])
      b.face(
        0xffffff,
        [side * 23, 0, -23.66],
        [side * 100, 0, -23.66],
        [side * 100, 0, 9.66],
        [side * 23, 0, 9.66],
      )
    for (let x = -100; x < 100; x++)
      for (let z = -103; z < 42; z++) {
        const p = (j: number, k: number): P => [j * 0.23, 0, k * 0.23]
        b.face(0xffffff, p(x, z), p(x, z + 1), p(x + 1, z + 1), p(x + 1, z))
      }
  },
  vertex: `
 if(tag==3.){
 float a=.083*sin(t*34.);mat2 rock=mat2(cos(a),sin(a),-sin(a),cos(a));
 p.xy=rock*p.xy;n.xy=rock*n.xy;
 p+=vec3(1.04+.22*sin(t*10.),.09+.085*sin(t*28.),-8.6+.23*cos(t*13.));
 }
 if(tag==4.)p.y+=.078*sin(t*33.);
 if(tag==2.&&on(2)){
 n=vec3(0,1,0);
 for(int i=0;i<3;i++){
 float j=float(i);vec2 d=vec2(sin(j*2.3+.64),cos(j*2.3+.64));
 float k=1.63+j*1.72,h=.147*(1.-smoothstep(17.,22.9,max(abs(position.x),abs(position.z))))/(1.+j*1.36),a=k*dot(d,position.xz)-t*(28.+11.*j);
 p.xz+=.78*h*d*cos(a);p.y+=h*sin(a);
 n.xz-=k*d*h*cos(a);n.y-=.78*k*h*sin(a);
 }
 }`,
  fragment: `
 float light=shade(p,N);
 float h=grain(p.xz*1.7+p.y*.41);
 c*=mix(vec3(.47,.59,.78),vec3(1.17,1.11,.94),light*sat(dot(N,normalize(vec3(.66,1,-.38)))*.83+.28));
 c*=.83+.33*h;
 if(tag==0.&&tint.r>tint.g&&abs(p.x)>1.&&p.y<.81){
   vec2 rock=p.xz*4.+p.y*vec2(3.,7.);
   c*=.5+.81*grain(rock)+.24*noise(rock*6.);
   c+=vec3(.11,.12,.08)*smoothstep(.48,.66,grain(rock+3.));
 }
 if(tint.g>tint.r&&p.y>.25){
   float transmission=sat(dot(-N,normalize(vec3(.66,1,-.38))));
   c+=vec3(.44,.49,.032)*transmission*(.31+.69*light)*smoothstep(.77,2.,p.y);
 }
 if(p.z< -20.){c*=.6+.64*h;c=mix(c,vec3(.59,.87,.96),smoothstep(15.,56.,distance(eye,p)));}
 if(p.y<.32&&p.y>-.2&&abs(p.x)>1.)c*=.78+.22*smoothstep(-.02,.29,p.y);
 if(tag==1.&&on(1)){
 c*=.87+.14*noise(p.xz*36.)+.056*sin(26.*p.x+6.*grain(p.xz*1.5));
 }
 if(tag==2.)c=normalize(n)*.5+.5;`,
  post: `
 if(raw.a==1.&&texture2D(depth,uv).r==1.){
 c=panorama(normalize(p-eye),1.68,.22);
 }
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
 if(texture2D(depth,q).r>=1.)bed=vec3(.11,.41,.69);
 if(on(32)){
 vec2 v=at(q).xz*2.4;
 v+=vec2(sin(v.y+t*21.),sin(v.x+t*15.))*.45;
 float edge=abs(sin(v.x+sin(v.y*1.35))+cos(v.y+sin(v.x*1.78)));
 bed+=vec3(.53,.53,.29)*exp(-11.*edge);
 }
 vec3 color=bed*vec3(.73,.97,.94);
 if(on(8))color*=exp(-vec3(.92,.258,.128)*thickness);
 if(on(16))color+=vec3(.009,.42,.49)*(1.-exp(-.47*thickness));
 float sun=pow(sat(dot(reflect(normalize(s-eye),N),normalize(vec3(.28,.44,-.8)))),88.);
 float glint=pow(sat(dot(reflect(normalize(s-eye),N),normalize(vec3(.28,.44,-.8)))),24.);
 color+=sun+glint*vec3(.34,.24,.13)+.09*max(0.,N.x);
 vec3 reflected=reflect(normalize(s-eye),N);
 vec3 sky=panorama(vec3(reflected.x,abs(reflected.y),reflected.z),1.68,.22);
 color=mix(color,sky,.08+.47*pow(1.-sat(dot(N,normalize(eye-s))),4.));
 color*=1.-.49*exp(-length((s.xz-vec2(1.04+.22*sin(t*10.),-8.6+.23*cos(t*13.)))*vec2(1.42,3.8)));
 color*=1.-.45*exp(-4.*length(s.xz-vec2(0.,-1.4)));

 if(on(64)){
 color=mix(bed*.83,color,smoothstep(.03,.84,h));
 color+=vec3(.87,.91,.89)*(1.-smoothstep(.032,.15,abs(h-.23)))*smoothstep(.17,.61,noise(s.xz*14.));
 }
 if(on(128)){
 float d=distance(s.xz,vec2(0,-1.4));
 float front=fract(d*1.03-t*9.);
 color+=vec3(.52,.98,1.)*exp(-.34*d)*pow(.5+.5*cos(front*6.283),9.);
 }
 c=mix(color,vec3(.14,.55,.81),smoothstep(14.,42.,distance(s,eye))*.84);
 c=mix(c,panorama(normalize(s-eye),1.68,.22),smoothstep(42.,86.,distance(s,eye)));
 }`,
}
