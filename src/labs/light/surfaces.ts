import type { Study } from '../../worlds/primitives'
import { T, field, panel, bar, ball, arrow, mint, sunGold, paper, rad } from './kit'

function flag(s: Study) {
  const { a, b, root } = s
  const cols = 43,
    rows = 21
  const tex = field(cols * rows, 12, (i, f) => {
    const u = (i % cols) / (cols - 1),
      v = Math.floor(i / cols) / (rows - 1)
    const angle = 8.6 * u + 0.8 * v - f * 0.46
    return [
      -0.27 * u * (1 + Math.cos(angle)),
      -0.34 * u * u + 0.17 * u * Math.sin(angle - 0.9),
      u * 0.66 * Math.sin(angle),
    ]
  })
  // Inspect eight equally spaced vertices on the center strip in the same texture.
  const table = panel(
    s,
    `
    vec2 gridPos=vec2(st.x,1.-st.y)*vec2(8.,12.);
    ivec2 cell=ivec2(floor(gridPos));
    int vertex=10*43+cell.x*6;
    float z=texelFetch(clip,ivec2(vertex,cell.y),0).z;
    vec2 edge=abs(fract(gridPos)-.5);
    vec3 fill=mix(ink,z<0.?vec3(.39,.17,.81):teal,abs(z)/.66);
    rgb=mix(fill,ink,step(.462,max(edge.x,edge.y)));
    if(cell.y==int(a)){
      if(edge.y>.385)rgb=gold;
      if(cell.x==6 && length(edge)<.31)rgb=foam;
    }else rgb*=.52;
    `,
    'uniform sampler2D clip;',
    { clip: { value: tex } },
  )
  table.scale.set(0.292, 0.875, 1)
  table.position.x = -2.17
  const pole = new T.Group()
  pole.scale.setScalar(0.83)
  pole.position.x = 0.94
  root.add(pole)
  const flag = new T.Mesh(
    new T.PlaneGeometry(4.58, 2.1, cols - 1, rows - 1),
    new T.ShaderMaterial({
      uniforms: { clip: { value: tex }, row: { value: a }, strength: { value: b / 100 } },
      side: T.DoubleSide,
      vertexShader: `
    varying vec2 coord;
    varying vec3 pos;
    uniform sampler2D clip;
    uniform int row;
    uniform float strength;
    void main(){
      coord=uv;
      pos=position+texelFetch(clip,ivec2(gl_VertexID,row),0).xyz*strength;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
    }`,
      fragmentShader: `
   varying vec2 coord;
   varying vec3 pos;
   void main(){
    vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
    vec2 d=abs(coord-.5)*vec2(2.2,1.);
    float diamond=d.x+d.y;
    bool border=d.x>1.024||d.y>.44;
    vec3 base=border||diamond<.17||abs(diamond-.31)<.023?vec3(1.,.61,.12):mix(vec3(.48,.015,.045),vec3(.98,.06,.12),coord.y);
    gl_FragColor=vec4(base*(.24+.85*max(0.,dot(n,normalize(vec3(.75,.4,.5))))),1.);
    float marker=length((coord-vec2(36./42.,.5))*vec2(2.2,1.));
    if(marker<.064)gl_FragColor.rgb=marker<.044?vec3(1.):vec3(.012);
    #include <colorspace_fragment>
   }`,
    }),
  )
  flag.position.set(0.13, 0.25, 0)
  pole.add(flag)
  bar(pole, [-2.2, -1.55, 0], [-2.2, 1.42, 0], 0.053, sunGold, true)
  ball(pole, [-2.2, 1.43, 0], 0.11, sunGold)
  return 'Texture row ' + a + ' (0–11) · 8 of ' + cols * rows + ' vertex lookups shown'
}

function stencil({ a, b, root }: Study) {
  const mat = new T.ShaderMaterial({
    uniforms: { center: { value: a / 100 }, radius: { value: b / 200 } },
    vertexShader: `varying vec3 q;varying vec3 n;void main(){n=normal; q=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,
    fragmentShader: `varying vec3 q;varying vec3 n;uniform float center,radius;
  void main(){
    vec2 p=(q.xy-vec2(center,0.))/radius;
    float r=length(p);
    vec3 stone=vec3(.086,.145,.2)*(.73+.32*fract(q.z*9.));
    float stamp=1.-smoothstep(.97,1.,r);
    bool crossbar=max(abs(p.x),abs(p.y))<.55&&min(abs(p.x),abs(p.y))<.16;
    vec3 paint=r>.85||crossbar?vec3(1.,.85,.56):vec3(.96,.075,.026);
    gl_FragColor=vec4(mix(stone,paint,stamp)*(.48+.48*max(0.,n.z)),1.);
    #include <colorspace_fragment>
  }`,
  })
  let count = 0
  for (let j = 0; j < 7; j++)
    for (let i = -3; i <= 3; i++) {
      const mid = (i + 0.5 * (j % 2)) * 0.98
      const left = Math.max(mid - 0.47, -3.12),
        right = Math.min(mid + 0.47, 3.12)
      if (right <= left) continue
      const x = (left + right) * 0.5,
        w = right - left
      const brick = new T.Mesh(new T.BoxGeometry(w, 0.39, 0.2), mat)
      brick.position.set(x, (j - 3) * 0.43, 0.083 * Math.sin(91 * i + j * 29))
      root.add(brick)
      const dx = Math.max(0, Math.abs(x - a / 100) - w / 2)
      if (Math.hypot(dx, Math.max(0, Math.abs(brick.position.y) - 0.195)) < b / 200) count++
    }
  return count + (count === 1 ? ' brick intersects' : ' bricks intersect') + ' the projection'
}

const paving = /* glsl */ `
vec3 cell(vec2 p){
 vec2 id=floor(p),uv=fract(p);
 float d1=9.,d2=9.,seed=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec2 k=vec2(i,j);
  vec2 site=k+.2+.6*vec2(hash(id+k),hash(id+k+24.));
  float d=distance(uv,site);
  if(d<d1){d2=d1;d1=d;seed=hash(id+k+9.);}
  else d2=min(d,d2);
 }
 return vec3(d2-d1,d1,seed);
}
`
const heights = /* glsl */ `
 vec3 rock=cell(p*1.35);
 float grit=cloud(p*17.);
 float z=smoothstep(.01,.21,rock.x)*(.3+.59*rock.z)+.17*grit;
 vec3 basalt=mix(vec3(.04,.04,.055),vec3(.21,.32,.37),z)*(.77+.3*grit);
 float bevel=clamp((-dFdx(z)+dFdy(z))*5.,-.6,1.);
 basalt*=1.+bevel;
`
const normalLight = /* glsl */ `
 vec3 n=normalize(vec3(slopes,1.));
 vec3 r=reflect(vec3(0.,0.,-1.),n);
 rgb=mix(vec3(.007,.036,.08),vec3(.03,.46,.54),sat(r.y*.7+.4));
 rgb+=vec3(.8,.96,1.)*pow(sat(dot(normalize(vec3(.32,.44,1.)),r)),50.);
 rgb+=vec3(1.,.61,.29)*exp(-35.*sq(r.x+.62));
 rgb*=1.-.52*dot(st-.5,st-.5);
 if(max(abs(p.x)-3.08,abs(p.y)-1.48)>.0)rgb=mix(ink,gold*.64,ridge(max(abs(p.x)-3.08,abs(p.y)-1.48),.048));
`
export function surfaces(s: Study) {
  const { a, b, id } = s
  switch (id) {
    case 82:
      return flag(s)
    case 85:
      panel(
        s,
        heights +
          `
    float w=.004+.003*b;
    float fill=1.-smoothstep(a*.01-w,a*.01+w,z);
    rgb=mix(basalt,vec3(.62,.27,.078)*(.65+.52*grit),fill);
    rgb+=gold*fill*(1.-fill)*.36;
  `,
        paving,
      )
      return 'Blend midpoint ' + a + '% height · transition spans ' + (0.8 + b * 0.6).toFixed(1) + '%'
    case 86:
      panel(
        s,
        `
    vec2 uv=p*b*.43;
    vec2 q=p+a*.018*(vec2(cloud(uv),cloud(uv+7.))-.5);
    float v=q.y+.28*q.x;
    float thick=pow(abs(cos(v*5.7)),13.);
    float thread=pow(abs(cos(v*26.)),20.);
    rgb=mix(ink,sea,.22+.64*cloud(q*1.8))+.44*teal*thick+.45*gold*thread*thick;
    rgb+=foam*ridge(v,.014);
  `,
      )
      return 'Lookup shift per axis up to ' + ((a * 0.9) / 6.4).toFixed(1) + '% of slab width'
    case 87:
      panel(
        s,
        `
    float t=atan(p.y,p.x);
    float r=length(p);
    float offset=.64*sin(b*t)+.21*cos((b+7.)*t)+.15*sin((b*3.+1.)*t);
    float d=r-.98-.0044*a*offset;
    vec3 iron=vec3(.14,.2,.26)*(.76+.22*noise(p*24.)+.3*sin(p.x*3.+p.y))*(1.-.44*grid(p*.75,.009));
    rgb=mix(iron,ink,smoothstep(-.006,.006,-d));
    rgb+=gold*(exp(-abs(d)*13.)*.55+ridge(d,.027))+.68*foam*ridge(d,.009);
  `,
      )
      return 'Radius changes by up to ' + ((a * 0.44) / 0.98).toFixed(1) + '%'
    case 88:
      panel(
        s,
        heights +
          `
   float wet=smoothstep(z-.07,z+.07,mix(-.07,1.13,a*.01));
   vec2 glass=p-vec2(b*.035+.21*noise(p*5.),0.);
   float softness=mix(.63,.033,wet);
   vec2 d=abs(glass)-vec2(.86,1.21);
   float pane=1.-smoothstep(-softness,softness,max(d.x,d.y));
   float mullions=smoothstep(.04,.05+softness,min(abs(glass.x),abs(glass.y)));
   rgb=basalt*(1.-.68*wet)+vec3(.53,.81,1.)*pane*mullions*(.11+.78*wet);
  `,
        paving,
      )
      return 'Rain level ' + a + '% · low spots fill first'
    case 89:
      return stencil(s)
    case 91:
      panel(
        s,
        `
   vec2 marks=mat2(.91,.42,-.42,.91)*p;
   float mask=smoothstep(.43,.64,cloud(marks*vec2(1.6,27.))+.19*cos(marks.x*3.1));
   float width=.11+mask*a*.007;
   float strip=exp(-sq((p.x-.38*p.y-b*.033)/width))*.21/width;
   rgb=vec3(.07,.17,.22)*(.93+.15*noise(p*vec2(4.,280.)))+vec3(.81,.95,1.)*strip;
   rgb+=vec3(.3,.18,.045)*exp(-sq((p.x+2.7)/.61));
  `,
      )
      return 'Highlight spread up to ' + (1 + (a * 0.007) / 0.11).toFixed(1) + '×'
    case 92:
      panel(
        s,
        `
   vec2 q=p-vec2(-.96,-.12),r=p-vec2(1.,.15);
   float d=max(.99-dot(q,q),.67-dot(r,r));
   float depth=d>0.?sqrt(d):-.8;
   float sheet=.6+.01*b;
   float alpha=sat((sheet-depth)/(a*.01));
   float spray=smoothstep(.18,.7,cloud(p*2.7)-.12*abs(p.y))*(1.-smoothstep(.4,1.4,abs(p.y)));
   vec2 local=dot(q,q)-.99<dot(r,r)-.67?q:r;
   vec3 norm=normalize(vec3(local,depth));
   float rock=.3+sat(dot(norm,normalize(vec3(-.4,.5,.82))));
   rgb=mix(sea,vec3(.12,.19,.3)*rock*(.56+.86*cloud(p*14.)),step(0.,d));
   rgb=mix(rgb,foam,alpha*spray);
  `,
      )
      return (
        'Full spray strength at ' +
        a +
        ' cm · ' +
        (b >= 40
          ? 'in front of both rocks'
          : b >= 22
            ? 'cuts the left rock only'
            : b <= -60
              ? 'behind both rocks'
              : 'cuts both rocks')
      )
    case 93: {
      const tex = field(128, 64, (x, y) => {
        const u = (x - 63.5) / 20,
          v = (y - 31.5) / 20
        const f = b * 0.017 * Math.exp(-((Math.abs(u) - 1.5) ** 2 + v * v) * 0.66) * Math.sign(u)
        return [0.5 + (0.47 - v * f) * 0.28, 0.5 + (u - Math.sign(u) * 1.5) * f * 0.28, 0]
      })
      panel(
        s,
        `
    // Interpolate the float map even on devices without float texture filtering.
    vec2 texels=vec2(128.,64.);
    vec2 cell=st*texels-.5;
    vec2 f=fract(cell),uv=(floor(cell)+.5)/texels;
    vec2 dx=vec2(1./texels.x,0.),dy=vec2(0.,1./texels.y);
    vec2 lower=mix(texture2D(velocity,uv).rg,texture2D(velocity,uv+dx).rg,f.x);
    vec2 upper=mix(texture2D(velocity,uv+dy).rg,texture2D(velocity,uv+dx+dy).rg,f.x);
    vec2 flow=(mix(lower,upper,f.y)-.5)/.28;
    vec2 q=p-flow*a*.014;
    float line=smoothstep(.86,.95,sin(q.y*13.));
    float dash=smoothstep(.22,.31,fract(q.x*.74));
    rgb=mix(ink,sea,cloud(q*vec2(2.,11.)));
    rgb=mix(rgb,foam*.64,line*dash);
    rgb+=gold*ridge(q.y,.036);
    // Keep the vector overlay in the unwarped frame to show the lookup direction.
    vec2 centers=vec2(8.,4.);
    vec2 cellUV=(floor(st*centers)+.5)/centers;
    vec2 dir=(texture2D(velocity,cellUV).rg-.5)/.28;
    float speed=length(dir);
    if(speed>.04){
      dir/=speed;
      vec2 local=(fract(st*centers)-.5)*.8;
      float x=dot(local,dir),y=abs(dot(local,vec2(-dir.y,dir.x)));
      float extent=.06+.155*speed;
      float shaft=max(abs(x)-extent,y-.017);
      float head=max(abs(x-extent+.056)-.056,y-.68*(extent-x));
      float d=min(shaft,head);
      rgb=mix(rgb,ink,1.-smoothstep(.017,.027,d));
      rgb=mix(rgb,teal,1.-smoothstep(-.005,.005,d));
    }
   `,
        'uniform sampler2D velocity;',
        { velocity: { value: tex } },
      )
      return 'Two-channel flow map · 128 × 64 samples'
    }
    case 94:
      panel(
        s,
        `
    vec2 q=p+vec2(.45,.27);
    float d=length(q);
    vec2 slopes=q/(d+.001)*cos(14.*d-radians(a))*b*.008*exp(-.19*d);
  ` + normalLight,
      )
      return 'Normal tilt up to ' + Math.round(Math.atan(b * 0.008) / rad) + '° · flat mesh'
    case 95: {
      const t = Math.asin(Math.sin(a * rad) / (b * 0.01)) / rad
      panel(
        s,
        `
    rgb=mix(vec3(.005,.15,.23)*(.46+st.y+.12*cloud(p*4.)),ink,step(0.,p.y));
    rgb+=teal*ridge(p.y,.018);
    float angle=p.y>0.?radians(a):asin(sin(radians(a))/(b*.01));
    vec2 q=p.y>0.?-p:p;
    if(q.x>0. && q.x<=-q.y*tan(angle))rgb+=teal*ridge(length(q)-.66,.018);
    `,
      )
      const ray = (n: number, v: number, z: number): [number, number, number] => [
        Math.sin(n * rad) * v,
        -Math.cos(n * rad) * v,
        z,
      ]
      bar(s.root, [0, -1.45, 0.02], [0, 1.45, 0.02], 0.012, mint)
      arrow(s.root, ray(a, -1.51, 0.06), [0, 0, 0.06], sunGold)
      for (let j = 0; j < 10; j++)
        bar(s.root, ray(a, j * 0.15, 0.04), ray(a, j * 0.15 + 0.083, 0.04), 0.013, paper)
      arrow(s.root, [0, 0, 0.08], ray(t, 1.51, 0.08), sunGold)
      return t.toFixed(1) + '° from the normal · n₂ = ' + (b / 100).toFixed(2)
    }
    case 96:
      panel(
        s,
        `
   float crop=1.6*(1.-a*.01);
   vec2 q=vec2(p.x,abs(p.y));
   if(p.y<0.)q+=vec2(.23,.18)*(cloud(vec2(p.x*4.,p.y*30.))-.5)*b*.012;
   float source=step(0.,q.y)*step(q.y,crop);
   float hull=rect(q-vec2(0.,.19),vec2(1.27,.14))*step(abs(q.x),1.+q.y);
   float sail=step(.37,q.y)*step(q.y,1.43)*step(.055,abs(q.x))*step(abs(q.x),1.43-q.y);
   vec3 boat=mix(vec3(.14,.37,.57)+.21*q.y,vec3(.44,.07,.027),hull);
   boat=mix(boat,q.x<0.?foam:gold,sail);
   boat=mix(boat,ink,rect(q-vec2(0.,.75),vec2(.025,.69)));
   rgb=p.y>0.?mix(ink,boat,source):mix(sea,boat,source*.57);
   rgb+=gold*ridge(p.y-crop,.012);
  `,
      )
      return 'Source image remaining above the waterline ' + (100 - a) + '%'
    default:
      panel(
        s,
        `
    vec2 slopes=vec2(.42*sin(2.46*p.x+p.y),.24*cos(p.x+2.8*p.y));
    slopes+=.0028*a*vec2(sin(b*p.x+2.*p.y),cos((p.y-p.x*.4)*b));
  ` + normalLight,
      )
      return 'Fine slope gain ' + (a * 0.0028).toFixed(2)
  }
}
