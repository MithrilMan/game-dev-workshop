import type { Study } from '../../worlds/primitives'
import { T, panel, shape, bar, ball, mint, sunGold, slate, pct, type Point } from './kit'
const room = /* glsl */ `
 vec2 floorUV=vec2(p.x,p.y-.04);
 float floorPixel=step(p.y,.04);
 vec3 stone=vec3(.21,.26,.34)*(.85+.16*noise(p*44.));
 vec3 base=stone*(1.-.4*grid(floorUV*vec2(1.7,2.4),.024));
 rgb=mix(vec3(.019,.032,.066),base*.45,floorPixel);
`
function crate(s: Study) {
  panel(
    s,
    room +
      `
  rgb+=.14*gold*exp(-.26*sq(p.x+1.5)-sq(p.y-.38));
  vec2 q=p-vec2(b*.01,-.65);
  q.x+=q.y*.63;
  rgb*=1.-.91*rect(q,vec2(.55,.41));
 `,
  )
  const center = new T.Group()
  s.root.add(center)
  center.position.set(s.a * 0.01, -0.21, 0.57)
  center.rotation.set(0.3, -0.24, 0)
  shape(center, new T.BoxGeometry(1.04, 1.04, 0.98), 0, 0, 0, 0x985230)
  for (const x of [-0.47, 0.47]) {
    shape(center, new T.BoxGeometry(0.115, 1.14, 1.08), x, 0, 0, 0xe49e51)
    shape(center, new T.BoxGeometry(1.08, 0.115, 1.08), 0, x, 0, 0xe49e51)
  }
  shape(center, new T.BoxGeometry(1.17, 0.102, 0.056), 0, 0, 0.52, 0xe49e51).rotation.z = Math.PI / 4
  return Math.abs(s.a - s.b) + ' cm between current and baked positions'
}

function probes({ root, a, b, id }: Study) {
  if (id === 122) {
    const t = Math.max(0, Math.min(1, 0.5 + a / b))
    const color = new T.Color(0x2887fa).lerp(new T.Color(sunGold), t)
    const tint = color.getHex()
    const x = a * 0.01
    shape(root, new T.CylinderGeometry(0.48, 0.62, 1.01, 8), x, -0.21, 0.15, tint)
    shape(root, new T.CylinderGeometry(0.54, 0.54, 0.11, 8), x, 0.22, 0.15, tint).rotation.y = 0.3
    ball(root, [x, 0.61, 0.18], 0.37, tint)
    shape(root, new T.BoxGeometry(5.96, 0.14, 1.2), 0, -0.8, 0, slate)
    for (const sign of [-1, 1]) {
      const p: Point = [sign * b * 0.005, 1.17, 0.06],
        c = sign < 0 ? 0x2887fa : sunGold
      ball(root, p, 0.17, c, false)
      bar(root, p, [x, 0.4, 0.06], 0.014, c)
      const size = (sign < 0 ? 1 - t : t) * 5.3
      if (size > 0)
        shape(root, new T.BoxGeometry(size, 0.118, 0.058), (2.65 - size / 2) * sign, -1.23, 0.09, c, false)
    }
    return 'Blue ' + pct(1 - t) + ' · gold ' + pct(t)
  }
  const detail = new T.Group()
  root.add(detail)
  detail.rotation.set(0.32, -0.46, 0)
  const r = b * 0.01
  const sample = new T.SphereGeometry(0.052, 8, 6)
  const fine = new T.InstancedMesh(sample, new T.MeshBasicMaterial({ color: mint }), a ** 3)
  const far = new T.InstancedMesh(sample, new T.MeshBasicMaterial({ color: 0x7284b0 }), 9 * 4 * 4)
  const matrix = new T.Matrix4()
  let count = 0
  for (let x = -4; x <= 4; x++)
    for (let y = 0; y < 4; y++)
      for (let z = 0; z < 4; z++) {
        const k = x * 0.66,
          h = (y - 1.5) * 0.64,
          l = (z - 1.5) * 0.64
        if (Math.max(Math.abs(k), Math.abs(h), Math.abs(l)) < r * 0.62) continue
        far.setMatrixAt(count++, matrix.makeTranslation(k, h, l))
      }
  far.count = count
  count = 0
  for (let x = 0; x < a; x++)
    for (let y = 0; y < a; y++)
      for (let z = 0; z < a; z++) {
        const scale = (1.24 * r) / (a - 1)
        fine.setMatrixAt(
          count++,
          matrix
            .makeTranslation((x - (a - 1) / 2) * scale, (y - (a - 1) / 2) * scale, (z - (a - 1) / 2) * scale)
            .scale(new T.Vector3(0.64, 0.64, 0.64)),
        )
      }
  detail.add(fine, far)
  shape(detail, new T.OctahedronGeometry(0.63), 0, 0, 0, sunGold).scale.set(0.54, 1.6, 0.6)
  return a + '³ = ' + a ** 3 + ' fine probes · ' + far.count + ' coarse samples'
}

function linking({ root, a, b }: Study) {
  for (let side = 0; side < 2; side++) {
    const enabled = 1 << side
    const x = side === 0 ? -1.35 : 1.35
    const color = new T.Color(0.085, 0.085, 0.115)
    if (a & enabled) color.add(new T.Color(1, 0.35, 0.035))
    if (b & enabled) color.add(new T.Color(0.045, 0.5, 0.98))
    shape(root, new T.TorusGeometry(0.44, 0.07, 12, 44), x, -0.5, 0.25, slate).rotation.x = 1.12
    const mat = new T.MeshStandardMaterial({
      color: color.getHex(),
      emissive: color.getHex(),
      emissiveIntensity: 0.13,
    })
    const actor = new T.Mesh(
      side === 0 ? new T.IcosahedronGeometry(0.55) : new T.TorusKnotGeometry(0.34, 0.14, 80, 10),
      mat,
    )
    actor.position.set(x, -0.35, 0.27)
    root.add(actor)
    shape(root, new T.CylinderGeometry(0.67, 0.8, 0.24, 16), x, -1.04, 0, slate).rotation.x = 0.26
    for (const [mask, c, lightX] of [
      [a, sunGold, -0.55],
      [b, 0x53beff, 0.55],
    ]) {
      if (side === 0)
        shape(root, new T.BoxGeometry(0.74, 0.18, 0.42), lightX, 1.22, 0, c, false).rotation.z = lightX * 0.25
      if (mask & enabled) bar(root, [lightX, 1.18, 0], [x, -0.12, 0], 0.019, c)
    }
  }
  const targets = ['none', 'left', 'right', 'both']
  return 'Warm → ' + targets[a] + ' · cool → ' + targets[b]
}

export function lights(s: Study) {
  const { a, b, id } = s
  switch (id) {
    case 111:
      panel(
        s,
        room +
          `
   float x=-2.87+a*.021;
   float opening=step(-2.87,p.x)*step(p.x,x);
   float direct=opening*floorPixel;
   float returned=b*.01*a*.01*exp(-.73*sq(p.x-(x-2.87)*.5)-max(0.,p.y));
   rgb+=direct*base*vec3(3.,2.3,.92);
   rgb+=returned*vec3(1.7,.87,.17)*(1.-floorPixel);
   rgb=mix(rgb,mix(vec3(.19,.12,.08),foam,opening),rect(p-vec2(-1.82,1.19),vec2(1.05,.23)));
  `,
      )
      return 'Return gain ' + pct(a * b * 0.0001)
    case 118:
      panel(
        s,
        room +
          `
   float incident=exp(-.45*sq(p.x-b*.01)-sq(p.y+.32));
   float red=a*.01*exp(-.2*sq(b*.01+2.42));
   float wall=step(p.x,-2.36);
   rgb+=base*incident*2.7;
   rgb=mix(rgb,vec3(.91,.065,.018)*(.12+red),wall);
   rgb+=vec3(.88,.09,.024)*red*exp(-.91*abs(p.x+2.36))*(1.-wall)*floorPixel;
   rgb+=foam*rect(p-vec2(b*.01,1.29),vec2(.41,.084));
  `,
      )
      return 'Red bounce gain ' + pct(a * 0.01 * Math.exp(-0.2 * (b * 0.01 + 2.42) ** 2))
    case 119:
      panel(
        s,
        room +
          `
   vec3 tint[5];
   tint[0]=vec3(1.,.72,.17);
   tint[1]=vec3(1.,.6,.21);
   tint[2]=vec3(.86,.43,.48);
   tint[3]=vec3(.51,.42,.73);
   tint[4]=vec3(.28,.65,.7);
   vec2 point[5];
   point[0]=vec2(-2.44,.68);
   point[1]=vec2(-1.44,-.68);
   point[2]=vec2(-.28,.72);
   point[3]=vec2(1.07,-.65);
   point[4]=vec2(2.28,.81);
   float power=1.;
   for(int i=0;i<5;i++){
    if(i>int(a))break;
    float d=distance(p,point[i]);
    float region=i%2==0?1.-floorPixel:floorPixel;
    rgb+=power*tint[i]*region*(exp(-.91*d*d)+.56*ridge(d,.11));
    power*=b*.009;
   }
  `,
      )
      return 'Energy retained after ' + a + ' hops · ' + pct((b * 0.009) ** a)
    case 120:
      return crate(s)
    case 121:
      panel(
        s,
        `
   vec2 texels=floor(st*vec2(a,floor(a*.5)))+0.5;
   vec2 uv=texels/vec2(a,floor(a*.5))-.5;
   float t=radians(b);
   vec2 g=mat2(cos(t),sin(t),-sin(t),cos(t))*uv;
   float window=rect(g,vec2(.31,.36))*(1.-rect(g,vec2(.023,.38)))*(1.-rect(g,vec2(.33,.02)));
   vec3 wall=vec3(.39,.27,.15)*(.86+.14*noise(p*63.));
   rgb=wall*mix(vec3(.12,.21,.38),vec3(2.4,2.5,2.),window);
   rgb*=1.-.22*grid(st*vec2(a,floor(a*.5)),.035);
  `,
      )
      return a + ' × ' + Math.floor(a / 2) + ' · ' + a * Math.floor(a / 2) + ' stored light samples'
    case 122:
    case 123:
      return probes(s)
    case 125:
      panel(
        s,
        `
   vec2 q=vec2(mod(p.x,3.2)-1.6,p.y);
   vec3 env=vec3(.21,.39,.61)*(.58+st.y*.54)+vec3(1.)*rect(q+vec2(.58,.0),vec2(.36,.8));
   float lamp=rect(q-vec2(.55,.0),vec2(.36,.8));
   env=mix(env,vec3(b,b*.73,b*.28),lamp);
   rgb=(p.x<0.?min(env,vec3(1.)):env)*exp2(a);
   rgb+=gold*ridge(p.x,.012);
  `,
      )
      return 'Lamp before display clamp · left ' + (2 ** a).toFixed(2) + ' · right ' + (b * 2 ** a).toFixed(2)
    case 126:
      panel(
        s,
        `
   vec2 q=p+vec2(.0,.32);
   float r=length(q);
   vec3 n=vec3(q,sqrt(max(.0,1.22-r*r)))/1.1045;
   vec3 reflected=reflect(vec3(0.,0.,-1.),n);
   float dz=max(.00001,reflected.z);
   vec2 hit=q+reflected.xy*(1.55-n.z)/dz;
   float light=rect(hit-vec2(.0,1.18),vec2(a,b)*.005)*step(0.,reflected.z);
   float fixture=rect(vec2(p.x,p.y-1.2),vec2(a*.005,b*.0018));
   rgb=mix(ink+gold*fixture,sky(reflected)*.4+light*gold*1.6,step(r,1.1045));
  `,
      )
      return 'Emitter area ' + (a * b * 0.0001).toFixed(2) + ' m²'
    case 127:
      panel(
        s,
        `
   vec2 q=p*vec2(.58,1.);
   float v=fract((p.x+p.y*.56-a*.01)/(b*.01));
   float mask=smoothstep(.15,.23,v)*(1.-smoothstep(.72,.79,v));
   float cone=1.-smoothstep(1.16,1.49,length(q));
   vec3 tiles=mix(vec3(.07,.1,.15),vec3(.21,.31,.41),hash(floor(p*2.3)));
   rgb=tiles*(.27+cone*(.4+mask*2.8)*vec3(1.29,1.,.6))*(1.-.74*grid(p*2.3,.04));
  `,
      )
      return (100 / b).toFixed(2) + ' bars per meter'
    case 128:
      panel(
        s,
        `
   vec2 q=vec2(mod(p.x,3.2)-1.6,p.y);
   float angle=radians(a);
   float theta=atan(q.x,1.2-q.y)-angle;
   float lobe=p.x<0.?pow(max(.0,cos(theta)),b):pow(max(.0,cos(theta-.46)),b)+pow(max(.0,cos(theta+.46)),b);
   float d=max(.56,length(vec2(q.x,q.y-1.2)));
   rgb+=gold*lobe*.78/(d*d)*step(q.y,1.2);
   if(p.y<-.93){
    float t=atan(q.x,2.13)-angle;
    float light=p.x<0.?pow(max(0.,cos(t)),b):pow(max(0.,cos(t-.46)),b)+pow(max(0.,cos(t+.46)),b);
    rgb+=vec3(.07,.1,.17)+gold*light/(1.+sq(q.x/2.13));
   }
   rgb+=foam*rect(vec2(q.x,q.y-1.23),vec2(.24,.065));
   rgb+=teal*ridge(p.x,.008);
  `,
      )
      return 'Single peak on left · lobes ±26° on right'
    case 129:
      return linking(s)
    case 130:
      panel(
        s,
        room +
          `
    float crop=-3.2+a*.039;
    float source=rect(p-vec2(-1.6,.77),vec2(1.,.54));
    rgb+=teal*source;
    float sum=0.;
    for(int i=0;i<32;i++){
     float x=-2.6+(float(i)+.5)/16.;
     float d=length(vec2(x-p.x,.57-p.y));
     if(x>crop&&d<b*.01)sum+=1./(1.+d*d);
    }
    rgb+=teal*floorPixel*sum/19.;
    rgb=mix(ink,rgb,step(crop,p.x))+gold*ridge(p.x-crop,.012);
  `,
      )
      return Math.round(Math.max(0, Math.min(1, (2.6 - a * 0.039) / 2)) * 100) + '% of source on screen'
    case 131:
      panel(
        s,
        `
   vec2 uv=vec2(p.x,abs(p.y));
   rgb+=gold*rect(uv-vec2(0.,.77),vec2(b*.005,.51))*step(0.,p.y);
   if(p.y<0.){
    float sum=0.;
    for(int i=0;i<32;i++){
     if(i>=int(a))break;
     vec2 seed=gl_FragCoord.xy+float(i)*vec2(91.,11.);
     float d=hash(seed),phi=6.283*hash(seed+2.71);
     vec3 ray=vec3(sqrt(d)*cos(phi),sqrt(1.-d),sqrt(d)*sin(phi));
     if(ray.z>=-.00001)continue;
     vec2 hit=vec2(p.x,0.)+ray.xy*p.y/ray.z;
     sum+=rect(hit-vec2(0.,.77),vec2(b*.005,.51));
    }
    rgb+=gold*sum*4./a;
   }
  `,
      )
      return a + ' cosine-weighted rays per floor pixel'
    default:
      return pathTracer(s)
  }
}

function pathTracer(s: Study) {
  panel(
    s,
    `
   vec3 result=vec3(0.);
   for(int i=0;i<24;i++){
    if(i>=int(a))break;
    vec3 origin=vec3(0.,0.,3.);
    vec3 ray=normalize(vec3(p.xy*.625,-2.));
    vec3 weight=vec3(1.);
    for(int j=0;j<5;j++){
     if(j>=int(b))break;
     vec3 halfSize=vec3(2.,1.,1.);
     vec3 faces=(sign(ray)*halfSize-origin)/(ray+vec3(1.e-7));
     float closest=min(faces.x,min(faces.y,faces.z));
     vec3 n=vec3(0.);
     vec3 pigment=vec3(.79);
     bool ceiling=false,escapeRoom=false;
     if(closest==faces.x){
      n.x=-sign(ray.x);
      pigment=ray.x>0.?vec3(.96,.2,.08):vec3(.08,.75,.72);
     }else if(closest==faces.y){
      ceiling=ray.y>0.;
      n.y=1.;
     }else{
      escapeRoom=ray.z>0.;
      n.z=1.;
     }
     float d=sphere(origin,ray,vec3(.22,-.38,-.16),.62);
     bool ballHit=d>.0001&&d<closest;
     if(ballHit){
       closest=d;
       n=normalize(origin+d*ray-vec3(.22,-.38,-.16));
       pigment=vec3(.87,.64,.28);
     }
     else if(ceiling){result+=weight*1.75;break;}
     else if(escapeRoom)break;
     origin+=closest*ray+.001*n;
     weight*=pigment;
     vec2 seed=gl_FragCoord.xy+vec2(float(i)*37.5,float(j)*84.4);
     float h=2.*hash(seed)-1., phi=6.283*hash(seed+4.57);
     float ring=sqrt(max(0.,1.-h*h));
     ray=normalize(n+vec3(ring*cos(phi),ring*sin(phi),h));
    }
   }
   rgb=result/a;
 `,
  )
  return s.a + ' paths · up to ' + s.b + ' intersections each'
}
