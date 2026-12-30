import * as T from 'three'

// Orthographic millimeters. The camera sees the top of a 1.8 mm coin.
// Only the depth pass and the short ray need to agree on its thickness.
const thickness = 1.8
const steps = 25
const rise = 0.2
const span = 48
const vertexShader = `
varying vec2 st;
void main(){
  st=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`

// A relief pattern changes the brass highlights without changing the silhouette.
const brass = `
varying vec2 st;
uniform vec2 light;
float band(float x, float r, float width){
  return 1.-smoothstep(0.,width,abs(x-r));
}
float die(vec2 p){
  float r=length(p);
  float a=atan(p.y,p.x+.00001);
  float petal=cos(a*5.+1.57);
  float leaves=length(vec2((r-.4)*1.5,(1.-petal)*.48));
  return .048*band(r,.925,.055)+.022*band(r,.701,.023)
    +.034*band(r,.81,.065)*smoothstep(-.4,.75,cos(40.*a))
    +.039*band(leaves,.31,.095)+.045*band(r,.118,.053)
    +.035*(1.-smoothstep(.0,.085,r));
}
void main(){
  vec2 p=2.*st-1.;
  float e=.009;
  float x=die(p-vec2(e,0.))-die(p+vec2(e,0.));
  float y=die(p-vec2(0.,e))-die(p+vec2(0.,e));
  vec3 n=normalize(vec3(x,y,2.*e));
  vec3 l=normalize(vec3(3.*light,1.));
  float glint=pow(max(0.,dot(n,normalize(vec3(0.,0.,1.)+l))),18.);
  float grain=fract(sin(dot(floor(p*162.),vec2(18.34,54.45)))*1734.71);
  vec3 gold=vec3(.99,.48,.121);
  vec3 color=gold*(.18+.65*max(dot(l,n),0.)+.058*grain+.125*dot(p,light)) + glint*vec3(1.,.79,.44);
  gl_FragColor=vec4(color,1.);
}`

const comparison = `
varying vec2 st;
uniform vec2 light;
uniform sampler2D face, depths;
uniform float span,thickness,rise;
float surface(vec2 p){return 20.-texture2D(depths,p).r*40.;}
bool blocked(vec2 p){
  for(int i=1;i<=${steps};i++){
    float z=rise*float(i);
    vec2 sampleAt=p+light*(3.*z/span);
    if(any(lessThan(sampleAt,vec2(0.)))||any(greaterThan(sampleAt,vec2(1.))))return false;
    float dz=surface(sampleAt)-z;
    if(dz>=-.0001&&dz<=thickness+.0001)return true;
  }
  return false;
}
vec3 wood(vec2 p){
  float seam=smoothstep(.474,.497,abs(fract(p.y*3.)-.5));
  float grain=sin(720.*p.y+4.*sin(12.*p.x+50.*p.y)+2.*cos(29.*p.y+5.*p.x));
  float bands=cos(110.*p.y+sin(11.*p.x+4.*p.y));
  float stain=sin(17.*p.x+5.*p.y)*cos(8.*p.y);
  return vec3(.51,.255,.112)*(.81+.04*grain+.07*bands+.06*stain-.53*seam);
}
void main(){
  // Match texel centers in both panels, including the wood grain.
  vec2 size=vec2(textureSize(depths,0));
  vec2 p=(floor(vec2(fract(2.*st.x),st.y)*size)+.5)/size;
  vec3 rgb=wood(p);
  if(surface(p)>0.)rgb=texture2D(face,p).rgb;
  else if(st.x>.5&&blocked(p))rgb*=vec3(.14,.155,.245);
  if(abs(p.x-.5)>.49)rgb=vec3(.007,.012,.024);
  gl_FragColor=vec4(rgb,1.);
  #include <colorspace_fragment>
}`

export function coinShadow(renderer: T.WebGLRenderer) {
  const light = { value: new T.Vector2() }
  const source = new T.Scene()
  const camera = new T.OrthographicCamera(-span / 2, span / 2, span / 2, -span / 2, 0, 40)
  camera.position.z = 20
  const coin = new T.Mesh(
    new T.CircleGeometry(7, 128),
    new T.ShaderMaterial({ vertexShader, fragmentShader: brass, uniforms: { light } }),
  )
  source.add(coin)
  const target = new T.WebGLRenderTarget(600, 600, {
    depthTexture: new T.DepthTexture(600, 600, T.UnsignedIntType),
    minFilter: T.NearestFilter,
    magFilter: T.NearestFilter,
  })
  const output = new T.Scene()
  const display = new T.OrthographicCamera(-1, 1, 1, -1, 0, 2)
  display.position.z = 1
  const card = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      vertexShader,
      fragmentShader: comparison,
      uniforms: {
        light,
        face: { value: target.texture },
        depths: { value: target.depthTexture },
        span: { value: span },
        thickness: { value: thickness },
        rise: { value: rise },
      },
    }),
  )
  output.add(card)
  return {
    draw(a: number, b: number) {
      const angle = (b * Math.PI) / 180
      light.value.set(Math.sin(angle), Math.cos(angle))
      const lift = a * 0.07
      coin.position.z = lift + thickness
      renderer.setRenderTarget(target)
      renderer.render(source, camera)
      renderer.setRenderTarget(null)
      renderer.render(output, display)
      return (
        'Lift ' +
        Number(lift.toFixed(2)) +
        ' mm · ' +
        (lift > steps * rise ? 'Beyond search range' : 'Within search range')
      )
    },
    dispose() {
      target.dispose()
      coin.geometry.dispose()
      coin.material.dispose()
      card.geometry.dispose()
      card.material.dispose()
      renderer.dispose()
    },
  }
}
