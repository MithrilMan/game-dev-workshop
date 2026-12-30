import type { Group } from 'three'
import { canvas, glsl, material, surface } from './kit'
import { order } from '../../illustrations/order'

const sunset = `
 const int rank[16]=int[16](${order.join(',')});
 vec3 sky(float t){return mix(vec3(.026,.017,.155),vec3(1.,.317,.117),t);}
 vec3 paint(vec2 uv) {
   vec2 p=floor(uv*96.);
   float x=p.x, y=p.y;
   vec3 ink=vec3(.008,.006,.034);
   vec3 gold=vec3(1.,.79,.31);
   // The mast reaches the midpoint of the sky on both panels.
   float dx=x-27.;
   if(dx==0. && y>=16. && y<=59.)return ink;
   if(y>=56. && y<=59. && dx<0. && dx> -10.+2.*abs(y-57.))return vec3(.99,.026,.067);
   if(y<=19. && y>=14. && abs(dx)<y+1.)return ink;
   if(y>=22. && y<=54.) {
     if(dx>=2. && dx<3.+.54*(54.-y)) {
       if(dx<4. || y==22. || dx>1.+.54*(54.-y))return ink;
       return mix(vec3(.89,.194,.082),vec3(1.,.75,.39),step(4.,mod(y,9.)));
     }
     if(dx<=-2. && -dx<2.+.471*(53.-y))return ink;
   }
   if(y<23.){
     float rip=mod(3.*y*y+7.*y,11.)-5.;
     if(abs(x-66.+rip)< 3.+mod(y*7.,13.) && mod(y,3.)<2.)return y>12.?gold:vec3(1.,.29,.081);
     if(abs(dx+rip)<10.+y*.2)return ink;
     if(mod(x+floor(13.*sin(y)),31.)< 5. && mod(y,4.)==2.)return vec3(.56,.137,.24);
     return mix(vec3(.025,.013,.087),vec3(.205,.083,.32),y/23.);
   }
   float cliffs=20.+max(18.-x*.92,23.-(95.-x)*.82)+sin(x*.48)*1.6;
   if(y<cliffs)return ink;
   if(y<26.+3.*sin(x*.17)+1.4*cos(x*.58))return vec3(.15,.037,.196);
   if(length(p-vec2(66.,32.))<13.){
     if(y==28.||y==32.)return vec3(1.,.46,.13);
     return gold;
   }
   float level=(95.-y)*(a-1.)/72.;
   ivec2 cell=ivec2(mod(p,4.));
   float cutoff=(float(rank[cell.x+4*cell.y])+.5)/16.;
   float threshold=mix(.5,cutoff,side*b*.01);
   return sky((floor(level)+step(threshold,fract(level)))/(a-1.));
 }`
const palette = `
 vec3 paint(vec2 uv) {
   float t=min(a-1.,floor(uv.x*a))/(a-1.);
   return mix(vec3(.026,.017,.155),vec3(1.,.317,.117),t);
 }`

export function sundown(root: Group) {
  const panels = [0, 1].map((side) => {
    const x = side ? 1.6 : -1.6
    const picture = glsl(sunset, 4, 0, side)
    const chips = glsl(palette, 4, 0)
    const title = canvas(
      (c) => {
        c.fillStyle = '#101829'
        c.fillRect(0, 0, 256, 64)
        c.font = 'bold 47px sans-serif'
        c.fillStyle = '#f0f3ff'
        c.textAlign = 'center'
        c.fillText(side ? 'Dither' : 'Round', 128, 50)
      },
      256,
      64,
    )
    surface(root, picture, x, -0.18, 0, 3.06, 2.88)
    surface(root, material(title), x - 0.83, 1.46, 0, 1.33, 0.32)
    surface(root, chips, x + 0.69, 1.46, 0, 1.68, 0.22)
    return { picture, chips }
  })
  return (a: number, b: number) => {
    for (const { picture, chips } of panels) {
      picture.uniforms.a.value = chips.uniforms.a.value = a
      picture.uniforms.b.value = b
    }
    return a + ' sky colors on both sides · ' + (b ? 'Right ' + b + '% dither' : 'Both rounded')
  }
}
