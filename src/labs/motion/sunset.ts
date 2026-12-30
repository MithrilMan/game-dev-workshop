import { directRGB, molecular, haze } from './beam'
import { gpu } from './kit'
import type { Study } from '../../worlds/primitives'

const seascape = /* glsl */ `
uniform float distanceToSun, aerosol;
uniform vec3 air, directLight;
const float height=5.0;
float wave(vec2 p) {
  float chop=sin(77.*p.x+sin(41.*p.x+238.*p.y))+sin(p.y*397.+p.x*17.);
  return .41*sin(54.*p.x+316.*p.y+chop)+.59*sin(609.*p.y+chop);
}
void main(){
  float elevation=asin(height/distanceToSun);
  float pitch=(st.y-.224)*2.16;
  float yaw=1.46*tanh((st.x-.43)*2.96);
  float water=max(0.,-pitch);
  float ripple=wave(st);
  if(water>0.){
    pitch=abs(water+(.025+.55*water)*ripple);
    yaw+=(.018+.25*water)*ripple;
  }
  float mu=clamp(cos(pitch-elevation)*cos(yaw),-1.,1.);
  float viewLength=height/max(.0001,sin(pitch)*cos(yaw));
  // Integrate light redirected once along the view. At the ground it has
  // travelled the sun path, at the top the view path, with linear variation.
  vec3 extinction=air+aerosol;
  vec3 span=extinction*abs(viewLength-distanceToSun);
  vec3 mean=exp(-extinction*min(viewLength,distanceToSun))
          *mix(vec3(1.),(1.-exp(-span))/max(span,vec3(.0001)),step(vec3(.0001),span));
  float rayleigh=3.*(1.+mu*mu)/50.26548;
  float forward=.4375/(12.56637*pow(1.5625-1.5*mu,1.5));
  vec3 scattered=(air*rayleigh+aerosol*forward)*viewLength*mean;
  // Light from the disk adds to the sky even at high optical depth.
  // Exposure and saturation stay fixed across the experiment.
  float solar=1.-smoothstep(.070,.081,acos(mu));
  vec3 color=1.-exp(-16.*scattered-6.5*directLight*solar);
  color=max(vec3(0.),mix(vec3(dot(color,vec3(.2126,.7152,.0722))),color,1.52));
  if(water>0.) color*=.62+.23*ripple;
  float coast=.012+.158*smoothstep(.57,1.05,st.x)+.05*(1.-smoothstep(-.1,.33,st.x));
  coast+=.015*sin(23.*st.x)+.008*sin(41.*st.x)+.003*cos(174.*st.x);
  float bay=smoothstep(.09,.3,abs(st.x-.43));
  if(abs(st.y-.224)<coast*bay*(water>0.?.48:1.))
    color=vec3(.004,.008,.017)*(water>0.?.62+.34*ripple:1.);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}`
export function sunset({ root, a, b }: Study) {
  const direct = directRGB(a, b)
  gpu(
    root,
    seascape,
    {
      distanceToSun: { value: a },
      aerosol: { value: haze(b) },
      air: { value: molecular },
      directLight: { value: direct },
    },
    6.6,
    3.3,
  )
  return (
    'Direct light · ' +
    direct.map((v, i) => 'RGB'[i] + ' ' + (v < 0.0005 ? '<0.05' : (v * 100).toFixed(1)) + '%').join(' · ')
  )
}
