import { bloomResult } from './bloom'
import type { Experiment } from './experiments'
export const optics = {
  emissive: {
    title: 'Emissive materials',
    group: 'Light',
    terms: [58],
    signal: 'Gem emission ÷ 6',
    question: 'Can the gem shine with every light switched off?',
    tryIt:
      'Set Scene lights to zero. The guard goes black while the gem stays bright. Raise Halo to spread that light across the image, then turn Emission off. Isolate shows the source before the blur.',
    method:
      'Render twice with the same lighting, first without emission on the left of Compare. The difference in linear color feeds the optional halo. Isolate divides that difference by six to show the full intensity range. No light bounces onto the guard. An 8-bit target can clip the difference.',
    axes: [
      ['Emission', 0, 2, 0.02, 0.4, '×'],
      ['Scene lights', 0, 1, 0.01, 0.2, '×'],
      ['Halo', 0, 6, 0.1, 0, '×'],
    ],
    camera: [-12, 9, 3.8, 2.4],
  },
  bloom: {
    title: 'Bloom',
    group: 'Light',
    terms: [242],
    signal: 'Light above the threshold',
    question: 'Where does the blue haze over the gold come from?',
    tryIt:
      'Look at the gold frame around the central gem. Turn Gain down to zero and back up. Switch to Isolate to see which parts of the picture supply the glow.',
    method:
      'For each red, green and blue value the shader keeps the amount above Threshold. It blurs that image horizontally and vertically with a Gaussian filter. Spread sets the radius in render pixels. Gain scales the blurred light before the shader adds it to the original and maps the result to the display. An 8-bit buffer clips inputs at one.',
    axes: [
      ['Threshold', 0, 4, 0.02, 0.8, ''],
      ['Spread', 1, 32, 1, 22, ' px'],
      ['Gain', 0, 9, 0.1, 2, '×'],
    ],
    camera: [-12, 9, 2.8, 2.3],
  },
  selective: {
    title: 'Selective bloom',
    group: 'Light',
    terms: [171],
    signal: 'Selected highlights',
    question: 'How do you make a sword glow without washing out the sky?',
    tryIt:
      'Set Threshold to zero in Isolate. The red pennant and the sword appear, while the bright stone stays black. Return to Scene and widen the halo. Follow its spill across the background.',
    method:
      'Compare the selected objects’ depth with scene depth to reject hidden fragments. Only visible selected highlights feed the disk blur. The halo itself can extend over nearby foreground surfaces. A bright reflection on the sword qualifies even if the material emits no light.',
    axes: [
      ['Threshold', 0, 2, 0.02, 0.72, ''],
      ['Spread', 1, 32, 1, 17, ' px'],
      ['Gain', 0, 9, 0.1, 4.5, '×'],
    ],
    camera: [-12, 9, 3.8, 2.4],
  },
  exposure: {
    title: 'Tone mapping',
    group: 'Color',
    terms: [232, 235, 236],
    signal: 'Clipping before mapping',
    question: 'Can you bring back detail in the brightest stone?',
    tryIt:
      'Raise Exposure by one stop to double the signal. Look at the steps where the left side turns white. Lower Compression until the right side loses the same detail. In Isolate, color marks channels at or above one before mapping. White means all three.',
    method:
      'The two sides share a fixed exposure offset in stops. The modified Reinhard curve maps the chosen white point to one in each channel. This can shift hue. A floating-point target retains highlight values above one for the curve, even on an ordinary display. An 8-bit input has already lost that detail.',
    axes: [
      ['Exposure', -4, 4, 0.1, 1.5, ' EV'],
      ['White point', 1, 10, 0.1, 5, ''],
      ['Compression', 0, 1, 0.01, 1, ''],
    ],
  },
  grade: {
    title: 'Color grading',
    group: 'Color',
    terms: [233, 244, 241],
    signal: 'Amount of change',
    question: 'Can the same sunlight read as a cold morning?',
    tryIt:
      'Set Warmth to zero with Saturation and Contrast at one. Isolate goes black. Move Warmth and watch which surfaces change most. In Scene, lower Saturation to zero. Can you still find the red pennant by brightness alone?',
    method:
      'A red–blue gain approximates white balance. A luminance mix changes saturation and a power curve pivots contrast around middle gray. Isolate brightens where any channel changed after tone mapping, regardless of direction. This exercise has no camera calibration or chromatic adaptation.',
    axes: [
      ['Warmth', -1, 1, 0.01, -0.65, ''],
      ['Saturation', 0, 2, 0.01, 0.68, '×'],
      ['Contrast', 0.5, 2, 0.01, 1.23, '×'],
    ],
  },
  lens: {
    title: 'Lens distortion',
    group: 'Camera',
    terms: [227, 228],
    signal: 'Lens test grid',
    question: 'Why do straight pillars bow and split into colors?',
    tryIt:
      'Open Isolate. Set Fringe to zero and bend the white grid with Curvature. Then set Curvature to zero and raise Fringe. White lines split into colors near the corners. Return to Scene and find the same split on the pillars.',
    method:
      'A radial remap samples red and blue at slightly different distances from the center. The grid uses the same coordinates as the temple. Black borders mark missing image data. Increasing Overscan crops them away at the cost of field of view. This is a stylized lens model.',
    axes: [
      ['Curvature', -0.55, 0.55, 0.01, -0.36, ''],
      ['Fringe', 0, 0.08, 0.001, 0.025, ''],
      ['Overscan', 1, 1.65, 0.01, 1.06, '×'],
    ],
  },
  grain: {
    title: 'Film grain',
    group: 'Camera',
    terms: [230],
    signal: 'Noise around gray',
    question: 'Does the texture belong to the stone or to the camera?',
    tryIt:
      'Enlarge the grain and orbit. Its pattern stays on the screen. In Isolate, switch Sample index to change the speckles. Set Amount to zero to leave a uniform gray field.',
    method:
      'A hash supplies a repeatable monochrome offset per screen cell. Isolate shows the pattern at the chosen strength on a gray background. Scene scales the offset by the square root of brightness. This frozen sample omits the chemistry and time variation of real film grain.',
    axes: [
      ['Grain size', 1, 8, 1, 2, ' px'],
      ['Amount', 0, 0.6, 0.01, 0.28, ''],
      ['Sample index', 0, 60, 1, 4, ''],
    ],
  },
  vignette: {
    title: 'Vignette',
    group: 'Camera',
    terms: [229, 5],
    signal: 'Edge transmission',
    question: 'Can edge darkening pull your attention away from the foliage?',
    tryIt:
      'Set Darkening to zero and compare the leafy corners with the sword. Restore it and narrow the clear center. In Isolate, white passes all light and black passes none. Vary Feather to widen just the transition.',
    method:
      'Compute radial distance in normalized screen coordinates, then multiply scene radiance by a smooth falloff. The mask follows the frame aspect ratio. It is an artistic vignette independent of the camera aperture.',
    axes: [
      ['Clear radius', 0, 0.8, 0.01, 0.24, ''],
      ['Feather', 0.05, 1, 0.01, 0.45, ''],
      ['Darkening', 0, 1, 0.01, 0.92, ''],
    ],
  },
  shock: {
    title: 'Shockwave',
    group: 'Motion',
    terms: [185, 180],
    signal: 'Displacement band',
    question: 'How can a ring bend the stone without moving it?',
    tryIt:
      'Scrub Wave radius past the columns. In Isolate the inner cyan band samples toward the center and the outer orange band samples away. Black means no offset. Set Displacement to zero and both bands vanish.',
    method:
      'The ring radius and width are fractions of frame height. A derivative-of-Gaussian pulse shifts the texture lookup along the radius. A lookup farther out brings that detail inward on screen. The wave ignores walls and never pushes the geometry.',
    axes: [
      ['Wave radius', 0, 1, 0.01, 0.34, ''],
      ['Band width', 0.01, 0.18, 0.005, 0.05, ''],
      ['Displacement', 0, 45, 1, 25, ' px'],
    ],
  },
  sharpen: {
    title: 'Sharpening',
    group: 'Image quality',
    terms: [269],
    signal: 'High frequency residual',
    question: 'When does a crisp edge acquire a halo?',
    tryIt:
      'Increase Radius and watch the bright and dark stripes along the blade. Raise Gain to exaggerate them. In Isolate, a flat gray field at zero Clamp means every correction has been suppressed.',
    method:
      'An unsharp mask subtracts a four-neighbor blur from the center pixel. Each channel gets its own bounded correction, so high gains can invent colored fringes. In Isolate, brighter than gray adds light and darker takes it away. Missing texture stays missing.',
    axes: [
      ['Radius', 1, 6, 1, 2, ' px'],
      ['Gain', 0, 5, 0.05, 0.95, '×'],
      ['Clamp', 0, 1, 0.01, 0.2, ''],
    ],
    camera: [-12, 8, 3.8, 1.8],
  },
} satisfies Record<string, Experiment>
function glow(source: 'emissive' | 'selective') {
  const emission = source === 'emissive'
  function extract(uv: string) {
    const threshold = emission ? `texture2D(reference,${uv}).rgb` : 'vec3(p.x)'
    const value = `max(texture2D(lit,${uv}).rgb-${threshold},vec3(0.))`
    if (source !== 'selective') return value
    return `${value}*selected(${uv})*step(texture2D(objectDepth,${uv}).r,texture2D(depthMap,${uv}).r+.000001)`
  }
  return /* glsl */ `
  ${emission ? 'before=texture2D(reference,v).rgb;' : ''}
  ${emission ? 'signal=max(color-before,vec3(0.))/6.;' : `signal=displayRGB(${extract('v')});`}
  if(p.z>0. && mode!=2){
    vec3 sum=vec3(0.); float weight=0.;
    for(int i=0;i<48;i++){
      vec2 tap=disk(i,48.);
      float w=exp(-3.*dot(tap,tap));
      vec2 uv=v+tap*pixel*${emission ? '18.' : 'p.y'};
      sum+=w*${extract('uv')};weight+=w;
    }
    color+=p.z*sum/weight;
  }
 `
}
export const opticsShaders: Record<keyof typeof optics, string> = {
  emissive: glow('emissive'),
  bloom: bloomResult,
  selective: glow('selective'),
  exposure: /* glsl */ `
 before=color*exp2(p.x);
 signal=step(vec3(1.),before);
 color=mix(before,before*(1.+before/(p.y*p.y))/(1.+before),p.z);
 `,
  grade: /* glsl */ `
 color*=vec3(1.+.65*p.x,1.,1.-.65*p.x);
 color=mix(vec3(brightness(color)),color,p.y);
 color=.18*pow(max(color/.18,vec3(0.)),vec3(p.z));
 signal=vec3(length(displayRGB(before)-displayRGB(color)));
 `,
  lens: /* glsl */ `
 vec2 r=v-.5;
 vec3 bend=vec3(p.x+p.y,p.x,p.x-p.y)*dot(r,r)*2.;
 // Use a reciprocal on the negative side to avoid folding the outer image back on itself.
 vec3 scale=(1.+max(bend,vec3(0.)))/(1.-min(bend,vec3(0.)))/p.z;
 vec3 x=.5+r.x*scale,y=.5+r.y*scale;
 float inside=step(max(abs(r.x),abs(r.y))*scale.r,.5);
 color=inside*vec3(texture2D(lit,vec2(x.r,y.r)).r,texture2D(lit,vec2(x.g,y.g)).g,texture2D(lit,vec2(x.b,y.b)).b);
 vec3 gx=(x-.5)*8.*pixel.y/pixel.x, gy=(y-.5)*8.;
 vec3 lineX=abs(fract(gx+.5)-.5)/max(fwidth(gx),vec3(.00001));
 vec3 lineY=abs(fract(gy+.5)-.5)/max(fwidth(gy),vec3(.00001));
 signal=inside*(.012+.988*(1.-smoothstep(vec3(.55),vec3(1.6),min(lineX,lineY))));
 `,
  grain: /* glsl */ `
 vec3 seed=fract(vec3(floor(gl_FragCoord.xy/p.x),p.z)*vec3(.1031,.103,.0973));
 seed+=dot(seed,seed.yzx+33.33);
 float noise=fract((seed.x+seed.y)*seed.z)-.5;
 signal=vec3(.18+p.y*noise);
 color+=p.y*noise*sqrt(max(.0,brightness(color)));
 `,
  vignette: /* glsl */ `
 signal=vec3(1.-smoothstep(p.x,p.x+p.y,length(v-.5)*1.414)*p.z);
 color*=signal;
 `,
  shock: /* glsl */ `
 vec2 r=(v-.5)/pixel;
 float d=(length(r)*pixel.y-p.x)/p.y;
 float shift=2.33*d*exp(-d*d);
 signal=abs(shift)*p.z/45.*(d<0.?vec3(.02,.81,.74):vec3(1.,.23,.035));
 color=texture2D(lit,v+pixel*p.z*shift*r/max(1.,length(r))).rgb;
 `,
  sharpen: /* glsl */ `
 vec2 dx=vec2(pixel.x*p.x,0.),dy=vec2(0.,pixel.y*p.x);
 vec3 blur=.25*(texture2D(lit,v+dx).rgb+texture2D(lit,v-dx).rgb+texture2D(lit,v+dy).rgb+texture2D(lit,v-dy).rgb);
 vec3 residual=clamp((color-blur)*p.y,-p.z,p.z);
 signal=vec3(.18)+residual;
 color+=residual;
 `,
}
