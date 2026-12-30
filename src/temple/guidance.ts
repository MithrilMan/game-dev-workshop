import type { View } from './experiments'

type Guidance = {
  question: string
  tryIt: string
  view?: View
  camera?: [number, number, number, number]
  knobs?: [number, number, number]
}

// The same pass can answer different questions. Isolate the relevant variable
// on entry and reset, while letting a shared setup override the starting point.
export const guidance: Partial<Record<number, Guidance>> = {
  5: {
    question: 'Where does your eye land when the corners lose contrast?',
    tryIt:
      'Look at the foliage first, then the sword. Slide Darkening to zero and back. The center stays bright as the competing shapes fade. This is one way of guiding attention, and it only favors subjects near the center.',
    view: 'Compare',
  },
  7: {
    question: 'How much shading can you discard and still read a shape?',
    tryIt:
      'Look at the sphere. Start with two bands and sweep Light angle. The right side describes the same volume with two flat tones. More bands bring back the gradual turn. This is one stylization choice among many.',
    knobs: [2, 0, -47],
  },
  8: {
    question: 'Where does the edge on the orange ball come from?',
    tryIt:
      'Choose Two tones. Drag Light angle until the dark patch crosses the ball. Now try Isolate. If someone had painted that patch onto the ball, you would still see it here.',
    knobs: [2, 0, 80],
    view: 'Scene',
  },
  9: {
    question: 'Can the shadow tint give a cartoon its palette?',
    tryIt:
      'Move Light angle until the sphere has both a warm and a cool side. Shift the threshold to trade one color for the other. In Isolate the copper surface is a single color. The two-tone look comes from shading.',
    knobs: [2, 0.12, 45],
  },
  10: {
    question: 'What happens as a surface crosses a ramp threshold?',
    tryIt:
      'Hold Light angle still. Move Threshold shift slowly and follow the steps on the sphere. One side changes continuously while the other jumps between a few colors. Reduce Bands to two to find the single boundary.',
    knobs: [5, 0, 45],
  },
  13: {
    question: 'Can the material draw a line inside its own silhouette?',
    tryIt:
      'Look for the thin cyan curve inside the sphere. Lower Cutoff to widen it. In Isolate the white band follows grazing surfaces, even where the surface has no abrupt depth break. This is an artistic angle mask.',
    knobs: [1, 0.53, 2],
  },
  15: {
    question: 'Which edges can a depth detector miss?',
    tryIt:
      'Choose Isolate and compare the blade silhouette with the color changes on a flat stone face. Lower Relative threshold. Smaller depth changes turn white too. Changing Ink opacity affects the drawing in Scene, leaving detection unchanged.',
    view: 'Isolate',
  },
  16: {
    question: 'Where does the ink land on a narrow blade?',
    tryIt:
      'Start with the thin outline. In Isolate, look for a black strip between the white lines on the blade. Raise Sample spacing to 5 px. Now set Ink opacity to zero. Why do the lines disappear in Scene while they stay white in Isolate?',
    view: 'Scene',
    knobs: [1, 0.05, 1],
  },
  35: {
    question: 'What color is left when you remove the lighting?',
    tryIt:
      'Start in Scene and move Light angle across the steps. Now choose Isolate and repeat. The bands vanish and the painted color stays put. On metals the stored base color has a different role from diffuse albedo.',
    view: 'Scene',
  },
  36: {
    question: 'Can the same orange base color read as paint or copper?',
    tryIt:
      'Set Metalness to one and watch the sphere. Drop it to zero without changing Roughness. The bright reflection loses its copper tint and a broad orange body appears. The endpoints represent exposed metal and insulating paint.',
    knobs: [0, 0.19, 0.72],
  },
  37: {
    question: 'Where did the sharp reflections of the light panels go?',
    tryIt:
      'Keep Metalness at one. Drag Roughness down and back up while watching the panels reflected on the sphere. Their outlines spread into a wider, softer patch. Check the same change along the blade.',
    knobs: [1, 0.62, 0.9],
  },
  112: {
    question: 'Where does the stone meet the floor?',
    tryIt:
      'Choose Isolate. Dark areas show where the effect removes the most light. Change Sample radius to see how far the band reaches. At zero Strength the mask turns completely white.',
    view: 'Scene',
  },
  115: {
    question: 'What lights a step that the sun cannot reach?',
    tryIt:
      'Sun power starts at zero. Turn Sky fill down until only the gem and background remain. Raise it and compare upward faces with vertical stone. Isolate shows direct sun only, so it stays black until you restore Sun power. The sky fill ignores shelter.',
    knobs: [0, 1.8, -32],
    view: 'Scene',
  },
  117: {
    question: 'Which faces receive sunlight directly?',
    tryIt:
      'Orbit above the steps and turn Sun azimuth. The sky-only side has no moving cast shadow. Choose Isolate to see only the sunlight that reaches the stone. At zero Sun power this goes black.',
    view: 'Compare',
  },
  124: {
    question: 'Can a room outside the scene appear in the blade?',
    tryIt:
      'Look for rectangular lights reflected on the sphere and sword in Isolate. Turn Environment down to zero. The room disappears but the gem still emits light. Restore it and increase Roughness to blur the reflected panels.',
    view: 'Isolate',
    knobs: [1, 0.08, 1.2],
  },
  133: {
    question: 'What does the camera know about the gap below a step?',
    tryIt:
      'Choose Depth to see the surfaces available to the estimator. In Isolate, lower Samples to four. Look for grain under the step. Orbit until a blocker leaves the frame. Only visible surfaces can contribute.',
    knobs: [0.85, 2.4, 8],
    view: 'Isolate',
  },
  140: {
    question: 'What does the sun see before it casts a shadow?',
    tryIt:
      'Open Light map. Bright shapes are nearer the sun. Lower Map level to see the square texels, then return to Scene and follow the steps in the shadow edges. Turn Sun azimuth and compare both views again.',
    knobs: [42, 8, 0],
  },
  142: {
    question: 'Can filtering smooth a shadow without moving the blocker?',
    tryIt:
      'Follow the blade’s shadow across the bronze marks. Raise Filter radius without moving the sun. The edge spreads and the thin tip fades. In Isolate, white marks blocked sunlight. At wide radii the sparse samples can also make flat surfaces look grainy.',
    view: 'Scene',
    knobs: [42, 8, 0],
  },
  180: {
    question: 'Which pixels move when the sampling coordinates change?',
    tryIt:
      'Trace a pillar in Compare. Raise Displacement, then widen the band. In Isolate the two colors mark opposite offsets across the ring. Switch to Wireframe to see that the underlying lines are still straight.',
    view: 'Compare',
  },
  205: {
    question: 'Can you still pick out individual pines beyond the sword?',
    tryIt:
      'Look past the red ribbon to the trees on the left. Pick Isolate to see how much light reaches you directly from each surface. Pale means more gets through. With Falloff at zero, Layer height has no effect.',
    knobs: [0.025, 1.2, 0],
    camera: [-14, 3, 6.1, 1.9],
    view: 'Scene',
  },
  214: {
    question: 'How quickly does the air clear with height?',
    tryIt:
      'Set Falloff to zero to fill the whole scene evenly. At 0.7 per meter, density roughly halves with every meter above the layer. Follow the top and bottom of one pillar as you steepen the gradient.',
    knobs: [0.18, 1.2, 0.7],
  },
  227: {
    question: 'Why does a straight pillar bow near the frame edge?',
    tryIt:
      'With Fringe at zero, change Curvature through both signs. The grid in Isolate bows in opposite directions. Compare the same bend on the outer pillars. Overscan trades the missing borders for a narrower view.',
    knobs: [-0.36, 0, 1.06],
  },
  228: {
    question: 'Why does a white line develop red and blue borders?',
    tryIt:
      'In Isolate, set Fringe to zero. Then raise it slowly with Curvature at zero. Follow a vertical line on the right. Look for its red edge toward the center. In Scene, check the stone against the leaves.',
    view: 'Isolate',
    knobs: [0, 0.045, 1.06],
  },
  233: {
    question: 'Could this courtyard belong to a memory?',
    tryIt: 'Start with Neutral grade. Choose Muted palette, then move Warmth to −0.5. Watch the grip of the sword and the white blocks around it. Which changes could a painter make without moving a single shadow?',
    knobs: [-0.65, 0.68, 1.23],
    view: 'Scene',
  },
  235: {
    question: 'What does one stop of exposure buy you?',
    tryIt:
      'Increase Exposure from zero to one. The input doubles before display mapping. Look for extra detail in the shadows, then check Isolate for bright channels that would clip. Both sides use the same exposure.',
    knobs: [0, 5, 1],
  },
  236: {
    question: 'Can a pixel be brighter than display white?',
    tryIt:
      'Look for detail in the bright steps on the mapped side. At zero Exposure, inspect the gem in Isolate. Color marks channels reaching one or more. Check the HDR indicator. With an LDR target, values above one have already been lost.',
    knobs: [1, 5, 1],
    view: 'Compare',
  },
  241: {
    question: 'What happens to pale stone under a warmer balance?',
    tryIt:
      'Keep Saturation and Contrast at one. Slide Warmth through zero and watch the steps shift between blue and amber. This simplified red and blue gain adjustment also tints the rest of the image.',
    knobs: [0.55, 1, 1],
    view: 'Compare',
  },
  244: {
    question: 'Where does the red pennant end?',
    tryIt:
      'In Compare, move the divider back and forth across the pennant. In Grayscale, raise Contrast and see which edges you can recover. This is a visual check. It cannot certify the readability of an interface.',
    knobs: [0, 0, 1],
    view: 'Compare',
  },
  249: {
    question: 'Why does the highlight move over a fixed material?',
    tryIt:
      'Orbit the blade with low Roughness. The highlight travels even though the material stays the same. In Isolate, increase Roughness to spread the reflected room across more directions. This view removes the direct light.',
    knobs: [1, 0.11, 1],
    view: 'Scene',
  },
  287: {
    question: 'What image exists before it reaches the screen?',
    tryIt:
      'Each outlined square in Isolate is one texel of the offscreen color target. Lower Linear scale and watch the source dimensions shrink. Toggle Bilinear filter. Only the reconstruction in Scene changes.',
    view: 'Isolate',
    knobs: [0.2, 0, 39],
  },
}
