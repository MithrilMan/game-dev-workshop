export const vertex = /* glsl */ `
varying vec3 world, n, tint;
varying float emission;
uniform float time;
attribute float kind;varying float store;varying vec2 paintedUV;
attribute vec3 paint;
attribute float lamp;
void main(){
 world=(modelMatrix*vec4(position,1.)).xyz;
 n=mat3(modelMatrix)*normal;
 tint=paint;
 emission=lamp;store=kind;paintedUV=uv;
 if(kind>=10.){
   world+=vec3(.18*sin(6.7*kind+time*12.),.032*sin(time*41.+kind*2.),.31*cos(kind+time*7.));
   store=0.;
 }
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`

// Colors throughout this small stylized renderer are authored in display space.
const common = /* glsl */ `
uniform int flags;
uniform float time;
uniform vec3 boat;
varying vec3 world;
bool enabled(int bit){return (flags & bit)!=0;}
const vec3 sun=normalize(vec3(.108,.151,-1.));
const vec3 haze=vec3(.99,.53,.45);
float hash(vec2 p){
 vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
 vec2 i=floor(p),u=fract(p);
 u=u*u*(3.-2.*u);
 return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),u.x),u.y);
}
vec3 air(vec3 c){
 if(!enabled(4))return c;
 float distanceToEye=length(world-cameraPosition);
 float f=1.-exp(-.017*max(0.,distanceToEye-7.));
 return mix(c,mix(vec3(.58,.46,.70),haze,.48+world.y*.009),f);
}
vec3 skyColor(vec3 ray){
 float h=max(0.,ray.y);
 vec3 c=vec3(.51,.65,.76);
 if(enabled(1)){
 c=mix(vec3(1.,.75,.48),vec3(.94,.39,.45),smoothstep(.0,.21,h));
 c=mix(c,vec3(.22,.19,.5),smoothstep(.13,.41,h));
 vec2 q=ray.xy*vec2(4.,25.)+vec2(1.+time*.68,.2);
 float clouds=noise(q)+.45*noise(q*2.7)+.22*noise(q*5.2);
 c=mix(c,vec3(1.,.72,.62),.56*smoothstep(.86,1.22,clouds)*smoothstep(.03,.24,h));
 }
 if(enabled(2)){
 float d=distance(ray,sun);
 c+=vec3(.24,.14,.08)*exp(-13.*d);
 c=mix(c,vec3(1.,1.,.87),1.-smoothstep(.043,.045,d));
 }
 return c;
}`

export const landscape =
  common +
  /* glsl */ `
varying vec3 n,tint;
varying float emission;
uniform bool mirror;varying float store;uniform sampler2D shops,hull;varying vec2 paintedUV;
void main(){
 if(mirror && world.y<0.)discard;
 vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.);
 vec3 pigment=store<0.?texture2D(hull,paintedUV).rgb:tint;
 vec3 c=pigment*(.73+.14*N.y+.05*N.x);
 if(enabled(1))c=pigment*mix(vec3(.28,.22,.38),vec3(.73,.73,1.08),.5+.5*N.y)+vec3(.02,.035,.092);
 if(enabled(2)){
  vec3 light=normalize(vec3(.5,.4,-.79));
  float direct=max(dot(N,light),0.);
  c+=direct*(.46*pigment+.25)*vec3(1.,.59,.23);
  float rim=pow(1.-abs(dot(N,normalize(cameraPosition-world))),3.);
  c+=vec3(.28,.115,.04)*rim*direct;
 }
 vec2 grain=vec2(world.x+world.z,world.y+world.x*.371);
 float timber=noise(grain*vec2(4.,38.))+.57*noise(grain*vec2(9.,83.));
 c*=.81+.21*timber;
 if(abs(world.x)>5.15)c*=.64+.36*smoothstep(.15,1.81,world.y);
 if(emission>.5)c=enabled(8)?tint*vec3(1.23,1.07,1.02):vec3(.24,.21,.23);
 if(store<0.){
   float glass=smoothstep(.57,.84,pigment.r)*smoothstep(.42,.68,pigment.g)*smoothstep(.54,.8,world.y);
   c+=.23*pigment+.16*pow(1.-abs(dot(N,normalize(cameraPosition-world))),3.);
   c=mix(c,enabled(8)?vec3(1.48,1.02,.37):vec3(.23,.18,.24),glass);
   c*=.64+.36*smoothstep(-.05,.26,world.y);
 }
 if(store>.5){
 vec2 uv=vec2(.5+sign(world.x)*(mod(world.z-4.+3.225,6.45)-3.225)/4.99,(world.y-1.08)/2.32);
 vec3 front=texture2D(shops,(vec2(store-1.,0.)+.017+.966*clamp(uv,0.,1.))*.5).rgb;
 c=enabled(8)?front:front*vec3(.27,.29,.45)+vec3(.025,.034,.057);
 }
 gl_FragColor=vec4(air(c),1.);
}`
export const sky =
  common +
  `
void main(){
 gl_FragColor=vec4(skyColor(normalize(world-cameraPosition)),1.);
}`
export const water =
  common +
  /* glsl */ `
uniform sampler2D reflection;
uniform vec2 size;
void main(){
 vec3 eye=normalize(cameraPosition-world);
 vec2 p=world.xz;
 vec2 waves=vec2(0.);
 if(enabled(64)){
  vec2 q=p*vec2(1.14,6.);
  float t=time*14.;
  waves=vec2(noise(q+vec2(t,-t)),noise(q*.46-vec2(t*.3,t)))-.5;
  waves+=.45*(vec2(noise(q*2.1+t*.3),noise(q*2.86-t))-.5);
 }
 vec3 N=normalize(vec3(.26*waves.x,1.,.48*waves.y));
 vec3 R=reflect(-eye,N);
 vec3 c=enabled(1)?vec3(.036,.16,.265):vec3(.13,.35,.42);
 vec3 ref=skyColor(R);
 if(enabled(32)){
   vec2 uv=gl_FragCoord.xy/size;
   uv.y=1.-uv.y;
   ref=texture2D(reflection,clamp(uv+waves*vec2(.036,.124),.001,.999)).rgb;
 }
 float f=enabled(16)?.075+.91*pow(1.-clamp(dot(N,eye),0.,1.),5.):.39;
 c=mix(c,ref,f);
 c+=vec3(.05,.16,.18)*max(0.,waves.y);
 if(enabled(2))c+=vec3(1.,.55,.18)*pow(max(0.,dot(R,sun)),178.);
 c*=.69+.31*smoothstep(0.,2.05,distance(world.xz,boat.xz));
 if(enabled(64)&&enabled(2))c+=vec3(.39,.27,.19)*pow(max(0.,dot(R,sun)),39.)*smoothstep(.42,.71,noise(p*vec2(9.,46.)));
 if(enabled(128)){
  vec2 offset=p-boat.xz;
  float behind=offset.y+.4;
  float edge=abs(abs(offset.x)-.71-.29*behind+.07*sin(p.y*6.+time*32.));
  float s=noise(p*vec2(7.,4.)+time*8.)+.42*noise(p*21.);
  float foam=1.-smoothstep(.025,.25+.2*behind,edge);
  foam+=.39*exp(-abs(offset.x))*smoothstep(1.5,2.,behind);
  c=mix(c,vec3(.78,.97,1.),smoothstep(.55,1.22,foam*s+.36*foam)*smoothstep(0.,.9,behind)*(1.-smoothstep(2.,6.,behind)));
 }
 gl_FragColor=vec4(air(c),1.);
}`

export const sparksVertex = /* glsl */ `
uniform float time;
uniform vec2 size;
varying float opacity;
void main(){
 vec3 p=position;
 p.x+=.56*sin(17.*time+p.z);
 p.y+=.46*cos(23.*time+p.x);
 vec4 eye=modelViewMatrix*vec4(p,1.);
 opacity=(.65+.35*sin(time*51.+p.x*24.))*smoothstep(2.,5.,-eye.z)*(1.-smoothstep(12.,32.,-eye.z));
 gl_Position=projectionMatrix*eye;
 gl_PointSize=clamp(size.y*.12/max(1.,-eye.z),2.,24.);
}`
export const sparksFragment = /* glsl */ `
varying float opacity;
void main(){
 float r=distance(gl_PointCoord,vec2(.5));
 gl_FragColor=vec4(1.,.75,.36,opacity*(1.-smoothstep(.02,.5,r)));
}`

export const screenVertex = `varying vec2 coord;
void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`

export const blur = /* glsl */ `
varying vec2 coord;
uniform vec2 delta;
uniform sampler2D image;
uniform bool extract;
void main(){
 vec3 c=vec3(0.);
 float total=0.;
 for(int i=-7;i<=7;i++){
  float x=float(i),w=exp(-x*x*.071);
  vec3 s=texture2D(image,coord+x*delta).rgb;
  if(extract)s*=smoothstep(.84,1.,max(s.r,max(s.g,s.b)));
  c+=s*w;
  total+=w;
 }
 gl_FragColor=vec4(c/total,1.);
}`
export const finish = /* glsl */ `
varying vec2 coord;
uniform sampler2D image,halo;
uniform int flags;
void main(){
 vec3 c=texture2D(image,coord).rgb;
 if((flags & 512)!=0)c+=texture2D(halo,coord).rgb*.72;
 if((flags & 1024)!=0){
  float l=dot(c,vec3(.21,.72,.07));
  c=mix(vec3(l),c,1.09);
  c=(c-.45)*1.12+.45;
  c+=mix(vec3(-.015,.028,.082),vec3(.065,.025,-.03),smoothstep(.16,.84,l));
 }
 if((flags & 2048)!=0)c*=1.-.52*smoothstep(.19,.74,length(coord-.5));
 gl_FragColor=vec4(c,1.);
}`
export const compare = `varying vec2 coord;
uniform sampler2D before,after;
uniform float divider;
// Filter inside the chosen buffer so no color can bleed across the comparison.
vec3 resolveFrame(sampler2D source){
 vec2 pixel=1./vec2(textureSize(source,0));
 vec3 c=texture2D(source,coord).rgb;
 vec3 n=texture2D(source,coord+vec2(0.,pixel.y)).rgb,s=texture2D(source,coord-vec2(0.,pixel.y)).rgb;
 vec3 e=texture2D(source,coord+vec2(pixel.x,0.)).rgb,w=texture2D(source,coord-vec2(pixel.x,0.)).rgb;
 vec3 weights=vec3(.2126,.7152,.0722);
 vec2 slope=vec2(dot(n-s,weights),dot(w-e,weights));
 float contrast=length(slope);
 if(contrast<.09)return c;
 vec2 dir=slope/contrast*pixel;
 vec3 along=(texture2D(source,coord-.72*dir).rgb+texture2D(source,coord+.72*dir).rgb)*.5;
 return mix(c,along,.64*smoothstep(.09,.31,contrast));
}
void main(){gl_FragColor=vec4(coord.x<divider?resolveFrame(before):resolveFrame(after),1.);}`
