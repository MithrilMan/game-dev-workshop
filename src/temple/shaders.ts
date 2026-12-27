import { comparisonShaders } from './comparisons'
import { surfaceShaders } from './surfaces'
import { opticsShaders } from './optics'
import { spatialShaders, spatialFunctions } from './spatial'
export const vertexShader = /* glsl */ `
varying vec2 v;
void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }
`
const shared = /* glsl */ `
varying vec2 v;
uniform sampler2D indirect,lit,reference,depthMap,maskMap;
uniform mat4 unproject,world;
uniform vec3 p;
uniform vec2 pixel;
uniform float divider,profile;
uniform int mode;
${spatialFunctions}
const float spiral=2.39996323;
vec2 disk(int i, float count) {
 float angle=float(i)*spiral;
 return vec2(cos(angle),sin(angle))*sqrt((float(i)+.5)/count);
}
vec3 locate(vec2 uv) {
 vec4 pos=unproject*vec4(uv*2.-1.,texture2D(depthMap,uv).r*2.-1.,1.);
 return pos.xyz/pos.w;
}
vec3 normalAt(vec2 uv,vec3 pos) {
 vec3 l=pos-locate(uv-vec2(pixel.x,0.)),r=locate(uv+vec2(pixel.x,0.))-pos;
 vec3 b=pos-locate(uv-vec2(0.,pixel.y)),t=locate(uv+vec2(0.,pixel.y))-pos;
 vec3 n=cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t);
 return length(n)>1.e-10?normalize(n):vec3(0.,0.,1.);
}
float brightness(vec3 c) { return dot(c,vec3(.2126,.7152,.0722)); }
vec3 displayRGB(vec3 c) {
 c=max(vec3(0.),c);
 return clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0.,1.);
}
`
export const occlusionShader =
  shared +
  /* glsl */ `
void main(){
 vec3 pos=locate(v), n=normalAt(v,pos);
 float sum=0.;
 vec2 radius=p.x/(-2.*pos.z*vec2(unproject[0][0],unproject[1][1]));
 float angle=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 mat2 rot=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
 for(int i=0;i<32;++i){
  if(i>=int(p.z))break;
  vec2 tap=v+radius*(rot*disk(i,p.z));
  if(any(lessThan(tap,vec2(0.)))||any(greaterThan(tap,vec2(1.))))continue;
  vec3 d=locate(tap)-pos;
  float dist=length(d);
  sum+=max(0.,dot(n,d)/max(dist,.0001)-.045)*(1.-smoothstep(.0,p.x,dist));
 }
 gl_FragColor=vec4(vec3(clamp(1.-5.*p.y*sum/p.z,0.,1.)),1.);
}
`
export const effects: Record<string, string> = {
  ...comparisonShaders,
  ...spatialShaders,
  ...surfaceShaders,
  ...opticsShaders,
  focus: /* glsl */ `
 float coc=(1./z-1./p.x)*p.y*.0036;
 float radius=min(.075,abs(coc));
 vec3 sum=color;
 float count=1.;
 for(int i=0;i<32;i++){
   vec2 tap=v+disk(i,32.)*radius*vec2(pixel.x/pixel.y,1.);
   float other=-locate(tap).z;
   float w=other<z-.06 && coc<0. ? .035 : 1.;
   sum+=texture2D(lit,tap).rgb*w;count+=w;
 }
 color=sum/count;
 signal=(coc>0.?vec3(.01,.86,.72):vec3(1.,.33,.06))*min(radius*63.,1.);
 `,
  occlusion: /* glsl */ `
 float sum=0.,weight=0.;
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
   vec2 tap=v+pixel*vec2(float(x),float(y));
   float w=1./(1.+abs(locate(tap).z+z)*65.);
   sum+=texture2D(maskMap,tap).r*w;weight+=w;
 }
 signal=vec3(sum/weight);
 color*=signal;
 `,
  shadow: /* glsl */ `
 before=texture2D(reference,v).rgb;
 float direct=brightness(before-texture2D(indirect,v).rgb);
 float blocked=clamp(brightness(before-color)/max(.001,direct),0.,1.);
 signal=vec3(direct>.001 ? blocked : 0.);
 `,
  mist: /* glsl */ `
 float dy=(mat3(world)*pos).y*p.z;
 float avg=abs(dy)<.001?1.:(1.-exp(min(60.,-dy)))/dy;
 float optical=p.x*exp((p.y-world[3].y)*p.z)*length(pos)*avg;
 signal=vec3(exp(-optical));
 color=mix(vec3(.4,.62,.75),color,signal);
 `,
  sparks: /* glsl */ `
 before=texture2D(reference,v).rgb;
 signal=displayRGB(color-before);
 `,
  depth: /* glsl */ `
 before=vec3(pow(min(1.,z/18.),p.y));
 signal=vec3(texture2D(depthMap,v).r);
 color=pow(signal,vec3(p.y));
 `,
}
export function composite(effect: string) {
  return (
    shared +
    (effect === 'shadow' ? lightDepth : '') +
    /* glsl */ `
 void main(){
  vec3 pos=locate(v);
  float z=max(.0001,-pos.z);
  vec3 color=texture2D(lit,v).rgb,before=color,signal=vec3(0.);
  if(mode==3) color=vec3(min(z/profile,1.));
  else if(mode==4) color=normalAt(v,pos)*.5+.5;
  ${effect === 'shadow' ? 'else if(mode==6) color=lightDepth();' : ''}
  else if(mode!=5){
   ${effects[effect]}
   if(mode==1 && v.x<divider) color=before;
   if(mode==2) color=signal;
   else { ${effect === 'depth' || effect === 'exposure' ? '' : 'color=displayRGB(color);'} }
  }
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
 }`
  )
}

// PCF textures expose comparison results. Bisect at each texel center so the
// teaching view reads the actual sun map without re-rendering a second scene.
const lightDepth = /* glsl */ `
uniform highp sampler2DShadow sunMap;
vec3 lightDepth(){
 vec2 uv=(v-.5)*vec2(max(1.,pixel.y/pixel.x),max(1.,pixel.x/pixel.y))+.5;
 if(any(lessThan(uv,vec2(0.)))||any(greaterThanEqual(uv,vec2(1.))))return vec3(.005,.01,.025);
 vec2 size=vec2(textureSize(sunMap,0));
 uv=(floor(uv*size)+.5)/size;
 float z=0.;
 float stepSize=.5;
 for(int i=0;i<12;i++){
   if(texture(sunMap,vec3(uv,z+stepSize))>.5)z+=stepSize;
   stepSize*=.5;
 }
 return vec3(1.-smoothstep(.2,.72,z));
}
`
