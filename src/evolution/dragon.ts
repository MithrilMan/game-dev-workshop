import { sequence } from './geometry'
import { oval, type SetPiece, type P } from './stage'
export const dragon: SetPiece = {
  sky: 0x442654,
  camera: (t, v) => [
    [
      v === 1 ? 4 : v === 2 ? -4 : 1.6 * Math.sin(t * 5),
      v === 1 ? 2 : v === 2 ? 6 : 3.72,
      v === 1 ? 9.7 : v === 2 ? 10.6 : 12,
    ],
    [0, 2.52, 0],
  ],
  build(b) {
    const rand = sequence(59)
    for (let i = 0; i < 115; i++) {
      const h = rand() * 6.8 + 1
      b.pole((rand() - 0.5) * 46, -0.1, -7 - rand() * 12, h, 1.8, rand() < 0.5 ? 0x351e42 : 0x633054, 0.12, 6)
    }
    for (let x = -13; x <= 13; x++)
      for (let z = -10; z < 6; z++) b.box(x * 1.35, -0.18, z * 1.35, 1.32, 0.36, 1.32, 0x443650)
    for (let i = 0; i < 24; i++) {
      const x = (rand() - 0.5) * 21
      b.pole(x, 0, -3 - rand() * 3, 0.7 + rand() * 2, 0.53, 0x513255, 0.51, 6)
    }
    for (let j = 0; j < 3; j++) {
      b.box(3, 0.19 + j * 0.34, 0, 2 - j * 0.32, 0.33, 1.95 - j * 0.33, 0x65506a)
    }
    b.pole(3, 1, 0, 1.18, 0.39, 0x9ffff6, 0, 5)
    // Spine, jaw, horns and wing fingers share a side-on silhouette.
    b.tag = 1
    const hide = 0xbc2449,
      gold = 0xf49c42
    oval(b, [-5.7, 1.58, -0.2], [1.68, 1.47, 1.1], hide)
    const spine: P[] = [
      [-5.4, 1.65, 0],
      [-4.3, 1.87, 0],
      [-4.5, 2.91, 0],
      [-4.05, 3.98, 0],
      [-3.29, 4.14, 0],
    ]
    for (let j = 1; j < spine.length; j++) {
      const u = spine[j - 1],
        v = spine[j]
      b.tube(u, v, 0.96 - j * 0.087, hide, 0.88 - j * 0.08)
      oval(b, v, [0.81 - j * 0.046, 0.71, 0.64], hide)
      b.tube([v[0] - 0.45, v[1], 0], [v[0] - 1.16, v[1] + 0.86, 0], 0.28, gold, 0, 5)
      b.tube([u[0] + 0.37, u[1] - 0.12, 0.41], [v[0] + 0.41, v[1] - 0.12, 0.39], 0.29, 0xf46435, 0.21)
    }
    oval(b, [-3.05, 4.04, 0], [1, 0.74, 0.77], hide)
    b.tube([-3, 4, 0], [-1.64, 3.75, 0], 0.61, hide, 0.34)
    b.tube([-3, 3.76, 0], [-1.94, 3.01, 0], 0.44, hide, 0.16)
    for (const s of [-1, 1]) {
      b.tube([-3.39, 4.45, s * 0.4], [-4.54, 5.51, s * 0.84], 0.29, gold, 0, 5)
      oval(b, [-2.65, 4.19, s * 0.63], [0.24, 0.16, 0.12], '*fff489')
      oval(b, [-2.59, 4.19, s * 0.74], [0.04, 0.138, 0.025], 0x181228, 6, 4)
      b.tube([-3.2, 4.7, s * 0.61], [-2.36, 4.26, s * 0.69], 0.19, 0x812545, 0.06)
      for (let j = 0; j < 5; j++) {
        const x = -2.64 + 0.204 * j
        b.pole(x, 3.53, s * 0.31, -0.23 + 0.03 * (j % 2), 0.083, 0xffe6b0, 0, 4)
      }
      const u: P = [-5, 2.04, s * 0.65],
        v: P = [-5.8, 5.34, s * 1.16]
      b.tube(u, v, 0.286, hide, 0.16)
      for (let i = 0; i < 4; i++) {
        const tip: P = [-6.64 - i * 0.5, 5.32 - i * 1.08, s * 1.4]
        if (i > 0)
          b.face(i % 2 ? 0xa4153d : 0x801239, v, tip, [-6.64 - (i - 1) * 0.5, 5.32 - (i - 1) * 1.08, s * 1.4])
        if (i == 3) b.face(0x801239, u, v, tip)
        b.tube(v, tip, 0.13, hide, 0.05)
      }
      for (let k = 0; k < 3; k++)
        b.tube([-5, 1, s * 0.79], [-4.1 + k * 0.41, 0.13, s * 1.15], 0.31, hide, 0.056)
    }
    // Parameter strips carry longitudinal coordinate and side into the vertex shader.
    for (let j = 0; j < 2; j++) {
      b.tag = 2 + j
      for (let i = 0; i < 72; i++) {
        const x = i / 72,
          y = (i + 1) / 72
        b.face(0xffcc55, [x, -1, 0], [x, 1, 0], [y, 1, 0], [y, -1, 0])
      }
    }
    b.tag = 4
    for (let j = 0; j < 560; j++) b.face(0xffaa44, [-1, -1, j], [1, -1, j], [0.1, 1.8, j])
  },
  functions: `
 vec3 impact(float f){return vec3(3.+.54*sin(f*38.),1.24+.52*cos(28.*f),.7*sin(30.*f));}
 vec3 bolt(float x,float f){return mix(vec3(-1.95,3.47,0),impact(f),x)+vec3(0,.29*sin(x*3.14)+.058*sin(x*54.-f*93.),0);}
 vec3 spark(float i){
 float age=fract(t*12.+hash(vec2(i,1.)));float angle=6.28*hash(vec2(i,2.));
 return impact(t-age*.07)+age*vec3(2.5*cos(angle),5.*hash(vec2(i,3.))-3.*age,2.*sin(angle));}
 `,
  vertex: `
 if(tag==2.||tag==3.){
 float x=p.x;float w=p.y;
 if(tag==2.)p=bolt(x,t)+vec3(0,w*(.15+.22*x+.052*sin(34.*x+t*90.)),0);
 else p=bolt(1.-x,t-x*.098)+vec3(0,.98*sin(x*3.14159)+.12*x+.148*w*(1.-x),.21);
 tint=vec3(w,x,0.);
 }
 if(tag==4.){vec3 s=spark(p.z);p=s+vec3(p.xy*(.017+.039*hash(vec2(p.z,4.))),0.);}`,
  fragment: `
 c*=.43+.56*max(dot(N,normalize(vec3(.3,1,.6))),0.);
 if(tag==0.){
 c=mix(c,vec3(.73,.18,.27),smoothstep(13.,29.,length(eye-p)));
 if(on(64)&&p.y<.03){
 float d=distance(p.xz,vec2(3,0))+.39*noise(p.xz*6.);
 c=mix(vec3(.075,.035,.06),c,smoothstep(1.84,2.72,d));
 c+=vec3(.91,.18,.018)*exp(-9.*abs(d-2.27));}
 if(on(32)&&p.y<.04){
 float d=distance(p.xz,impact(t).xz),r=.68+3.65*fract(t*5.);
 c+=vec3(1.,.51,.19)*exp(-8.*abs(d-r))*(1.-r*.14);}
 }
 if(on(8)&&tag<2.)for(int i=1;i<=5;i++){
 vec3 delta=spark(float(i)*23.)-p;
 c+=vec3(1.,.28,.045)*.68*(.27+.73*max(0.,dot(N,normalize(delta))))/(1.+dot(delta,delta));
 }
 if(tag==2.){if(!on(1))discard;c=mix(vec3(1.,1.,.71),vec3(1.,.16,.01),smoothstep(.26,1.,abs(tint.x)));}
 if(tag==3.){if(!on(2))discard;c=mix(vec3(1.,.88,.18),vec3(1.,.16,.045),tint.y);}
 if(tag==4.){if(!on(4))discard;c=vec3(1.,.78,.27);}
 if(lit>.5)c=tint;`,
  post: `
 vec2 q=uv;
 if(on(128))q=.5+(q-.5)*.954+.017*vec2(sin(t*291.),cos(t*365.))*exp(-2.*fract(t*5.));
 if(on(16)){
 vec2 start=projectUV(bolt(0.,t)),end=projectUV(impact(t)),dir=end-start;
 float u=sat(dot(q-start,dir)/dot(dir,dir));
 float d=distance(q,mix(start,end,u)+vec2(0,.073));
 q+=.021*(vec2(noise(q*28.-t*21.),noise(q*22.+t*37.))-.5)*(1.-smoothstep(.03,.17,d));
 }
 c=texture2D(image,q).rgb;if(texture2D(depth,q).r>=1.)c=mix(vec3(.94,.29,.17),vec3(.135,.045,.22),smoothstep(.48,1.,q.y));
 vec2 v=(q-projectUV(impact(t)))*vec2(1.78,1);
 if(on(1))c+=vec3(1.,.28,.035)*exp(-10.*length(v));`,
}
