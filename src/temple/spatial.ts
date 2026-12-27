import type { Experiment } from './experiments'
export const spatial = {
  distance: {
    title: 'Signed distance fields',
    group: 'Geometry',
    terms: [83],
    signal: 'March iterations',
    question: 'Can you carve a hole without moving a single vertex?',
    tryIt:
      'Increase the cutter until it breaks through the floating orb. Lower the step budget. In Isolate, hot orange marks rays that nearly exhausted their budget, including grazes that never hit.',
    method:
      'The GPU reconstructs a world ray per pixel and sphere traces the maximum of a sphere distance and the negated distance to a cylinder. It stops at the depth of the temple. Finite differences give the new surface normal. This implicit object does not enter the mesh depth or shadow pass.',
    axes: [
      ['Cutter radius', 0, 1.1, 0.01, 0.46, ' m'],
      ['Cutter offset', -0.9, 0.9, 0.01, 0.08, ' m'],
      ['Step budget', 4, 80, 1, 44, ''],
    ],
    camera: [24, 12, 5.9, 1.95],
  },
  sight: {
    title: 'Fog of war',
    group: 'Visibility',
    terms: [197, 198],
    signal: 'Current visibility',
    question: 'Can a scout see the far side of the pillars?',
    tryIt:
      'Move the scout across the courtyard and look for wedges of darkness that pivot behind the columns. Raise eye level to see over the pedestal. The gold marker is the scout.',
    method:
      'An orthographic pass stores the highest opaque surface in each ground cell. The fragment shader walks 48 samples from the scout to each cell, rejecting heights above eye level. This top-down model treats overhangs as solid and may miss thin blockers. It shows current vision only, without team memory.',
    axes: [
      ['Scout position', -5, 5, 0.05, 0.25, ' m'],
      ['Sight radius', 1, 14, 0.1, 8.4, ' m'],
      ['Eye height', 0.35, 7, 0.05, 1.7, ' m'],
    ],
    camera: [2, 52, 11.8, 0.52],
  },
  outline: {
    title: 'Selective outlines',
    group: 'Visibility',
    terms: [204, 202],
    signal: 'Selected depth',
    question: 'How do you outline just the collectible?',
    tryIt:
      'Increase the width and follow the edge of the sword and cloth. Turn the camera. The line stays the same number of screen pixels wide while the object changes size.',
    method:
      'A second camera pass draws just the collectible to a private depth attachment. Neighboring mask samples expand its outline outside the visible silhouette. Isolate maps the private depth to brightness. The sparse ring can miss tiny features at large widths.',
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
    question: 'Which part of the sword is behind stone?',
    tryIt:
      'Orbit out from behind the column, then lower the camera with S until the plinth hides the blade. Compare the bright striped area with Isolate. Adjust the depth margin to exclude very shallow overlaps.',
    method:
      'Render the collectible by itself. Compare its nearest depth with the complete view at each pixel. Where stone is closer, draw a screen-space hatch. The mask only knows the nearest selected surface and does not measure wall thickness.',
    axes: [
      ['Depth margin', 0, 8, 0.01, 0.04, ' m'],
      ['Stripe spacing', 3, 35, 1, 13, ' px'],
      ['Highlight', 0, 1, 0.01, 0.95, ''],
    ],
    camera: [-64, 1, 10, 1.4],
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
`
export const spatialShaders: Record<keyof typeof spatial, string> = {
  distance: /* glsl */ `
 vec3 origin=world[3].xyz-vec3(.48,2.09,.42);
 vec3 dir=normalize(mat3(world)*pos);
 float travel=max(0.,-dot(origin,dir)-.9);
 float stop=min(length(pos),-dot(origin,dir)+.9);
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
  vec3 tint=length(point)<.835?vec3(.95,.31,.06):vec3(.02,.59,.63);
  color=tint*(.16+max(0.,dot(n,lamp)))+vec3(.12,.98,.89)*rim+2.*pow(max(0.,dot(n,normalize(lamp-dir))),75.);
 }
 signal=mix(vec3(.02,.05,.18),vec3(1.,.18,.01),sqrt(used/p.z));
 if(hit)signal.g+=.23;
 `,
  sight: /* glsl */ `
 vec3 ground=(world*vec4(pos,1.)).xyz;
 vec2 scout=vec2(p.x,2.48);
 vec2 delta=ground.xz-scout;
 float dist=length(delta);
 float visible=1.-smoothstep(p.y-.13,p.y,dist);
 if(visible>0.){
  for(int j=1;j<=48;j++){
   vec2 point=scout+delta*(float(j)/49.);
   vec2 uv=point*vec2(1.,-1.)/24.+.5;
   float altitude=12.-texture2D(topMap,uv).r*16.;
   if(altitude>p.z){visible=0.;break;}
  }
 }
 float marker=1.-smoothstep(.18,.22,dist);
 float ring=1.-smoothstep(.018,.038,abs(dist-.31));
 color=mix(vec3(.006,.013,.043)+vec3(.028,.052,.11)*brightness(color),color,visible);
 color+=vec3(1.,.48,.035)*(marker*3.+ring);
 signal=vec3(visible)+vec3(marker,marker*.5,0.);
 `,
  outline: /* glsl */ `
 float d=texture2D(objectDepth,v).r;
 float edge=0.;
 for(int i=0;i<24;i++){
   float angle=float(i)*.261799;
   edge=max(edge,selected(v+pixel*p.x*vec2(cos(angle),sin(angle))));
 }
 float line=edge*(1.-selected(v));
 color+=line*p.y*mix(vec3(.01,.94,1.8),vec3(2.,.38,.025),p.z);
 signal=vec3(selected(v)*(1.-min(1.,1./((d*2.-1.)*unproject[2][3]+unproject[3][3])/16.)));
 `,
  xray: /* glsl */ `
 float d=texture2D(objectDepth,v).r;
 float distanceToItem=1./((d*2.-1.)*unproject[2][3]+unproject[3][3]);
 float hidden=selected(v)*step(z+p.x+.0001,distanceToItem);
 float stripe=smoothstep(.22,.26,fract((gl_FragCoord.x+gl_FragCoord.y)/p.y));
 color=mix(color,vec3(.01,.78,1.65),p.z*hidden*(.38+.62*stripe));
 signal=vec3(hidden);
 `,
}
