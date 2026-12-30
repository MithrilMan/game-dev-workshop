import { sequence } from './geometry'
import { crag, type SetPiece } from './stage'
export const dragon: SetPiece = {
  vista: 'dragon',
  ground: 'terrain',
  prop: {
    file: 'wyrm.glb',
    socket: 'Breath',
    placements: [{ tag: 1, angle: 1.04, position: [-6.73, 0, -3.36] }],
    scale: 6.56,
  },
  sky: 0x442654,
  sunlight: { direction: [0.3, 1, 0.6], span: 16, lastTag: 1 },
  camera: (t, v) =>
    v === 3
      ? [
          [0.3, 3.8, 5.1],
          [-1.55, 3.62, -1.03],
        ]
      : [
          [
            v === 1 ? 5 : v === 2 ? -4 : 1.48 * Math.sin(t * Math.PI * 2),
            v === 1 ? 1.6 : v === 2 ? 7 : 3.32,
            v === 1 ? 10.8 : v === 2 ? 11.6 : 13.35,
          ],
          [-1.85, 2.72, -1.32],
        ],
  build(b) {
    const rand = sequence(59)
    for (let x = -13; x <= 13; x++)
      for (let z = -7; z < 11; z++) b.box(x * 1.35, -0.18, z * 1.35, 1.32, 0.36, 1.32, 0x443650)

    for (let i = 0; i < 130; i++) {
      const x = rand() * 24 - 12,
        z = (rand() - 0.5) * 10
      if (z > -3.2 && Math.abs(x) < 6) continue
      const h = 0.07 + rand() ** 3 * 0.76
      crag(b, [x, -0.06, z], [h * 1.5, h, h * 1.2], 0x28192f, i, 6)
    }
    // Stagger the fractured lip of the platform against the distant caldera.
    for (let i = 0; i < 64; i++) {
      const x = rand() * 36 - 18,
        z = -8.65 + rand() * 2.2,
        h = 0.25 + rand() ** 3 * 1.72
      crag(b, [x, -0.4, z], [0.6 + rand() * 0.63, h, 0.48 + rand() * 0.84], 0x35203c, i, 7)
    }
    for (let i = 0; i < 7; i++) {
      if (i > 0 && i < 6) continue
      const x = 3.12 * i - 9.36,
        z = -7.6,
        h = i % 3 === 0 ? 7 : 4.6
      for (let j = 0; j < 7; j++)
        b.pole(x, (h * j) / 7, z, h / 7 - 0.025, 0.46 - j * 0.023, 0x34223a, 0.458 - j * 0.023, 8)
      for (const y of [0.35, 0.96, h - 0.3]) b.pole(x, y, z, 0.17, 0.53, 0x996149, 0.5)
      b.pole(x, h, z, 0.48, 0.39, 0x251936, 0.63)
      if (i % 3 === 0) {
        b.pole(x, h + 0.48, z, 1.27, 0.53, 0x2a163a, 0, 6)
        b.box(x, 4.43, z + 0.47, 0.154, 2, 0.055, '*ff6122')
      }
    }
    for (let j = 0; j < 4; j++) {
      const r = 1.12 - 0.13 * j
      b.pole(3, 0.23 * j, 0, 0.2, r, 0x353048, r - 0.05, 10)
      b.pole(3, 0.2 + 0.23 * j, 0, 0.038, r - 0.05, 0xc1894f, r - 0.05, 10)
    }
    for (let i = 0; i < 7; i++) {
      const a = (i * Math.PI * 2) / 7
      b.tube(
        [3 + 0.37 * Math.cos(a), 0.92, 0.37 * Math.sin(a)],
        [3 + 0.58 * Math.cos(a), 1.44 + 0.13 * Math.cos(i * 7), 0.58 * Math.sin(a)],
        0.133,
        0x4b888d,
        0,
        5,
      )
    }
    b.pole(3, 0.92, 0, 0.72, 0.22, 0x2b4d8c, 0.39, 6)
    b.pole(3, 1.64, 0, 0.74, 0.39, 0x76fff3, 0, 6)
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
    for (let j = 0; j < 770; j++) b.face(0xffaa44, [-1, -1, j], [1, -1, j], [1, 1, j], [-1, 1, j])
  },
  functions: `
 uniform vec3 mouth;
 vec3 impact(float f){return vec3(3.+.54*sin(f*37.6991),1.24+.52*cos(25.13274*f),.7*sin(31.41593*f));}
 vec3 bolt(float x,float f){return mix(mouth,impact(f),x)+vec3(0,.29*sin(x*3.14)+.024*sin(x*39.-f*69.115),0);}
 vec3 spark(float i){
 float age=fract(t*12.+hash(vec2(i,1.)));float angle=6.28*hash(vec2(i,2.));
 return impact(t-age*.07)+age*vec3(2.5*cos(angle),5.*hash(vec2(i,3.))-3.*age,2.*sin(angle));}
 `,
  vertex: `
 if(tag==2.||tag==3.){
 float x=p.x;float w=p.y;
 if(tag==2.)p=bolt(x,t)+vec3(0,w*(.19+.57*x+.076*sin(34.*x+t*87.965)),0);
 else p=bolt(1.-x,t-x*.098)+vec3(0,.98*sin(x*3.14159)+.148*w*(1.-x),.21*(1.-x));
 tint=vec3(w,x,0.);
 }
 if(tag==4.){
 float id=p.z, age=fract(t*12.+hash(vec2(id,1.)));
 vec3 s=spark(id);
 float angle=6.28*hash(vec2(id,2.));
 vec3 velocity=normalize(vec3(2.5*cos(angle),5.*hash(vec2(id,3.))-6.*age,2.*sin(angle)));
 vec3 width=normalize(cross(eye-s,velocity));
 tint=vec3(p.xy,age);
 p=s+(width*p.x*.027+velocity*p.y*.124)*(.45+.8*hash(vec2(id,4.)));
 }`,
  fragment: `
 vec3 light=normalize(vec3(.3,1.,.6));
 float sun=shade(p,N);
 float pat=grain(p.xz*4.2+p.xy*2.);
 c*=mix(vec3(.27,.29,.49),vec3(1.,.83,.77),sun*sat(.28+dot(N,light)*.83))*(.62+.54*pat);
 if(tag==1.){
 vec3 albedo=texture2D(skin,st).rgb;
 float edge=pow(1.-sat(dot(V,N)),3.);
 c=albedo*(vec3(.69,.61,.85)+vec3(.94,.89,.67)*sun*sat(.23+dot(N,light)));
 c+=vec3(.83,.23,.041)*pow(sat(dot(normalize(vec3(.69,.4,-.78)),N)),3.);
 c+=vec3(.18,.21,.33)*pow(sat(dot(normalize(vec3(-.72,.4,.27)),N)),2.);
 c+=vec3(.39,.14,.12)*edge+.17*vec3(1.,.55,.47)*pow(sat(dot(normalize(V+light),N)),18.)*sun;

 if(on(1))c+=vec3(.85,.21,.012)*exp(-2.39*distance(p,bolt(0.,t)));
 }
 if(tag==0.){
 if(p.y<.03){
 vec3 stone=tile(p.xz*.112,vec2(0,0));
 c=stone*mix(vec3(.44,.38,.54),vec3(1.02,.91,1.),sun)*(.81+.28*pat);
 c+=vec3(1.,.23,.02)*max(.0,stone.r-stone.b)*1.3;
 c+=vec3(.27,.042,.013)*smoothstep(3.,7.,abs(p.x))*pat;
 c*=1.-.53*exp(-.108*dot(p.xz+vec2(5.,3.),p.xz+vec2(5.,3.)));
 }
 if(p.z< -5.)c+=vec3(1.,.21,.04)*exp(-.91*max(.0,p.y))*.55*smoothstep(5.,8.,-p.z)*(.53+.63*grain(p.xz*1.3));
 if(p.y>.04)c*=.58+.9*grain(p.xz*3.+vec2(0.,p.y*4.));
 c=mix(c,vec3(.78,.15,.25),smoothstep(14.,33.,length(eye-p))*.88);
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
 if(tag==2.){if(!on(1))discard;float x=tint.y,w=tint.x;
 float u=noise(vec2(7.*x-29.*t,4.*w));
 float plume=grain(vec2(x*9.-t*42.,w*4.+u*2.));
 float v=abs(w+.25*(u-.5))+.67*(.52-plume);
 if(v>.55+.21*x)discard;
 c=mix(vec3(1.,.99,.65),vec3(1.,.42,.022),smoothstep(.0,.32,v));
 c=mix(c,vec3(.92,.066,.002),smoothstep(.31,.64,v));}
 if(tag==3.){if(!on(2))discard;c=mix(vec3(1.,.88,.18),vec3(1.,.16,.045),tint.y);}
 if(tag==4.){if(!on(4)||length(tint.xy)>.95-.45*tint.z)discard;
 c=mix(vec3(1.,.96,.59),vec3(.99,.16,.01),sat(abs(tint.y)*.65+tint.z));}
 if(lit>.5)c=tint;`,
  post: `
 vec2 q=uv;
 if(on(128))q=.5+(q-.5)*.954+.017*vec2(sin(t*289.0265),cos(t*364.425))*exp(-2.*fract(t*5.));
 if(on(16)){
 vec2 start=projectUV(bolt(0.,t)),end=projectUV(impact(t)),dir=end-start;
 float u=sat(dot(q-start,dir)/dot(dir,dir));
 float d=distance(q,mix(start,end,u)+vec2(0,.073));
 q+=.021*(vec2(noise(q*28.-t*21.),noise(q*22.+t*37.))-.5)*(1.-smoothstep(.03,.17,d));
 }
 c=texture2D(image,q).rgb;if(texture2D(depth,q).r>=1.){
 vec3 ray=normalize(at(q)-eye);
 c=panorama(ray,1.9,.26)*vec3(.88,.7,.86);
 c=mix(c,vec3(.98,.245,.096),.42*(1.-smoothstep(-.1,.14,ray.y)));
 }
 vec2 v=(q-projectUV(impact(t)))*vec2(1.78,1);
 if(on(1)){
 vec2 start=projectUV(bolt(0.,t)),delta=projectUV(impact(t))-start;
 float u=sat(dot(q-start,delta)/dot(delta,delta));
 vec2 beam=(q-projectUV(bolt(u,t)))*vec2(1.77,1.);
 c+=vec3(1.,.24,.018)*(exp(-10.*length(v))+.51*exp(-21.*length(beam)));
 }`,
}
