import type { Experiment } from './experiments'
export const optics = {
  bloom: {
    title: 'Bloom',
    group: 'Light',
    terms: [242, 58],
    signal: 'Bright pass',
    question: 'Why does a tiny gem seem to light the air?',
    tryIt:
      'Watch the turquoise gem. Raise the threshold until the stone stops glowing but the gem still spills past its edges. Isolate shows which pixels feed the glow.',
    method:
      'Extract bright linear values and gather a weighted disk of 48 samples, then add the blurred energy before tone mapping. This compact kernel is cheaper to explain than a full pyramid. It can show discrete taps at large radii and never illuminates other surfaces.',
    axes: [
      ['Threshold', 0, 4, 0.02, 1.12, ''],
      ['Spread', 1, 32, 1, 16, ' px'],
      ['Gain', 0, 9, 0.1, 4.6, '×'],
    ],
    camera: [-12, 9, 3.8, 2.4],
  },
  selective: {
    title: 'Selective bloom',
    group: 'Light',
    terms: [171],
    signal: 'Masked emission',
    question: 'How do you make a sword glow without washing out the sky?',
    tryIt:
      'Compare with Bloom. Only the sword assembly can supply light, even with the threshold at zero. Inspect the mask while orbiting behind the pillar.',
    method:
      'Compare the collectible’s private depth with scene depth to reject hidden fragments. Only visible selected highlights feed the disk blur. The halo itself can extend over nearby foreground surfaces.',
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
    signal: 'Clipped channels',
    question: 'Can you bring back detail in the brightest stone?',
    tryIt:
      'Raise exposure by one stop to double the signal. Compare hard clipping on the left with a white-point Reinhard curve on the right. Isolate flags channels above one before the curve.',
    method:
      'Multiply linear RGB by two raised to the exposure offset. The modified Reinhard curve compresses each channel toward the chosen white point. Adjust the blend to return to a hard clamp. A per-channel curve can shift hue, and an LDR render target has already discarded bright detail.',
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
    signal: 'Color change × 3',
    question: 'Can the same sunlight read as a cold morning?',
    tryIt:
      'Cool the pale masonry, then pull saturation to zero. Contrast still changes which shadows read as one mass. Isolate amplifies the absolute difference from the original.',
    method:
      'A red–blue channel gain approximates a white balance adjustment. A luminance mix changes saturation and a power curve pivots contrast about middle gray. This is a linear RGB exercise, without chromatic adaptation or a calibrated display transform.',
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
    signal: 'UV displacement',
    question: 'Why do straight pillars bow and split into colors?',
    tryIt:
      'Set fringe to zero and vary curvature. Then remove curvature and increase fringe. The center stays registered as red and blue slide apart at the edges.',
    method:
      'A radial polynomial remaps screen coordinates. Red and blue sample at different radii to approximate lateral chromatic aberration. The green channel follows the main distortion. Overscan crops the edges. No new scene data exists beyond the frame.',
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
    signal: 'Grain field',
    question: 'Does the texture belong to the stone or to the camera?',
    tryIt:
      'Enlarge the grain and orbit. Its pattern stays on the screen. Scrub the sample index to see a new realization without changing a single vertex.',
    method:
      'A deterministic hash supplies one monochrome offset per screen cell. Apply it in proportion to the square root of brightness. Real film depends on exposure, stock and development. This single frozen sample has no temporal filtering.',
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
      'Close the clear center around the sword and soften the transition. Compare the corners and the center. In Isolate white means unchanged light.',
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
      'Scrub the radius like a timeline. Watch the columns compress on one side of the wave and stretch on the other. The isolated band is the signed offset, with opposite directions in orange and cyan.',
    method:
      'Sample the scene color at coordinates displaced along the radial direction. A derivative-of-Gaussian pulse confines the distortion to an expanding ring. This screen-space wave ignores walls and never pushes the geometry.',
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
      'Increase radius, then raise gain. Watch the border of the red cloth. Limit the correction to keep light and dark fringes from overwhelming the original edge.',
    method:
      'An unsharp mask subtracts a four-neighbor blur from the center pixel and adds a scaled, bounded residual to linear color. Mid-gray in Isolate means zero correction. Sharpening amplifies existing differences and cannot recover missing texture.',
    axes: [
      ['Radius', 1, 6, 1, 2, ' px'],
      ['Gain', 0, 5, 0.05, 1.7, '×'],
      ['Clamp', 0, 1, 0.01, 0.42, ''],
    ],
  },
} satisfies Record<string, Experiment>
function glow(select: boolean) {
  const extract = (uv: string) =>
    `max(texture2D(lit,${uv}).rgb-vec3(p.x),vec3(0.))${select ? '*selected(' + uv + ')*step(texture2D(objectDepth,' + uv + ').r,texture2D(depthMap,' + uv + ').r+.000001)' : ''}`
  return /* glsl */ `
  signal=displayRGB(${extract('v')});
  vec3 sum=vec3(0.); float weight=0.;
  for(int i=0;i<48;i++){
   vec2 tap=disk(i,48.);
   float w=exp(-3.*dot(tap,tap));
   vec2 uv=v+tap*pixel*p.y;
   sum+=w*${extract('uv')};weight+=w;
  }
  color+=p.z*sum/weight;
 `
}
export const opticsShaders: Record<keyof typeof optics, string> = {
  bloom: glow(false),
  selective: glow(true),
  exposure: /* glsl */ `
 before=color*exp2(p.x);
 signal=step(vec3(1.),before);
 color=mix(before,before*(1.+before/(p.y*p.y))/(1.+before),p.z);
 `,
  grade: /* glsl */ `
 color*=vec3(1.+.65*p.x,1.,1.-.65*p.x);
 color=mix(vec3(brightness(color)),color,p.y);
 color=.18*pow(max(color/.18,vec3(0.)),vec3(p.z));
 signal=abs(displayRGB(before)-displayRGB(color))*3.;
 `,
  lens: /* glsl */ `
 vec2 r=v-.5;
 float r2=dot(r,r)*2.;
 vec2 center=.5+r*(1.+p.x*r2)/p.z;
 vec2 shift=r*r2*p.y;
 color=vec3(texture2D(lit,center+shift).r,texture2D(lit,center).g,texture2D(lit,center-shift).b);
 signal=vec3(abs(center-v)*6.,length(shift)*28.);
 `,
  grain: /* glsl */ `
 vec3 seed=fract(vec3(floor(gl_FragCoord.xy/p.x),p.z)*vec3(.1031,.103,.0973));
 seed+=dot(seed,seed.yzx+33.33);
 float noise=fract((seed.x+seed.y)*seed.z)-.5;
 signal=vec3(noise+.5);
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
 signal=abs(shift)*(d<0.?vec3(.02,.81,.74):vec3(1.,.23,.035));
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
