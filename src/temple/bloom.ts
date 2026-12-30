// The first sweep reads scene values. The second reads the horizontal result, so the cutoff is applied once.
function sweep(horizontal: boolean) {
  const sample = horizontal ? 'max(texture2D(lit,uv).rgb-vec3(p.x),vec3(0.))' : 'texture2D(indirect,uv).rgb'
  const step = horizontal ? 'vec2(pixel.x,0.)' : 'vec2(0.,pixel.y)'
  return /* glsl */ `
    vec3 sum=vec3(0.);
    float weight=0.;
    int radius=int(p.y);
    for(int i=-radius;i<=radius;++i){
      float t=float(i)/p.y;
      float w=exp(-3.125*t*t);
      vec2 uv=v+float(i)*${step};
      sum+=w*${sample};
      weight+=w;
    }
  `
}

export const bloomRows = /* glsl */ `
varying vec2 v;
uniform sampler2D lit;
uniform vec2 pixel;
uniform vec3 p;
void main(){
  ${sweep(true)}
  gl_FragColor=vec4(sum/weight,1.);
}`

export const bloomResult = /* glsl */ `
  signal=displayRGB(max(color-vec3(p.x),vec3(0.)));
  if(p.z>0. && mode!=2){
    ${sweep(false)}
    color+=p.z*sum/weight;
  }
`
