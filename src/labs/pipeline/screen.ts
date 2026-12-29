import {
  Data3DTexture,
  LinearFilter,
  Mesh,
  PlaneGeometry,
  ShaderMaterial,
  RepeatWrapping,
  type IUniform,
} from 'three'
import { tiles, track } from './track'
import type { Study } from '../../worlds/primitives'

const shaders: Record<number, string> = {
  221: `for(int i=0;i<16;i++)col+=race(uv+vec2(.26*A*B*(float(i)/15.-.5),0.),.5)/16.;`,
  222: `for(int i=0;i<16;i++)col+=race(uv,.5+.51*A*B*(float(i)/15.-.5))/16.;`,
  223: `float s=A*exp(-2.8*B),r=.19*s*sin(35.*B+1.);
 vec2 q=mat2(cos(r),-sin(r),sin(r),cos(r))*(uv-.5)*.81;
 col=race(q+.5+s*vec2(.08*sin(41.*B),.1*cos(28.*B)),.5);`,
  224: `float gap=.20*A*(1.-exp(-B/max(.001,A)));
 float shift=.19*(B-.5)-gap*.4;
 col=race(.75*(uv-.5)+.5+vec2(shift,0.),.5+gap,.5+shift);`,
  225: `float ratio=tan(radians(a*.5+9.*B))/tan(radians(59.));
 col=race(.5+(uv-.5)*ratio,.5);`,
  226: `col=race(uv,.5);
 for(int i=0;i<7;i++){
  float t=float(i)*.27-.62;
  vec2 q=(uv-.5+t*(source-.5))*aspect;
  float r=.032+.094*hash(vec2(t,1.)), d=length(q)/r;
  col+=B*(.13+.14*smoothstep(.72,1.,d))*(1.-smoothstep(.97,1.,d))*mix(vec3(.16,.88,.96),vec3(1.,.51,.22),fract(t*3.));
 }`,
  231: `col=race(uv,.5);
 for(int j=0;j<3;j++){
  float n=float(j);
  vec2 q=uv*aspect*(14.+n*9.),cell=floor(q);
  float r=length(fract(q)-.25-.5*vec2(hash(cell),hash(cell+7.)));
  float dust=1.-smoothstep(.01,.21,r);
  col+=B*vec3(1.,.74,.35)*dust*hash(cell+2.)*exp(-2.8*length((uv-source)*aspect-n*.009));
 }`,
  234: `col=race(uv,.5);col=mix(col,texture(lut,(clamp(col,0.,1.)*(a-1.)+.5)/a).rgb,B);`,
  237: `vec2 p=vec2(fract(uv.x*2.),uv.y);
 vec3 code=clamp(race(vec2(.25+.5*p.x,p.y),.5),0.,1.);
 if(p.y<.14)code=vec3((floor(p.x*7.)+.5)/7.);
 vec3 decoded=mix(code/12.92,pow((code+.055)/1.055,vec3(2.4)),step(.04045,code));
 vec3 lit=(uv.x<.5?code:decoded)*exp2(a);
 vec3 mapped=mix(lit,lit/(1.+lit),B);
 col=mix(12.92*mapped,1.055*pow(mapped,vec3(1./2.4))-.055,step(.0031308,mapped));`,
  238: `col=pow(race(uv,.5),vec3(2.2))*2.;
 col=col*(1.+.13*col)/(.74+col*(.25+1.5*B));col*=mix(vec3(1.),smoothstep(vec3(.02),vec3(.53),col),A);
 col=pow(col,vec3(.4545));`,
  239: `float lum=0.;
 for(int i=0;i<24;i++)lum+=L(tunnel((vec2(mod(float(i),6.),floor(float(i)/6.))+.5)/vec2(6.,4.),A))/24.;
 col=tunnel(uv,A)*mix(1.,clamp(.42/max(.01,lum),.55,3.8),1.-exp(-4.*B));`,
  240: `float sum=0.;
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)sum+=L(tunnel(uv+vec2(float(x),float(y))*(.005+B*.2),.68))/9.;
 col=tunnel(uv,.68)*mix(1.,clamp(.4/max(.02,sum),.6,4.),A);`,
  243: `col=race(uv,.5);
 vec2 d=(uv-source)*aspect;float r=length(d);
 float lobe=pow(.5+.5*cos(a*atan(d.y,d.x)),53.);
 col+=vec3(1.,.77,.46)*lobe*exp(-r/(.01+B*.26))*1.6;`,
  245: `col=race(uv,.5);
 float l=clamp(L(col),0.,1.);vec3 c=(col-l)*(1.+A*3.);
 float fit=min(1.,min((1.-l)/max(.001,max(c.r,max(c.g,c.b))),l/max(.001,-min(c.r,min(c.g,c.b)))));
 col=l+c*mix(1.,fit,B);`,
  255: `float dx=.36*A-.27*B;
 vec2 pan=vec2(.27*B,0.);
 vec2 q=vec2(.03,.0)+uv*vec2(.75,1.)+.75*pan;
 col=race(q,.03+.75*(.34+dx+pan.x));
 for(int i=0;i<5;i++){
  float n=float(i);
  col=mix(col,vec3(.16,1.,.95),arrow(uv,vec2(.29+.147*n,.71+.04*mod(n,2.)),-.27*B));
 }
 col=mix(col,vec3(1.,.95,.35),arrow(uv,vec2(.34,.32),dx));`,
  257: `float shift=A*.28;
 col=mix(race(uv,.54-shift+shift*B),race(uv,.54),.48);`,
  258: `vec3 base=dirty(uv);float weight=0.;
 for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){
  vec3 s=dirty(uv+vec2(float(i),float(j))*b/(aspect*630.));
  float w=exp(-5.*dot(s-base,s-base));col+=s*w;weight+=w;
 }
 col/=weight;`,
  265: `vec2 scale=vec2(a,.5*a);
 vec2 p=vec2(.25+.5*fract(uv.x*2.),uv.y);
 vec2 q=(floor(p*scale)+.5)/scale;
 vec3 current=race(q,.56);
 col=uv.x<.5?current:mix(current,race(q,.56-B*.22),.55);`,
  266: `vec2 scale=vec2(a,.5*a);
 vec2 p=vec2(.15+.5*fract(uv.x*2.),uv.y);
 vec2 q=(floor(p*scale)+.5)/scale;
 float plume=exp(-length((q-vec2(.51,.16))*vec2(12.,18.)));
 float old=exp(-length((q-vec2(.29,.18))*vec2(10.,15.)));
 float reactive=uv.x<.5?0.:B*smoothstep(.0,.08,max(old,plume));
 col=race(q,.51)+vec3(.14,1.3,1.8)*mix(.28*plume+1.15*old,1.4*plume,reactive);`,
  267: `vec2 scale=vec2(a,.5*a);
 vec2 p=vec2(.4+.2*fract(uv.x*2.),.20+.40*uv.y);
 vec2 q=floor(p*scale),delta=vec2(.65,.48)*B;
 vec3 first=race((q+.15)/scale,.5);
 col=uv.x<.5?first:.5*(first+race((q+.15+delta)/scale,.5));
 if(uv.y<.22){
  vec2 cell=fract(vec2(uv.x*10.,uv.y/.22));
  col=vec3(.04,.09,.19)+.2*step(min(cell.x,cell.y),.024);
  if(distance(cell,vec2(.15))<.098)col=vec3(.99,.74,.28);
  if(uv.x>.5&&distance(cell,vec2(.15)+delta)<.075)col=vec3(.2,.94,.85);
 }`,
  279: `vec2 stepSize=vec2(160.,80.)/a;
 float f=1.-step(.11,abs(uv.x-B));
 vec2 q=(floor(uv*stepSize)+.5)/stepSize;
 col=mix(race(q,.5),race(uv,.5),f);
 if(abs(abs(uv.x-B)-.11)<.0017)col=vec3(.32,1.,.85);`,
  280: `vec2 q=vec2(fract(uv.x*2.),uv.y);
 float start=.5-B*.26,end=.5+B*.26;
 col=uv.x<.5?mix(race(q,start),race(q,end),A):race(q,mix(start,end,A));
 if(abs(uv.x-.5)<.002)col=vec3(1.);`,
}
const highway = /* glsl */ `
uniform sampler2D land,car;
vec2 source;
vec3 race(vec2 q,float x,float offset){
 vec3 color=texture2D(land,q).rgb;
 float d=length((q-source)*aspect);
 color+=vec3(.65,.39,.082)*exp(-d*7.);
 color=mix(color,vec3(1.46,1.09,.68),1.-smoothstep(.079,.081,d));
 vec2 suv=(q-vec2(x+offset-.5,.326))/vec2(.345,.306)+.5;
 vec4 layer=texture2D(car,suv);
 return mix(color,layer.rgb,layer.a);
}
vec3 race(vec2 q,float x){return race(q,x,.5);}
float L(vec3 c){return dot(c,vec3(.21,.72,.07));}
vec3 dirty(vec2 q){return race(q,.5)+(hash(floor(q*vec2(540.,270.)))-.5)*A*.66;}
vec3 tunnel(vec2 q,float mask){
 float d=length((q-vec2(.5,.43))*vec2(1.6,1.));
 return race(q,.5)*mix(1.,.15,smoothstep(.84-mask*.79,.85-mask*.79,d));
}
float arrow(vec2 q,vec2 start,float len){
 vec2 p=q-start;
 float base=1.-smoothstep(.005,.008,length(p*aspect));
 float shaft=step(abs(p.y),.0035)*step(abs(p.x-len*.5),abs(len)*.5);
 float t=(len-p.x)*sign(len);
 return max(base,max(shaft,step(0.,t)*step(t,.021)*step(abs(p.y),t)*step(.003,abs(len))));
}
`
const sampling = /* glsl */ `
uniform sampler2D field;
vec3 wing(vec2 p){
 float d=p.y-.25-p.x*.37;
 return abs(d)<.055?vec3(1.,.75,.28):d>.085?vec3(.11,.2,.39):vec3(.26,.86,.78);
}
vec3 sampleWing(vec2 p,float width){return wing((floor(p*vec2(width,width*.5))+.5)/vec2(width,width*.5));}
float edge(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
`
const samplingCases: Record<number, string> = {
  ...Object.fromEntries(
    [259, 270, 271].map((id) => [
      id,
      `
  float tilt=${id === 271 ? '.42' : 'B'};
  vec2 q=(uv-.5)*vec2(2.,1.);
  float z=1./max(.014,1.-(uv.y)*(.24+.74*tilt));
  vec2 p=q*z*${id === 271 ? '(.95-.86*B)' : '1.4'};
  ${
    id === 259
      ? `
  for(int i=0;i<12;i++){
   if(float(i)>=a)break;
   float t=(float(i)+.5)/a-.5;
   col+=textureLod(field,p+vec2(q.x*.008,.012)*z*z*t,clamp(log2(z),0.,5.)).rgb/a;
  }`
      : `col=textureLod(field,p,${id === 270 ? 'a' : '7.-a'}).rgb;`
  }
 `,
    ]),
  ),
  260: `vec2 q=vec2(fract(uv.x*2.),uv.y), res=vec2(27.,27.);
 float hits=0.,n=uv.x<.5?1.:a;
 for(int i=0;i<8;i++){
  if(float(i)>=n)break;
  vec2 offset=n==1.?vec2(.5):vec2((float(i)+.5)/n,fract(.28+float(i)*.618));
  vec2 r=(floor(q*res)+offset)/res-.5;
  hits+=step(r.x*sin(radians(b)),r.y*cos(radians(b)));
 }
 col=mix(vec3(.12,.2,.34),vec3(1.,.65,.17),hits/n);
 col*=.83+.17*step(.06,min(fract(q.x*27.),fract(q.y*27.)));`,
  261: `vec2 p=vec2(fract(uv.x*2.),uv.y);
 vec3 m=sampleWing(p,32.),r=sampleWing(p+vec2(1./32.,0.),32.),l=sampleWing(p-vec2(1./32.,0.),32.);
 vec3 t=sampleWing(p+vec2(0.,1./16.),32.),u=sampleWing(p-vec2(0.,1./16.),32.);
 float dx=abs(edge(l)-edge(r)),dy=abs(edge(t)-edge(u));
 col=uv.x<.5?m:mix(m,dx<dy?(l+r)*.5:(t+u)*.5,.75*B*step(A,max(dx,dy)));`,
  262: `vec2 p=vec2(fract(uv.x*2.),uv.y);vec3 m=sampleWing(p,45.);
 float l=0.,r=0.;
 for(float i=1.;i<=10.;i++){
  if(i>a)break;
  if(l==i-1.&&distance(m,sampleWing(p-vec2(i/45.,0.),45.))<.01)l+=1.;
  if(r==i-1.&&distance(m,sampleWing(p+vec2(i/45.,0.),45.))<.01)r+=1.;
 }
 vec3 n=sampleWing(p+vec2(0.,sign(r-l)/22.5),45.);
 col=uv.x<.5?m:mix(m,n,B*.65*abs(l-r)/(1.+l+r));`,
  263: `vec2 p=vec2(fract(uv.x*2.),uv.y);vec3 m=sampleWing(p,34.);
 for(int i=0;i<12;i++){if(float(i)>=a)break;
 vec2 j=fract(vec2(float(i)*.618,float(i)*.373)+.5)-.5;
 col+=wing((floor(p*vec2(34.,17.))+.5+j)/vec2(34.,17.))/a;}
 col=uv.x<.5?m:mix(m,col,B);`,
  264: `vec2 p=vec2(fract(uv.x*2.),uv.y);
 for(int i=0;i<12;i++){if(float(i)>=b)break;
 vec2 j=fract(vec2(float(i)*.618,float(i)*.373)+.5)-.5;
 vec2 scale=vec2(a,a*.5);
 col+=wing((floor(p*scale+j)+.5-j)/scale)/b;}
 if(uv.x<.5)col=sampleWing(p,a);`,
  256: `vec2 p=vec2(fract(uv.x*2.),uv.y);
 float x=A*step(length(p-vec2(.37,.54)),.32),y=B*step(length(p-vec2(.63,.46)),.32);
 vec3 amber=vec3(1.,.62,.08),cyan=vec3(.07,.87,.96),back=vec3(.085,.12,.19)+.07*mod(floor(20.*p.x)+floor(20.*p.y),2.);
 col=uv.x<.5?mix(mix(back,amber,x),cyan,y):mix((amber*x+cyan*y)/max(.001,x+y),back,(1.-x)*(1.-y));`,
}
function palette(n: number) {
  const data = new Uint8Array(n ** 3 * 4)
  let i = 0
  for (let z = 0; z < n; z++)
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const r = x / (n - 1),
          g = y / (n - 1),
          b = z / (n - 1)
        for (const v of [
          r ** 2.8 * 0.79 + g * 0.18,
          0.12 + Math.sqrt(g) * 0.87,
          0.15 + 0.9 * b * b - 0.16 * r,
          1,
        ])
          data[i++] = Math.min(255, Math.max(0, 255 * v))
      }
  const t = new Data3DTexture(data, n, n, n)
  t.magFilter = t.minFilter = LinearFilter
  t.needsUpdate = true
  return t
}
export function screen({ root, id, a, b }: Study) {
  const road = !!shaders[id]
  const uniforms: Record<string, IUniform> = { a: { value: a }, b: { value: b } }
  if (road) Object.assign(uniforms, track())
  if (id === 234) uniforms.lut = { value: palette(a) }
  if ([259, 270, 271].includes(id)) {
    const tex = tiles()
    tex.wrapS = tex.wrapT = RepeatWrapping
    uniforms.field = { value: tex }
  }
  const mat = new ShaderMaterial({
    uniforms,
    vertexShader:
      'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `
 varying vec2 v;
 uniform float a,b;
 #define A (a*.01)
 #define B (b*.01)
 const vec2 aspect=vec2(2.,1.);
 float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.54);}
 ${id === 234 ? 'uniform highp sampler3D lut;' : ''}
 ${road ? highway : sampling}
 void main(){
 vec2 uv=v;
 ${road ? 'source=vec2(' + ([226, 231].includes(id) ? '.15+.7*A' : '.64') + ',.718);' : ''}
 vec3 col=vec3(0.);
 ${shaders[id] ?? samplingCases[id]}
 ${[237, 256, 260, 261, 262, 263, 264, 265, 266, 267].includes(id) ? 'if(abs(uv.x-.5)<.002)col=vec3(1.);' : ''}
 gl_FragColor=vec4(clamp(col,0.,1.),1.);
 }`,
  })
  root.add(new Mesh(new PlaneGeometry(6.6, 3.3), mat))
  if (id === 256) return 'Ordered alpha  /  Weighted accumulation'
  if (id === 280) return 'Crossfade  /  Motion interpolation'
  if (id === 260) return 'Center test / Coverage samples per pixel × ' + a
  if (id === 261) return 'Unfiltered / Contrast above ' + a + '% eligible for blending'
  if (id === 262) return 'Stair steps / Search radius ' + a + ' px'
  if (id === 263) return 'Single frame / Phases × ' + a + ' at ' + b + '% weight'
  if (id === 264) return 'Source grid / Jitter phases × ' + b
  if (id === 265) return 'Current / History shifted by ' + (0.0022 * a * b).toFixed(1) + ' source pixels'
  if (id === 266) return 'Old exhaust retained / ' + b + '% rejection in plume cores'
  if (id === 267) return 'Gold sample / Gold + cyan · ' + (b * 0.0065).toFixed(2) + ' px horizontal offset'
  if (id === 234) return (a ** 3).toLocaleString('en-US') + ' RGB table entries'
  if (id === 271) return 'Finest resident level · ' + (7 - a)
  if (id === 259) return 'Samples along the ground projection × ' + a
  if (id === 255)
    return (
      'Car ' + ((36 * a - 27 * b) / 100).toFixed(1) + '% · Background ' + (-0.27 * b).toFixed(1) + '% of width'
    )
  if (id === 237) return 'Middle patch before exposure · Untreated 0.500 / Linear 0.214'
  if (id === 221 || id === 222)
    return (
      (id === 221 ? 'Whole frame' : 'Car only') +
      ' · Travel across ' +
      (((id === 221 ? 0.26 : 0.51) * a * b) / 100).toFixed(1) +
      '% of frame during exposure'
    )
  if (id === 223) return 'Shake envelope · ' + (a * Math.exp(-0.028 * b)).toFixed(1) + '% of full strength'
  if (id === 224)
    return (
      'Camera lag · ' +
      ((0.2 * a * (1 - Math.exp(-b / Math.max(0.1, a)))) / 0.75).toFixed(1) +
      '% of frame width'
    )
  if (id === 225) return 'Horizontal field of view · ' + (a + 0.18 * b).toFixed(1) + '°'
  if (id === 226) return 'Seven ghost images along the sun–center axis'
  if (id === 231) return 'Dust stays on the lens · Light moves with the sun'
  if (id === 238) return 'Toe → dark bumper · Shoulder → bright sky'
  if (id === 239)
    return 'Whole frame · ' + Math.round(100 * (1 - Math.exp(-0.04 * b))) + '% of exposure change applied'
  if (id === 240) return 'Nine local samples · ' + (0.5 + 0.2 * b).toFixed(1) + '% of frame height apart'
  if (id === 243) return a + ' rays · ' + (360 / a).toFixed(1) + '° apart'
  if (id === 245) return 'Chroma ×' + (1 + 0.03 * a).toFixed(2) + ' before compression'
  if (id === 257)
    return 'Residual history error · ' + (0.28 * a * (1 - b * 0.01)).toFixed(1) + '% of frame width'
  if (id === 258) return '5 × 5 samples · Similar colors carry more weight'
  if (id === 279) return 'Full detail inside cyan lines · ' + a + '× coarser spacing outside'
  return 'Forced mip level · ' + a
}
