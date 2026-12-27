import type { Experiment } from './experiments'
export const spatial = {
  distance: {
    title: 'Signed distance fields',
    group: 'Geometry',
    terms: [83],
    signal: 'Trace cost',
    question: 'Can a number carve a hole in a sphere?',
    tryIt:
      'Start with zero radius. Increase it to expose the gold inner wall, then slide the cut sideways. Drop the step budget to four. In Isolate, bright teal means more steps to hit. Orange marks unfinished rays that can leave gaps.',
    method:
      'The sphere gives a negative distance inside. Flipping the cylinder’s sign makes its interior positive, so taking the larger value cuts it away. The GPU advances each ray by this conservative distance bound until it reaches the surface, exhausts its steps or passes the search region. The temple depth stops the ray, but the new shape casts no mesh shadow. A grazing ray can run out of steps even if it would ultimately miss.',
    axes: [
      ['Cutter radius', 0, 1.1, 0.01, 0.46, ' m'],
      ['Cutter offset', -0.9, 0.9, 0.01, 0.08, ' m'],
      ['Step budget', 4, 80, 1, 44, ''],
    ],
    camera: [14, 6, 4.2, 2.09],
  },
  sight: {
    title: 'Fog of war',
    group: 'Visibility',
    terms: [197],
    signal: 'Visibility and memory',
    question: 'What stays on the map when the scout leaves?',
    tryIt:
      'Move the gold disk past a pillar. In Isolate the circle shows range and stripes mark blockers. Raise the eye to see over them. White means visible now, gray means seen earlier and black means unknown. Shrink the radius to uncover the earlier footprint.',
    method:
      'Isolate projects the map onto the floor. Scene applies each cell’s visibility to everything above it, including foliage. The shader checks up to 48 heights along a horizontal line from the scout, using a top-down depth map of the masonry. Thin obstacles can slip between samples and arches count as solid walls. Blue terrain comes from one fixed earlier survey at the entrance. The scene is static, so it can reuse the same shading. The slider does not record your route.',
    axes: [
      ['Scout position', -5, 5, 0.05, 1.8, ' m'],
      ['Sight radius', 1, 14, 0.1, 4.3, ' m'],
      ['Eye height', 0.35, 7, 0.05, 1.7, ' m'],
    ],
    camera: [0, 52, 12, 0.45],
  },
  lineOfSight: {
    title: 'Line of sight',
    group: 'Visibility',
    terms: [198],
    signal: 'Blockers at eye level',
    question: 'Can the scout see the diamond past the pedestal?',
    tryIt:
      'Follow the line from the gold disk. The red cross marks the first obstacle and the dashes show the blocked part. Raise the eye or move the scout sideways to make the line continuous. In Isolate, stripes mark masonry too high to see over.',
    method:
      'The two markers represent positions on the ground. Both eyes are at the same height. A horizontal segment between them tests 96 points against a top-down height map of the masonry. The line is projected onto the floor as a guide, even through the scenery. A gap under a bridge would count as solid, while a very thin wall could fall between samples.',
    axes: [
      ['Scout position', -2.4, 3.2, 0.05, 0.45, ' m'],
      ['Target position', -2.4, 3.2, 0.05, 0.45, ' m'],
      ['Eye height', 0.35, 3.2, 0.05, 0.6, ' m'],
    ],
    camera: [0, 53, 11.4, 0.45],
  },
  customDepth: {
    title: 'Custom depth',
    group: 'Visibility',
    terms: [202],
    signal: 'Depth gap',
    question: 'Can one pixel store both the planter and the sword?',
    tryIt:
      'Gold marks a slice across the camera view. In Compare, drag the divider across the blade. Scene depth stops at the planter. Selected depth reaches the sword. Try a slice at 1 m to catch the leaves instead. In Isolate, brighter orange means a wider gap.',
    method:
      'Two buffers record the nearest surface along each sight line. The first includes everything. The second draws only the sword and cloth. Each depth is converted to meters along the camera axis. Light blue falls in front of the slice and dark blue behind it. Isolate ignores the display controls and subtracts the two distances. It excludes empty pixels and saturates at a gap of 4 m. Two overlapping selected objects would still share only one selected depth.',
    axes: [
      ['Slice center', 0.2, 14, 0.05, 5.2, ' m'],
      ['Slice thickness', 0.05, 4, 0.05, 0.9, ' m'],
      ['Depth tint', 0, 1, 0.01, 0.85, ''],
    ],
    camera: [-59, -2, 5.2, 2.28],
  },
  outline: {
    title: 'Selective outlines',
    group: 'Visibility',
    terms: [204],
    signal: 'Selected depth',
    question: 'How do you outline just the collectible?',
    tryIt:
      'Widen the line until the gaps in the pennant close. Turn the intensity down to zero and choose Isolate. The sword still has depth. Brighter means nearer, thin contours mark 25 cm steps and black means no selection.',
    method:
      'A second pass stores the nearest sword or cloth surface at each pixel. This private buffer excludes the temple, so the border can show through a wall. Zoom to change the recorded depth. The line keeps its width in render pixels because it expands the selection in screen space. A sparse sampling ring can miss fine tips at large widths.',
    axes: [
      ['Line width', 1, 14, 1, 5, ' px'],
      ['Intensity', 0, 3, 0.05, 1.55, '×'],
      ['Cool to warm', 0, 1, 0.01, 0.08, ''],
    ],
    camera: [-18, 8, 6.1, 2.1],
  },
  xray: {
    title: 'X-ray silhouettes',
    group: 'Visibility',
    terms: [17],
    signal: 'Hidden fragments',
    question: 'Why is only part of the sword striped?',
    tryIt:
      'The pommel is exposed while the blade is behind the planter. In Isolate only hidden parts turn white. Orbit right to uncover the blade, then reset and increase the margin until even the deepest overlap disappears.',
    method:
      'Two passes record the nearest surface and the nearest selected surface along the same sight line. The hatch appears wherever the sword or cloth is farther behind the foreground than the margin. The difference is measured along the camera axis. It includes empty space, so it cannot tell you the thickness of the stone.',
    axes: [
      ['Depth margin', 0, 8, 0.01, 0.04, ' m'],
      ['Stripe spacing', 3, 35, 1, 13, ' px'],
      ['Highlight', 0, 1, 0.01, 0.95, ''],
    ],
    camera: [-59, -2, 5.2, 2],
  },
} satisfies Record<string, Experiment>

export const spatialFunctions = /* glsl */ `
uniform sampler2D topMap,objectDepth;
float field(vec3 q) {
  float orb=length(q)-.84;
  float bore=length(q.xy-vec2(p.y,.06))-p.x;
  return p.x<.0001?orb:max(orb,-bore);
}
float selected(vec2 uv) {return 1.-step(.999999,texture2D(objectDepth,uv).r);}
float masonryHeight(vec2 point) {
  vec2 uv=point*vec2(1.,-1.)/24.+.5;
  if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))return -4.;
  return 12.-texture2D(topMap,uv).r*16.;
}
vec2 groundPoint(vec3 pos) {
  vec3 ray=mat3(world)*pos;
  return world[3].xz+ray.xz*world[3].y/max(.0001,-ray.y);
}
vec3 blockerHatch() {
  return mix(vec3(.018,.04,.074),vec3(.19,.28,.39),step(.65,fract((gl_FragCoord.x+gl_FragCoord.y)/10.)));
}
float itemDepth(vec2 uv) {
  float d=texture2D(objectDepth,uv).r;
  return 1./((d*2.-1.)*unproject[2][3]+unproject[3][3]);
}
vec3 depthSlice(vec3 surface, float depth) {
  vec3 tint=mix(vec3(.007,.018,.062),vec3(.22,.6,1.),smoothstep(-2.,2.,p.x-depth));
  float gold=1.-smoothstep(.5*p.y,.5*p.y+.008,abs(depth-p.x));
  return mix(surface,mix(tint,vec3(1.,.32,.004),gold),p.z);
}
float scoutSight(vec2 from, vec2 target, float radius, float eye) {
  float inRange=1.-smoothstep(radius-.13,radius,length(target-from));
  if(inRange<=0.)return 0.;
  for(int j=1;j<=48;j++){
    vec2 point=mix(from,target,float(j)/49.);
    if(masonryHeight(point)>eye)return 0.;
  }
  return inRange;
}
`
export const spatialShaders: Record<keyof typeof spatial, string> = {
  distance: /* glsl */ `
 vec3 origin=world[3].xyz-vec3(.48,2.09,.42);
 vec3 dir=normalize(mat3(world)*pos);
 float center=-dot(origin,dir);
 float travel=max(0.,center-.9);
 float stop=min(length(pos),center+.9);
 if(length(origin+dir*center)>.845)stop=0.;
 bool hit=false;
 float used=0.;
 vec3 point=origin;
 for(int i=0;i<80;i++){
  if(i>=int(p.z)||travel>stop)break;
  used++;
  point=origin+dir*travel;
  float distanceToSurface=field(point);
  if(distanceToSurface<.0015){hit=true;break;}
  travel+=distanceToSurface;
 }
 if(hit){
  vec2 stepSize=vec2(.001,0.);
  vec3 n=normalize(vec3(field(point+stepSize.xyy)-field(point-stepSize.xyy),
    field(point+stepSize.yxy)-field(point-stepSize.yxy),field(point+stepSize.yyx)-field(point-stepSize.yyx)));
  vec3 lamp=normalize(vec3(-.6,.8,.35));
  float rim=pow(1.-clamp(dot(n,-dir),0.,1.),3.);
  bool wall=p.x>0. && p.x-length(point.xy-vec2(p.y,.06))>length(point)-.84;
  vec3 tint=wall?vec3(1.,.26,.012):vec3(.012,.51,.61);
  color=tint*(.17+max(0.,dot(n,lamp))+rim)+1.2*pow(max(0.,dot(n,normalize(lamp-dir))),75.);
 }
 if(hit)signal=mix(vec3(.001,.08,.13),vec3(.25,1.,.86),sqrt(used/p.z));
 else if(travel<=stop)signal=vec3(1.,.17,.012);
 `,
  sight: /* glsl */ `
 vec3 ray=mat3(world)*pos;
 vec2 floorPoint=groundPoint(pos);
 vec2 cell=mode==2?floorPoint:world[3].xz+ray.xz;
 vec2 scout=vec2(p.x,2.48);
 float dist=distance(floorPoint,scout);
 float visible=scoutSight(scout,cell,p.y,p.z);
 float explored=scoutSight(vec2(-.65,2.85),cell,4.65,1.7);
 float marker=1.-smoothstep(.18,.22,dist);
 float ring=1.-smoothstep(.018,.05,abs(dist-.31));
 vec3 memory=vec3(.045,.15,.32)*(.25+brightness(color));
 vec3 unknown=vec3(.009,.013,.028)*(.55+brightness(color));
 color=mix(mix(unknown,memory,explored),color,visible);
 signal=vec3(mix(.19*explored,1.,visible));
 if(masonryHeight(floorPoint)>p.z)signal=blockerHatch();
 float limit=1.-smoothstep(.022,.048,abs(dist-p.y));
 signal=mix(signal,vec3(1.,.26,.008),limit);
 vec3 badge=mix(vec3(.006,.01,.015),vec3(1.,.45,.002),max(marker,ring));
 float cover=1.-smoothstep(.36,.4,dist);
 color=mix(color,badge,cover);
 signal=mix(signal,badge,cover);
 `,
  lineOfSight: /* glsl */ `
 vec2 point=groundPoint(pos);
 vec2 scout=vec2(p.x,2.48), target=vec2(p.y,-1.62);
 vec2 path=target-scout;
 float along=clamp(dot(point-scout,path)/dot(path,path),0.,1.);
 float away=length(point-scout-path*along);
 vec3 map=masonryHeight(point)>p.z?blockerHatch():vec3(.005,.01,.025);
 color=mix(color,vec3(.004,.01,.02),.52);
 if(away<.42){
  float hit=2.;
  for(int j=1;j<=96;j++){
    float t=float(j)/96.;
    if(masonryHeight(scout+path*t)>p.z){hit=t;break;}
  }
  vec3 ink=vec3(.005,.012,.02);
  vec3 gold=vec3(1.,.48,.002);
  vec3 aqua=vec3(.004,1.,.74);
  vec3 red=vec3(1.,.018,.004);
  float crossDist=length(point-scout-path*hit);
  vec2 diff=abs(point-scout-path*hit);
  vec2 endDelta=abs(point-target);
  float diamond=endDelta.x+endDelta.y;
  float start=length(point-scout);
  bool blocked=along>hit;
  bool dash=!blocked || fract(along*length(path)*3.5)<.6;
  float alpha=0.;
  vec3 mark=ink;
  if(away<.096 && dash){
    alpha=1.;
    if(away<.05)mark=blocked?red:aqua;
  }
  if(crossDist<.255){
    alpha=1.;
    mark=abs(diff.x-diff.y)<.085?red:ink;
  }
  if(start<.27){
    alpha=1.;
    mark=start<.2?gold:ink;
  }
  if(diamond<.38){
    alpha=1.;
    mark=diamond<.29?(hit>1.?aqua:red):ink;
  }
  color=mix(color,mark,alpha);
  map=mix(map,mark,alpha);
 }
 signal=map;
 `,
  customDepth: /* glsl */ `
 float item=itemDepth(v);
 float mask=selected(v);
 before=depthSlice(color,z);
 color=mix(color*.055,depthSlice(vec3(.12),item),mask);
 float gap=clamp((item-z-.001)/4.,0.,1.);
 signal=mask*mix(vec3(.008,.028,.052),vec3(1.,.31,.008),gap);
 `,
  outline: /* glsl */ `
 float edge=0.;
 for(int i=0;i<24;i++){
   float angle=float(i)*.261799;
   edge=max(edge,selected(v+pixel*p.x*vec2(cos(angle),sin(angle))));
 }
 float line=edge*(1.-selected(v));
 vec3 tint=mix(vec3(.002,.74,1.4),vec3(1.7,.26,.004),p.z);
 color=mix(color,tint*p.y,min(p.y,1.)*line);
 float depth=itemDepth(v);
 float nearWeight=clamp(1.-depth/14.,0.,1.);
 float stripe=smoothstep(.02,.075,abs(fract(depth*4.+.5)-.5));
 signal=selected(v)*mix(vec3(.025,.035,.15),vec3(.82,1.,.95),nearWeight*nearWeight)*(.36+.64*stripe);
 `,
  xray: /* glsl */ `
 float distanceToItem=itemDepth(v);
 float hidden=selected(v)*step(z+p.x+.001,distanceToItem);
 float stripe=smoothstep(.22,.26,fract((gl_FragCoord.x+gl_FragCoord.y)/p.y));
 vec3 hatch=mix(color,vec3(.002,.04,.12),.76);
 color=mix(color,mix(hatch,vec3(.01,.78,1.65),stripe),p.z*hidden);
 signal=vec3(hidden);
 `,
}
