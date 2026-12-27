import type { Experiment } from './experiments'
export const surfacePasses = {
  metal: {
    title: 'Metal and roughness',
    group: 'Materials',
    terms: [33, 36, 37, 249, 124],
    signal: 'Reflected room light',
    question: 'Can the gilded guard look like matte yellow paint?',
    tryIt:
      'Set metalness to zero and increase roughness. Orbit to check the highlight. Isolate removes direct and hemisphere light to reveal the contribution from the environment, including indirect diffuse light.',
    method:
      'Three.js evaluates its physically based material on the blade and gold fittings. A prefiltered indoor environment supplies indirect lighting. Compare shows the original glTF materials and environment on the left. The room is a lighting reference, not a capture of these ruins.',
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
      'Set the sun to zero and inspect the foliage. Then raise the sun and turn it around the pillars. Compare keeps the hemisphere and reflected room light on the left.',
    method:
      'A warm directional light casts a shadow map. A separate hemisphere light interpolates sky and ground colors by orientation. Isolate subtracts the fill-only render in linear space. This cheap ambient approximation cannot trace a bounced ray.',
    axes: [
      ['Sun power', 0, 7, 0.1, 3.8, ''],
      ['Sky fill', 0, 3, 0.05, 0.38, ''],
      ['Sun azimuth', -125, 125, 1, -32, '°'],
    ],
    camera: [-12, 9, 8.5, 1.9],
  },
  cel: {
    title: 'Cel shading',
    group: 'Style',
    terms: [7, 8, 9, 10, 35],
    signal: 'Unlit base color',
    question: 'What makes a stone pillar look painted in flat bands?',
    tryIt:
      'Compare the original lighting with a stepped diffuse ramp. Sweep the light direction and count the bands. Isolate shows only the vertex colors multiplied by each material’s base color.',
    method:
      'A second pass draws unlit color. Reconstructed view normals feed a directional lighting ramp whose output is quantized to a small palette. Shifting the threshold moves the boundary. This deliberately discards specular reflections, cast shadows and emissive light.',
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
      'Raise the threshold to keep only large depth jumps, then widen the sample spacing. Check where the red pennant crosses the pale stone. A change in paint alone will not draw a line.',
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
    terms: [13, 90, 116],
    signal: 'Grazing angle',
    question: 'Why does a luminous rim follow the camera?',
    tryIt:
      'Orbit the sword. Lower the exponent until the edge glow floods the flat faces. Adjust the cutoff to reduce the glow to a contour.',
    method:
      'A powered one-minus-cosine term uses the view ray and reconstructed surface normal. Thresholding it produces a Fresnel-style inner line. This artistic term does not model physical reflectance or test visibility to a backlight.',
    axes: [
      ['Exponent', 0.25, 8, 0.05, 2, ''],
      ['Cutoff', 0, 0.95, 0.01, 0.21, ''],
      ['Rim strength', 0, 4, 0.05, 1.4, '×'],
    ],
    camera: [14, 8, 4.7, 2.1],
  },
  resolution: {
    title: 'Render resolution',
    group: 'Image quality',
    terms: [268, 287],
    signal: 'Source pixel grid',
    question: 'Which details collapse first when the GPU renders fewer pixels?',
    tryIt:
      'Reduce the internal scale. Compare the tassel and leaves with the full-size reference. Switch from nearest to bilinear reconstruction and inspect the actual source grid.',
    method:
      'Three.js redraws the same view to a smaller color and depth target. A full-size pass samples that color texture. This is the resolution change a frame-time controller might request, set manually. The extra comparison pass means frame rate here cannot predict the savings.',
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
 float band=floor(clamp(light*.65+.38-p.y,0.,.9999)*p.x)/(p.x-1.);
 signal=albedo;
 color=albedo*mix(vec3(.12,.17,.34),vec3(1.48,1.24,.94),band);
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
  resolution: /* glsl */ `
 before=texture2D(reference,v).rgb;
 vec2 grid=fract(v*vec2(textureSize(lit,0)));
 vec2 line=smoothstep(vec2(0.),fwidth(v*vec2(textureSize(lit,0))),min(grid,1.-grid));
 signal=color*line.x*line.y;
 `,
}
