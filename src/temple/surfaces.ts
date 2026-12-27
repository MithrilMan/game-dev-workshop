import type { Experiment } from './experiments'
// Keep the sphere intersection in the Fresnel shader in step with the displayed mesh.
export const probeDepth = 0.5
export const fresnelRadius = 0.72 // Fraction of the view half-height at the sample depth.
export const surfacePasses = {
  metal: {
    title: 'Metal and roughness',
    group: 'Materials',
    terms: [33, 36, 37, 249, 124],
    signal: 'Room light + emission',
    question: 'Can the gilded guard look like matte yellow paint?',
    tryIt:
      'Move the divider across the copper sphere. Set Metalness to zero and look for the return of orange body color. Restore it to one, then raise Roughness to spread the reflected light panels. Find the same change on the guard.',
    method:
      'The sphere travels with the camera. It shares the blade and fittings’ metalness and roughness controls. Compare keeps the original materials on the left under the same lighting. Isolate removes sun and hemisphere light, leaving indirect diffuse and specular light from a prefiltered studio plus the gem’s own emission. The room is a lighting reference, not a capture of the ruins.',
    axes: [
      ['Metalness', 0, 1, 0.01, 0.96, ''],
      ['Roughness', 0.03, 1, 0.01, 0.1, ''],
      ['Environment', 0, 2, 0.02, 0.72, '×'],
    ],
    camera: [-11, 13, 2.7, 2.24],
  },
  sunlight: {
    title: 'Direct light',
    group: 'Light',
    terms: [115, 117],
    signal: 'Direct contribution',
    question: 'How much of a shadow is lit by the sky?',
    tryIt:
      'Set Sun power to zero. Raise Sky fill and compare the cool tops of the steps with their warmer sides. Restore the sun and rotate it. Black in Isolate marks places the sun does not light, even when they are bright in Scene.',
    method:
      'Compare adds a shadow-casting directional light to a hemisphere fill. The fill blends blue sky and rose ground by surface orientation. It ignores shelter and uses no environment map. Both halves retain the gem’s emission. Isolate subtracts the sunless render in linear space. On LDR targets, clipping can hide some direct light.',
    axes: [
      ['Sun power', 0, 7, 0.1, 3.8, ''],
      ['Sky fill', 0, 3, 0.05, 1.15, ''],
      ['Sun azimuth', -125, 125, 1, -32, '°'],
    ],
    camera: [-12, 9, 8.5, 1.9],
  },
  cel: {
    title: 'Cel shading',
    group: 'Style',
    terms: [7, 8, 9, 10, 35],
    signal: 'Unlit base color',
    question: 'How does a smooth turn become a hard band of shade?',
    tryIt:
      'Drag the divider through the orange sphere. Count the tones on the stepped side. Increase Bands, then rotate the light. The stripes move, but the unlit color in Isolate stays solid.',
    method:
      'Both sides use the same vertex colors, reconstructed normals and light direction. A smooth blue-to-warm ramp on the left becomes equally spaced steps on the right. Raising Threshold shift gives more room to shade. The sphere follows the camera. This diffuse model omits cast shadows, glints and emission.',
    axes: [
      ['Bands', 2, 9, 1, 3, ''],
      ['Threshold shift', -0.45, 0.45, 0.01, 0.04, ''],
      ['Light angle', -100, 100, 1, -47, '°'],
    ],
  },
  edges: {
    title: 'Depth outlines',
    group: 'Style',
    terms: [15, 16],
    signal: 'Depth discontinuity',
    question: 'Why do some creases get inked while others disappear?',
    tryIt:
      'In Isolate, raise the threshold. White traces the sword against the distant arch, while the finer lines on the steps disappear. Increase spacing to thicken the marks. Zero ink opacity hides them in Scene without changing the mask.',
    method:
      'Compare four neighboring view depths against the center, normalized by distance. Smooth the threshold slightly to avoid a hard switch. This depth-only detector can mark a steep slope but misses color boundaries and shallow folds.',
    axes: [
      ['Sample spacing', 1, 6, 1, 2, ' px'],
      ['Relative threshold', 0.001, 0.25, 0.001, 0.04, ''],
      ['Ink opacity', 0, 1, 0.01, 0.92, ''],
    ],
  },
  rim: {
    title: 'Rim lighting',
    group: 'Style',
    terms: [13, 116],
    signal: 'Rim mask',
    question: 'Why does a luminous rim follow the camera?',
    tryIt:
      'Watch the dark sphere on the right. Lower Exponent to widen the cyan rim. Raise Cutoff until only a narrow arc survives. Orbit and compare the smooth rim with the broken patches on the flat stone faces.',
    method:
      'A view ray grazing the surface gives a larger value of one minus the cosine of its angle to the normal. The shader raises this to a power, then applies a soft cutoff. White in Isolate marks the resulting mask before strength. This artistic approximation has zero head-on response and uses no physical backlight.',
    axes: [
      ['Exponent', 0.25, 8, 0.05, 2, ''],
      ['Cutoff', 0, 0.95, 0.01, 0.21, ''],
      ['Rim strength', 0, 4, 0.05, 1.4, '×'],
    ],
    camera: [14, 8, 4.7, 2.1],
  },
  fresnel: {
    title: 'Fresnel reflection',
    group: 'Materials',
    terms: [90],
    signal: 'Reflected fraction',
    question: 'Can a stronger reflection make the edge darker?',
    tryIt:
      'Follow the blue sphere from center to edge. Compare holds reflection at its head-on value on the left. Set Sky brightness to zero. The edge darkens, but in Isolate the same edge still reflects the largest fraction.',
    method:
      'The sphere shows one curved boundary viewed from air. A refractive index of 1.33 gives water about 2% reflection head-on. Schlick’s approximation increases this fraction toward grazing angles. The shader blends a studio sky and blue light from below using complementary weights. It omits refraction through a second surface and reflections of the ruins.',
    axes: [
      ['Refractive index', 1.1, 2.5, 0.01, 1.33, ''],
      ['Sky brightness', 0, 8, 0.1, 3.2, '×'],
      ['Light from below', 0, 2, 0.05, 0.65, '×'],
    ],
  },
  resolution: {
    title: 'Render resolution',
    group: 'Image quality',
    terms: [268, 287],
    signal: 'Source · 6× zoom',
    question: 'Which details collapse first when the GPU renders fewer pixels?',
    tryIt:
      'Halve Linear scale to render about a quarter as many pixels. Follow the blade in Isolate. Each outlined square is one source texel. Toggle Bilinear filter in Scene to see how those same samples blend.',
    method:
      'Three.js draws into a scaled color and depth target. A full-size pass samples its color texture. Isolate magnifies the central region six times and reads exact texels before reconstruction. Scale is manual here. The extra comparison pass prevents a direct estimate of performance savings.',
    axes: [
      ['Linear scale', 0.05, 1, 0.01, 0.32, '×'],
      ['Bilinear filter', 0, 1, 1, 1, ''],
      ['Field of view', 24, 72, 1, 39, '°'],
    ],
  },
} satisfies Record<string, Experiment>
export const surfaceShaders: Record<keyof typeof surfacePasses, string> = {
  metal: /* glsl */ `
 before=texture2D(reference,v).rgb;
 signal=displayRGB(texture2D(indirect,v).rgb);
 `,
  sunlight: /* glsl */ `
 before=texture2D(reference,v).rgb;
 signal=displayRGB(color-before);
 `,
  cel: /* glsl */ `
 vec3 albedo=texture2D(reference,v).rgb;
 vec3 n=mat3(world)*normalAt(v,pos);
 float angle=radians(p.z);
 float light=dot(n,normalize(vec3(sin(angle),.75,cos(angle))));
 float ramp=clamp(light*.65+.38-p.y,0.,.9999);
 float band=floor(ramp*p.x)/(p.x-1.);
 vec3 shade=vec3(.12,.17,.34),sunny=vec3(1.48,1.24,.94);
 signal=albedo;
 if(texture2D(depthMap,v).r<1.){
   before=albedo*mix(shade,sunny,ramp);
   color=albedo*mix(shade,sunny,band);
 }
 `,
  edges: /* glsl */ `
 vec2 dx=vec2(pixel.x*p.x,0.),dy=vec2(0.,pixel.y*p.x);
 float h=max(abs(locate(v+dx).z+z),abs(locate(v-dx).z+z));
 float vertical=max(abs(locate(v+dy).z+z),abs(locate(v-dy).z+z));
 signal=vec3(smoothstep(p.y,p.y*1.25,max(h,vertical)/z));
 color=mix(color,vec3(.008,.003,.022),signal*p.z);
 `,
  rim: /* glsl */ `
 float facing=clamp(dot(normalAt(v,pos),normalize(-pos)),0.,1.);
 float fresnel=pow(1.-facing,p.x);
 signal=vec3(smoothstep(p.y,p.y+.13,fresnel));
 color+=signal*vec3(.04,.67,1.)*p.z;
 `,
  fresnel: /* glsl */ `
 vec3 radial=pos-vec3(0.,0.,-${probeDepth});
 float radius=${probeDepth * fresnelRadius}*unproject[1][1];
 if(abs(length(radial)-radius)<.001){
   vec3 normal=normalize(radial);
   vec3 eye=normalize(-pos);
   float cosine=clamp(dot(normal,eye),0.,1.);
   float f0=pow((p.x-1.)/(p.x+1.),2.);
   float fraction=f0+(1.-f0)*pow(1.-cosine,5.);
   vec3 ray=mat3(world)*reflect(-eye,normal);
   vec3 sky=vec3(.74,.87,1.)*(.65+.35*ray.y)*p.y;
   vec3 below=vec3(.012,.13,.28)*p.z;
   before=mix(below,sky,f0);
   color=mix(below,sky,fraction);
   signal=vec3(fraction);
 }
 `,
  resolution: /* glsl */ `
 before=texture2D(reference,v).rgb;
 vec2 source=(.5+(v-.5)/6.)*vec2(textureSize(lit,0));
 vec2 grid=fract(source);
 vec2 line=smoothstep(vec2(0.),fwidth(source),min(grid,1.-grid));
 vec3 sampleColor=texelFetch(lit,ivec2(source),0).rgb;
 signal=displayRGB(sampleColor)*mix(.18,1.,line.x*line.y);
 `,
}
