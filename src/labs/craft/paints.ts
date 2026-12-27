// Coordinates are in the [0,1] UV square unless the experiment explicitly compares spaces.
const noise = `
 float hash(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
 }
 float field(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
 }`

const brick =
  noise +
  `
 vec2 brick(vec2 uv){
  vec2 q=uv*vec2(3.,6.);
  q.x+=.5*mod(floor(q.y),2.);
  return q;
 }
 float relief(vec2 uv){
  vec2 q=brick(uv);
  vec2 d=(.5-abs(fract(q)-.5))*vec2(2.,1.);
  return smoothstep(.056,.16,min(d.x,d.y))*(.97+.03*field(uv*23.));
 }
 float intersectRelief(vec2 uv, float ray){
  float travel=1.-relief(uv);
  if(side>.5) {
   float previousGap=travel;
   for(int i=1;i<=48;i++){
    if(float(i)>b)break;
    float depth=float(i)/b;
    float gap=1.-relief(uv-vec2(ray*depth,0.))-depth;
    if(gap<=0.) {
     // Interpolate the first crossing between the two adjacent depth samples.
     travel=depth+gap/(b*max(previousGap-gap,.000001));
     break;
    }
    previousGap=gap;
   }
  }
  return travel;
 }
 vec3 paint(vec2 uv){
  float ray=tan(radians(a))*.038*side;
  const vec2 probe=vec2(.5,.25);
  const vec3 gold=vec3(1.,.71,.122);
  if(uv.y<.23){
   // Magnify the middle third of a row and mark the first visible surface.
   float profile=relief(probe+vec2((uv.x-.5)/3.,0.));
   vec3 color=uv.y<.04+.14*profile ? vec3(.34,.094,.035):vec3(.011,.026,.057);
   if(abs(uv.y-.04-.14*profile)<.007)color=vec3(.99,.52,.245);
   float depth=intersectRelief(probe, ray);
   vec2 start=vec2(.5,.18);
   vec2 path=vec2(-3.*ray*depth,-.14*depth);
   vec2 p=uv-start;
   if(length(p-path)<.021)return gold;
   if(length(p-path*clamp(dot(p,path)/dot(path,path),0.,1.))<.007)return vec3(1.);
   return color;
  }
  uv.y-=.23;
  vec2 marker=abs(uv-probe);
  if(abs(length(marker)-.034)<.007 || (marker.y<.006 && marker.x>.052 && marker.x<.167))return gold;
  float travel=intersectRelief(uv, ray);
  uv.x-=ray*travel;
  float h=relief(uv);
  vec2 n=vec2(h-relief(uv+vec2(.002,0)),h-relief(uv+vec2(0,.002)));
  vec3 clay=mix(vec3(.39,.092,.03),vec3(.86,.43,.128),hash(floor(brick(uv))));
  return mix(vec3(.018,.021,.049),clay,h)*clamp(.85+dot(n,vec2(-2.,-3.)),.41,1.4)*(.95-.71*travel);
 }`

const weave = `
 vec3 paint(vec2 uv){
  vec2 q=(uv-.5)*vec2(1.95,1.);
  float shape=dot(abs(q),vec2(1.));
  float diamond=smoothstep(.011,.026,abs(fract(shape*3.)-.5));
  vec3 base=mix(vec3(.89,.37,.075),mix(vec3(.26,.021,.111),vec3(.038,.062,.28),step(.5,shape)),diamond);
  vec2 p=q*b;
  vec2 thread=cos(p*6.28318);
  float over=mod(floor(p.x)+floor(p.y),2.);
  float fibers=mix(thread.x,thread.y,over);
  float broad=cos(q.x*13.+q.y*.5);
  return base*(.73+.22*broad)*(1.+a*.008*fibers);
 }`

const triplanar = `
 vec3 paint(vec2 uv){
  vec3 w=pow(abs(normalize(n)),vec3(a));
  w/=dot(w,vec3(1.));
  vec3 q=localPos*b;
  vec3 line=smoothstep(vec3(.31),vec3(.37),abs(fract(q)-.5));
  vec3 x=vec3(.08,.76,.64)*(.31+.69*line.z)*(.64+.36*line.y);
  vec3 y=vec3(.99,.48,.082)*(.31+.69*line.x)*(.64+.36*line.z);
  vec3 z=vec3(.50,.14,.83)*(.31+.69*line.y)*(.64+.36*line.x);
  return (x*w.x+y*w.y+z*w.z)*(.63+.37*dot(normalize(n),normalize(vec3(-.25,.84,.72))));
 }`

const masks = `
 vec3 paint(vec2 uv){
  vec2 p=uv-.5;
  float r=length(p);
  float size=b*.01;
  vec3 packedMasks=vec3(
   smoothstep(.001,.08,abs(r-.31)-size*.132),
   step(abs(p.x+p.y+.07),.01+.39*size),
   1.-step(.27*size+.032,length(fract(uv*3.)-.5))
  );
  float mask=a==1.?packedMasks.x:(a==2.?packedMasks.y:packedMasks.z);
  return side==0.?packedMasks:vec3(mask);
 }`

const layers =
  noise +
  `
 vec3 paint(vec2 uv){
  vec2 q=uv*vec2(2.,1.);
  float grain=field(q*109.);
  float top=field(q*4.)*.52+field(q*10.)*.24+field(q*43.)*.18+grain*.06;
  float line=smoothstep(.38,.51,abs(fract(q.x*2.)-.5));
  vec3 steel=mix(vec3(.041,.08,.105),vec3(.56,.59,.63),abs(cos(uv.y*5.7)))*(.69+.31*grain);
  vec3 enamel=vec3(.026,.44,.43)*(.7+.3*cos(q.x*6.));
  if(abs(uv.y-.57)<.054)enamel=vec3(.88,.52,.10);
  vec3 outColor=mix(steel,enamel,smoothstep(.01,.044,top-a*.01))*(1.-line*.63);
  float dirt=.35*field(q*8.+54.)+.26*grain+.39*uv.y;
  return mix(outColor,vec3(.64,.37,.14)*(.53+.46*grain),smoothstep(.0,.08,b*.01-dirt));
 }`

const grain =
  noise +
  `
 vec3 paint(vec2 uv){
  vec2 p=(uv-.5)*vec2(2.,1.);
  vec2 knot=(p-vec2(.16,.02))*vec2(1.,1.6);
  float t=a*.01;
  float warped=p.y*(1.+t*1.95*exp(-dot(knot,knot)*6.))+t*.087*field(vec2(p.x*3.,p.y*5.));
  float band=fract(warped*b+.021*field(p*48.));
  float blend=smoothstep(0.,.26,band)*(1.-smoothstep(.67,1.,band));
  vec3 wood=mix(vec3(.225,.053,.021),vec3(.91,.42,.11),blend);
  wood*=.63+.32*field(p*vec2(18.,162.));
  float core=(1.-smoothstep(.082,.20,length(knot)))*t;
  return mix(wood,vec3(.101,.021,.012)*(.8+.41*sin(144.*length(knot))),core);
 }`

const wax = `
 vec3 paint(vec2 uv){
  vec2 p=uv*2.-1.;
  float r=length(p);
  if(r>.945)discard;
  float x=p.x-b*.0069;
  float height=sqrt(1.-r*r);
  float scatter=a*.01*side;
  vec3 sigma=vec3(.08)+scatter*vec3(.53,.19,.075);
  vec3 light=vec3(.079)+vec3(1.,.32,.19)*exp(-x*x/(2.*sigma*sigma))*.082/sigma;
  float ring=1.-smoothstep(.02,.04,abs(r-.76));
  float crest=abs(cos(5.*atan(p.y,p.x))*.17+.31-r);
  float relief=1.-smoothstep(.023,.042,crest);
  light+=vec3(.21,.025,.008)*(ring+relief);
  float hot=exp(-dot(vec2(x,p.y-.23),vec2(x,p.y-.23))*94.);
  return light*(.33+.67*height)*vec3(1.,.41,.2)+hot*.68;
 }`

const glass = `
 vec3 paint(vec2 uv){
  vec2 p=uv-.5;
  float r=length(p);
  float angle=atan(p.y,p.x);
  float radial=step(.49,fract(angle*1.91+r*1.7));
  vec3 col=mix(vec3(.02,.21,.53),vec3(1.,.73,.18),radial);
  if(r<.25)col=vec3(1.,.093,.055);
  if(abs(r-.29)<.036||r<.112)col=vec3(1.);
  vec3 filterColor=exp(-vec3(.12,.008,.047)*b);
  return mix(col,col*a*.01*filterColor,side);
 }`

const curtain = `
 vec3 room(vec2 uv){
  vec2 p=uv-.5;
  vec2 d=p-vec2(b*.0033,.125);
  vec3 col=mix(vec3(.052,.15,.29),vec3(.14,.55,.548),uv.y);
  col+=vec3(1.,.61,.14)*exp(-dot(d,d)*20.);
  if(length(d)<.15)col=vec3(1.,.89,.38);
  if(abs(p.x)<.024||abs(p.y+.1)<.021||abs(p.x-.28)<.015||abs(p.x+.28)<.015)col=vec3(.014,.028,.052);
  return col;
 }
 vec3 paint(vec2 uv){
  if(side==0.)return room(uv);
  vec3 sum=vec3(0.);
  for(int i=0;i<48;i++){
   float t=float(i)+.5;
   vec2 offset=vec2(cos(t*2.39996),sin(t*2.39996))*sqrt(t/48.);
   sum+=room(uv+offset*.002*a);
  }
  return sum/48.;
 }`
const mask = `
 vec3 paint(vec2 uv){
  vec2 p=(uv-.5)*2.;
  float x=p.x*.91+p.y*.41;
  float y=p.y*.91-p.x*.41;
  float d=.45*(1.-pow(abs(y)*1.12,2.2))-abs(x)+.04*sin(42.*y);
  d=max(d,.023-abs(x)-max(0.,abs(y+.43)-.46));
  float alpha=smoothstep(-.02-b*.002,.02+b*.003,d);
  if(side==0.)return vec3(alpha);
  if(alpha<a*.01)discard;
  float vein=1.-smoothstep(.007,.028,min(abs(x),abs(fract(y*4.-abs(x)*3.)-.5)*.136));
  return mix(vec3(.035,.181,.045),vec3(.29,.83,.11),clamp(y*.46+.33+vein*.38,0.,1.));
 }`
const dither = `
 float bayer(vec2 p){
  vec2 q=mod(floor(p),2.);
  return 2.*abs(q.x-q.y)+q.y;
 }
 vec3 paint(vec2 uv){
  vec2 pixel=floor(uv*95.);
  float offset=(4.*bayer(pixel)+bayer(pixel*.5)+.5)/16.-.5;
  float shade=clamp(.85*uv.y+.15*uv.x,0.,1.);
  float level=floor(shade*(a-1.)+.5+side*offset*b*.01)/(a-1.);
  return mix(vec3(1.,.32,.14),vec3(.023,.029,.251),level);
 }`

const aligned = `
 vec3 paint(vec2 uv){
  vec2 pt=mix(localPos.xy,worldPos.xy,side);
  float h=abs(fract((pt.x+pt.y*.48)*b/2.89)-.5);
  float band=smoothstep(.17,.18,h);
  return mix(vec3(.026,.121,.211),vec3(.92,.56,.11),band)*(.47+.53*max(0.,n.z));
 }`

const terrain =
  noise +
  `
 vec3 paint(vec2 uv){
  vec2 xy=mix(localPos.xy,worldPos.xy,side);
  xy.x+=b*.01;
  float h=field(xy*a+34.)*.74+field(xy*a*2.7+12.)*.26;
  vec3 col=mix(vec3(.012,.124,.223),vec3(.089,.72,.69),smoothstep(.2,.52,h));
  return mix(col,vec3(.96,.75,.22),smoothstep(.55,.74,h));
 }`

const shuffle =
  noise +
  `
 vec3 tiles(vec2 p){
  vec2 q=fract(p)-.5;
  float value=1.-smoothstep(.145,.168,length(q-vec2(.14)));
  value+=.64*(1.-smoothstep(.083,.11,length(q-vec2(-.18,-.16))));
  value+=.44*(1.-smoothstep(.042,.073,length(q-vec2(-.16,.22))));
  return mix(vec3(.044,.12,.19),vec3(.94,.58,.21),value);
 }
 vec3 paint(vec2 uv){
  vec2 q=uv*b,i=floor(q),p=fract(q);
  vec3 c=vec3(0.);
  vec2 f=smoothstep(.07,.93,p);
  for(int x=0;x<2;x++)for(int y=0;y<2;y++){
   vec2 v=vec2(float(x),float(y)),seed=i+v;
   vec2 w=mix(1.-f,f,v);
   vec2 shift=vec2(hash(seed+2.),hash(seed+94.))-.5;
   c+=w.x*w.y*tiles(q+shift*side*a*.01);
  }
  return c;
 }`

export const paints: Record<number, string> = {
  42: brick,
  44: weave,
  45: triplanar,
  46: masks,
  48: layers,
  49: grain,
  50: wax,
  51: glass,
  52: curtain,
  59: mask,
  60: dither,
  63: aligned,
  71: terrain,
  72: shuffle,
}
