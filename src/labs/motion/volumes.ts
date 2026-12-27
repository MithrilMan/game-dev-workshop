import type { Study } from '../../worlds/primitives'
import { gpu, deg } from './kit'
import { noise } from './noise'

const common = /* glsl */ `
 uniform float a,b;
 const vec3 lamp=vec3(1.,.74,.35);
 vec3 masonry(vec2 p){
   float row=floor(p.y*4.);
   vec2 local=fract(p*vec2(1.8,4.)+vec2(.5*mod(row,2.),0.));
   float g=smoothstep(.0,.04,min(local.x,local.y));
   return mix(vec3(.13,.21,.32),vec3(.11,.15,.23),p.y*.5+.5)*(.68+.32*g);
 }
 vec3 floorTiles(vec2 p,float h){
  float t=1./max(.1,h);
  vec2 tile=fract(vec2(p.x*3.,t*.74));
  return vec3(.12,.17,.22)*(.75+.25*smoothstep(.0,.043,min(tile.x,tile.y)));
 }`
const fog = /* glsl */ `
 void main(){
  vec2 p=(st-.5)*vec2(6.6,3.3);
  float z=2.;
  vec3 wall=masonry(p);
  float x=abs(fract(p.x*.62+.5)-.5);
  float arch=length(vec2(x,p.y*.61-.28));
  if(x<.32 && (p.y<.46||arch<.32)){
    wall=mix(vec3(.84,.59,.56),vec3(.08,.26,.56),smoothstep(-.4,1.3,p.y));
    if(p.y<-.54+.35*fbm(3.*p))wall=vec3(.064,.094,.21);
  }
  if(p.y<-.78){
   z=2.-(-.78-p.y)*5.;
   wall=floorTiles(p,-p.y-.45);
  }
  for(int j=-2;j<=2;j++){
    float col=abs(p.x-float(j)*1.51-.22);
    float h=-1.24+.13*float(j);
    if(p.y>h&&col<(.19+.086*step(.0,.12-(p.y-h))+.07*step(1.16,p.y))){
     z=-.33*float(-j)-.22;
     wall=.39*masonry(p)+.1*(1.-smoothstep(.0,.16,col));
     if(abs(p.y-1.08)<.035)wall=vec3(.9,.63,.24);
    }
  }
  float dist=length(p-vec2(a,-.52));
  float dz=sqrt(max(0.,b*b-dist*dist));
  float path=max(0.,min(z,dz)+dz);
  float fog=1.-exp(-.63*path);
  gl_FragColor=vec4(mix(wall,vec3(.39,.73,.85),fog),1.);
 }`
const cone = /* glsl */ `
 float illuminate(vec3 p){
  vec3 ray=p-vec3(0.,1.66,0.);
  float cosine=dot(normalize(ray),vec3(sin(b),-cos(b),0.));
  return smoothstep(.912,.944,cosine)*exp(-a*length(ray)*.61);
 }
 void main(){
  vec2 p=(st-.5)*vec2(6.6,3.3);
  // Oblique projection. The back edge of the floor lies at the rear wall.
  const float floorH=-1.28;
  const float slope=.37/1.55;
  float end=min(1.55,(p.y-floorH)/slope);
  vec3 wall=end>=1.55?masonry(p)*.45:floorTiles(p,-p.y-.34);
  if(end<1.55)wall+=lamp*illuminate(vec3(p.x,floorH,end));
  float ds=(1.55+end)/28.;
  float trans=1.,light=0.;
  for(int i=0;i<28;i++){
   vec3 q=vec3(p,-1.55+(float(i)+.5)*ds);
   q.y-=q.z*slope;
   float e=exp(-a*ds*sqrt(1.+slope*slope));
   light+=trans*illuminate(q)*(1.-e);
   trans*=e;
  }
  vec3 c=wall*trans+lamp*light*1.35+vec3(.067,.10,.146)*(1.-trans);
  if(p.y>1.41&&abs(p.x)<.38)c=vec3(.21,.26,.32);
  if(abs(p.y-1.39)<.044&&abs(p.x)<.26)c=lamp;
  gl_FragColor=vec4(c,1.);
 }`
const grid = /* glsl */ `
 void main(){
  vec2 p=(st-.5)*vec2(6.6,3.3);
  vec3 c=masonry(p)*.48;
  if(p.y<-.91)c=floorTiles(p,-p.y-.34)*.53;
  vec2 xy=(floor(st*vec2(2.,1.)*a)+.5)*3.3/a-vec2(3.3,1.65);
  float trans=1.;
  vec3 sum=vec3(0.);
  for(int i=0;i<24;i++){
   float z=3.*(float(i)+.5)/24.-1.5;
   vec3 at=vec3(xy,z);
   float density=.68*(.42+.48*valueNoise(xy*2.+z));
   vec3 dir=vec3(-1.6,1.6,0.)-at;
   float t=(.53-xy.y)/max(.001,dir.y);
   vec2 hit=at.xz+dir.xz*t;
   float shadow=step(.0,t)*step(t,1.)*step(abs(hit.x+.86),.24)*step(abs(hit.y),.64);
   float lit=1.-b*shadow;
   float e=exp(-density*.125);
   vec3 fog=vec3(.063,.19,.28)+lamp*lit*1.4*exp(-.3*length(dir));
   sum+=fog*trans*(1.-e);
   trans*=e;
  }
  if(abs(p.x+.86)<.24&&abs(p.y-.53)<.084)c=vec3(.08,.12,.17);
  else c=c*trans+sum;
  c+=lamp*.32*exp(-3.*length(p-vec2(-1.6,1.6)));
  gl_FragColor=vec4(c,1.);
 }`
const canopy = /* glsl */ `
 float opening(vec2 uv){
  vec2 slat=abs(fract(uv*vec2(1.78,.7)+.5)-.5);
  return 1.-smoothstep(.5*a,.5*a+.018,slat.x+.04*valueNoise(uv*7.)+.08*slat.y);
 }
 float testRay(vec3 p){
  vec3 source=vec3(b,2.38,.03);
  float t=(.93-p.y)/(source.y-p.y);
  vec2 uv=mix(p.xz,source.xz,t);
  return opening(uv)*exp(-.25*length(p-source));
 }
 void main(){
  vec2 p=(st-.5)*vec2(6.6,3.3);
  float lower=-1.05;
  float z=min(1.4,1.4-(lower-p.y)*(2.8/.6));
  vec3 c=vec3(.027,.109,.13)+.03*valueNoise(p*6.);
  if(p.y<lower)c=floorTiles(p,-p.y-.4)+.76*lamp*testRay(vec3(p.x,lower,z));
  float ds=(z+1.4)/24.;
  float light=0.;
  for(int i=0;i<24;i++){
   vec3 q=vec3(p,-1.4+(float(i)+.5)*ds);
   light+=.38*ds*testRay(q)*exp(-.28*(q.z+1.4));
  }
  c+=lamp*light*1.8;
  if(p.y>.93){
   float mass=.31*fbm(p*5.)+.72*p.y;
   c=mix(vec3(.055,.105,.12),vec3(.145,.26,.19),smoothstep(.9,1.21,mass));
   c+=opening(vec2(p.x,0.))*lamp*exp(-6.*(p.y-.93));
  }
  c+=.25*lamp*exp(-1.2*distance(p,vec2(b,1.46)));
  gl_FragColor=vec4(c,1.);
 }`

export function volumeLight({ root, id, a, b }: Study) {
  const shader = id === 207 ? fog : id === 208 ? cone : id === 213 ? grid : canopy
  const first = id === 213 ? a : a * 0.01
  const second = id === 208 ? b * deg : id === 218 ? b * 0.027 : b * 0.01
  gpu(root, noise + common + shader, { a: { value: first }, b: { value: second } })
  if (id === 207) return 'Sphere diameter · ' + (b * 0.02).toFixed(2) + ' m'
  if (id === 208)
    return (
      '28 samples · ' +
      Math.round(100 * Math.exp(-a * 0.01 * Math.hypot(3.1, 0.74))) +
      '% of back wall light transmitted'
    )
  if (id === 213) return 2 * a + ' × ' + a + ' × 24 fog cells'
  return '24 visibility tests per ray · gap setting ' + a + '%'
}
