import type { Experiment } from './experiments'

export const comparisons = {
  bokeh: {
    title: 'Bokeh',
    group: 'Camera',
    terms: [220],
    signal: 'Near 4 m · Far 12 m',
    question: 'Can a round lamp turn into a triangle?',
    tryIt:
      'Choose three blades and focus at 6 m. Which way do the triangles point in each row? Move focus from 4 to 12 m and watch each row shrink to dots in turn.',
    method:
      'These test lamps move with the camera. Their distance from the focus plane determines which way the aperture appears. The radius follows the difference between the reciprocals of lamp and focus distance, scaled by the opening. The left of Compare keeps pinpoints. The scenery uses 32 samples and a smaller blur limit. The lamps ignore obstructions and their brightness is set for visibility.',
    axes: [
      ['Focus distance', 4, 12, 0.1, 4, ' m'],
      ['Aperture', 0, 100, 1, 80, '%'],
      ['Blades', 3, 12, 1, 5, ''],
    ],
  },
  penumbra: {
    title: 'Soft shadows',
    group: 'Light',
    terms: [114],
    signal: 'Visible light fraction',
    question: 'Why does a shadow soften as a ball lifts off the table?',
    tryIt:
      'Keep the light still and raise the ball. Look at the shadow edge on the copper plate. In Isolate, gray means part of the light is visible. Set the light radius to zero to recover a hard edge.',
    method:
      'A virtual ball and circular plate replace the sword. Depth and Wireframe show the underlying temple mesh. For each plate pixel, 64 rays test the ball against points on a disk light. Compare uses one ray toward the center on the left. The fraction that misses the ball scales direct light on the plate only. The surrounding temple retains its own lighting.',
    axes: [
      ['Light radius', 0, 1.8, 0.02, 0.96, ' m'],
      ['Gap below ball', 0, 1.1, 0.01, 0.38, ' m'],
      ['Light offset', -2, 2, 0.05, -1.35, ' m'],
    ],
    camera: [6, 33, 4.7, 1.39],
  },
  prepass: {
    title: 'Depth prepass',
    group: 'Rendering',
    terms: [252],
    signal: 'Rejected lines',
    question: 'Which lines disappear when solid faces write depth first?',
    tryIt:
      'Drag the divider across the pedestal. Without a solid depth pass, lines behind the steps show through. Isolate marks the missing lines in amber. Push the near plane through the steps to uncover the geometry behind them.',
    method:
      'Both sides draw the same wire mesh. On the right a first draw writes only triangle depth, so the subsequent line draw fails the depth test behind solid faces. A small polygon offset helps surface lines survive. Reduce it to see missing edges. Isolate compares the two images, so overlapping lines can hide rejections. This visualizes visibility, not GPU time saved.',
    axes: [
      ['Near plane', 0.1, 8, 0.1, 0.3, ' m'],
      ['Depth offset', -2, 3, 0.1, 1, ''],
      ['Field of view', 24, 72, 1, 39, '°'],
    ],
    camera: [15, 16, 5.7, 1.1],
  },
} satisfies Record<string, Experiment>

export const comparisonShaders: Record<keyof typeof comparisons, string> = {
  prepass: /* glsl */ `
    before=texture2D(reference,v).rgb;
    signal=vec3(1.,.34,.04)*step(.15,before.g-color.g);
  `,
  bokeh: /* glsl */ `
    // Fit a regular aperture in each cell even on portrait screens.
    vec2 scale=vec2(pixel.y/pixel.x,1.);
    // Reserve space for the label and zoom buttons in a narrow article.
    float span=min(1.,scale.x*.63);
    vec3 points=vec3(0.), discs=vec3(0.);
    float sector=6.2831853/p.z;
    for(int row=0; row<2; ++row){
      float depth=row==0 ? 4. : 12.;
      vec3 tint=row==0 ? vec3(1.,.42,.065) : vec3(.07,.55,1.);
      float radius=max(.009,p.y*.009*abs(1./depth-1./p.x));
      for(int i=-1; i<=1; ++i){
        vec2 delta=(v-.5)*scale/span-vec2(float(i)*.314*min(1.22,1./span),row==0 ? -.182 : .182);
        float dist=length(delta);
        vec2 pupil=depth<p.x ? -delta : delta;
        float theta=mod(atan(pupil.y,pupil.x+1e-8)+.5*sector,sector)-.5*sector;
        float edge=dist*cos(theta)/cos(.5*sector);
        float aa=pixel.y/span;
        points+=tint*6.*(1.-smoothstep(.009-aa,.009+aa,dist));
        if(radius<=.009) discs+=tint*6.*(1.-smoothstep(.009-aa,.009+aa,dist));
        else discs+=tint*min(6.,.052/radius)*(.78+.36*smoothstep(.72,1.,edge/radius))*(1.-smoothstep(radius-aa,radius+aa,edge));
      }
    }
    before=.045*color+points;
    float blur=min(.045,p.y*.009*abs(1./z-1./p.x));
    vec3 background=vec3(0.);
    for(int i=0;i<32;i++){
      vec2 offset=disk(i,32.);
      float phi=mod(atan(offset.y,offset.x)+.5*sector,sector)-.5*sector;
      // Gather in the opposite direction to the point projection.
      offset*=(z<p.x ? 1. : -1.)*cos(.5*sector)/cos(phi);
      background+=texture2D(lit,v+offset*blur*span/scale).rgb;
    }
    color=.045*background/32.+discs;
    signal=displayRGB(discs);
  `,
  penumbra: /* glsl */ `
    vec3 center=vec3(.48,1.08,.42);
    vec3 origin=world[3].xyz-center;
    vec3 ray=normalize(mat3(world)*pos);
    float t=-origin.y/(abs(ray.y)<1e-6 ? 1e-6 : ray.y);
    vec3 plate=origin+ray*t;
    vec3 ball=vec3(0.,.32+p.y,0.);
    vec3 lamp=vec3(p.z,3.8,.72);
    vec3 delta=ball-origin;
    float proj=dot(delta,ray);
    float discriminant=.32*.32-dot(delta,delta)+proj*proj;
    float hit=proj-sqrt(max(0.,discriminant));
    bool onPlate=t>0. && t<length(pos) && length(plate.xz)<1.39;
    if(discriminant>0. && hit>0. && hit<length(pos) && (!onPlate || hit<t)){
      vec3 n=normalize(ray*hit-delta);
      vec3 l=normalize(lamp-ball);
      color=vec3(.014,.36,.38)*(.18+max(dot(n,l),0.))+vec3(.7)*pow(max(0.,dot(n,normalize(l-ray))),42.);
      before=color;
    }else if(onPlate){
      float visibility=0., hard=0.;
      vec3 blocker=ball-plate;
      for(int i=0;i<=64;i++){
        vec2 offset=i==0 ? vec2(0.) : p.x*disk(i-1,64.);
        vec3 dir=normalize(lamp+vec3(offset.x,0.,offset.y)-plate);
        float along=max(0.,dot(blocker,dir));
        vec3 nearest=blocker-along*dir;
        float clear=step(.32*.32,dot(nearest,nearest));
        if(i==0)hard=clear;
        else visibility+=clear/64.;
      }
      vec3 copper=mix(vec3(.82,.43,.20),vec3(.19,.064,.03),step(1.33,length(plate.xz)));
      before=copper*(.08+hard);
      color=copper*(.08+visibility);
      signal=vec3(visibility);
    }
  `,
}
