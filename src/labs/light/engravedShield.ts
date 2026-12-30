import type { Study } from '../../worlds/primitives'
import { panel } from './kit'

export function engravedShield(s: Study) {
  panel(
    s,
    `
    vec2 q=vec2(p.x-sign(p.x)*1.6,p.y);
    float r=length(q);
    float turn=2.*pi/5.;
    float t=mod(atan(q.x,q.y+.00001)+turn*.5,turn)-turn*.5;
    vec2 leaf=r*vec2(sin(t),cos(t));
    float channel=abs(length(vec2(abs(leaf.x)+.315,leaf.y-.72))-.493);
    channel=min(channel,abs(r-1.23));
    channel=min(channel,length(leaf-vec2(0.,.77))*.75);
    float halfWidth=.0025*a;
    float aa=max(.002,.52*fwidth(channel));
    float mask=1.-smoothstep(halfWidth-aa,halfWidth+aa,channel);
    float slope=1.-smoothstep(0.,halfWidth+.025,channel);
    float edge=(dFdx(slope)-dFdy(slope))/max(.001,fwidth(q.x)+fwidth(q.y));
    float shine=.25+.9*pow(.5+.5*cos(q.x*4.+q.y*2.7),6.);
    float grain=cloud(q*52.);
    float bevel=ridge(r-1.39,.062);
    vec3 plate=vec3(.69,.31,.069)*(.76+.41*grain)*shine;
    plate+=vec3(.55,.44,.28)*(pow(shine,4.)*.39+bevel*.57);
    plate*=.56+.44*smoothstep(-.012,.03,abs(r-1.315));
    plate*=1.-.84*mask;
    plate+=gold*clamp(edge*.05,-.13,.46);
    vec3 chalk=vec3(.83,.88,.84)*(.45+.85*grain);
    plate=mix(plate,chalk,mask*b*.01);
    float gem=sat(1.-sq(r/.226));
    vec3 jewel=vec3(.012,.39,.45)*(.23+.9*gem+.5*cos(8.*t));
    jewel+=foam*.93*exp(-800.*sq(length(q-vec2(-.07,.08))));
    plate=mix(plate,jewel,smoothstep(.0,.08,gem)) + gold*ridge(r-.23,.021);
    rgb=mix(ink,p.x<0.?vec3(mask):plate,1.-smoothstep(1.46,1.48,r));
  `,
  )
  return 'Left · Cavity mask   ·   Right · Chalk at ' + s.b + '%'
}
