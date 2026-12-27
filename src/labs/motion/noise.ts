export const noise = /* glsl */ `
 float hash(vec2 p){
   vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
   q+=dot(q,q.yzx+33.33);
   return fract((q.x+q.y)*q.z);
 }
 float valueNoise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.)),f.x),f.y);
 }
 float fbm(vec2 p){
  return .55*valueNoise(p)+.26*valueNoise(2.07*p)+.13*valueNoise(3.97*p)+.06*valueNoise(8.15*p);
 }
`
