import { lesson } from './curriculum'
export const materials = [
  lesson(
    33,
    'Why does the same gold color look like plastic or metal?',
    'Imagine a compass badge on a leather pack. Sunlight hits the paint, some reflects from its surface and some enters, scatters and leaves tinted by pigment. Bare brass returns colored light mainly through reflection at its surface. Turning up the brightness of yellow paint cannot reproduce that change.',
    'In the metallic workflow the shader uses the same RGB input differently at the two endpoints. On the left it feeds the body color under a largely neutral reflection. At full metal on the right it tints the reflection and the diffuse contribution drops away. Use the intermediate values to inspect the transition. A uniform half-metal is rarely a sensible description of an intact finish. Check a worn edge where one texel might really cover both paint and exposed brass.',
    [
      ['Paint', [0, 48, 29]],
      ['Bare metal', [100, 48, 29]],
      ['Broad light response', [100, 48, 70]],
    ],
    [
      'You paint over the entire brass badge. Which material should the covered pixels describe?',
      'The opaque paint',
      'The brass underneath',
      'The first opaque layer controls the response. A scratch through it can expose a different material, even on one continuous mesh.',
    ],
    'Look for the difference between conductors and insulators, then trace how base color changes roles.',
  ),
  lesson(
    35,
    'Is that blue patch dark paint, or is it just facing away from the lamp?',
    'Take the same compass into two rooms. The enamel keeps its pigment, yet a screenshot gives you two different pixel colors. Diffuse albedo describes the fraction of incident light the paint returns by diffuse reflection, represented here with three color channels. Illumination, surface orientation and the glossy reflection also affect the final pixel. None belongs in the paint swatch.',
    'The left view displays the authored sRGB map without lighting. The shader decodes those colors for lighting in linear space. A stored channel near 128 out of 255 becomes about 0.216 in linear space, not 0.5. The right view includes lights, surface curvature and reflections. A metal uses its base color to tint specular reflection, so this experiment deliberately keeps the face nonmetallic.',
    [
      ['Light left', [202, -64, 0]],
      ['Light right', [202, 64, 0]],
      ['Painted shadow', [202, 64, 100]],
    ],
    [
      'A dark crescent stays on the left when the lamp crosses the badge. What should you inspect first?',
      'The unlit color map',
      'The size of the light',
      'If the crescent survives in the unlit view, it is in the texture. Remove captured lighting from a relightable asset. Keep real pigment variation, such as a painted stripe or stain.',
    ],
    'Compare Base Color with Metallic. Notice how the capture guidance separates pigment from surface glare.',
  ),
  lesson(
    37,
    'Does a blurred reflection mean the brass stopped being metal?',
    'Two brass badges can reflect the same room and show very different highlights. A pixel covers many microscopic surface orientations. When these align, the lamp occupies a tight group of reflected directions. As their spread increases, more points on the curved badge can reflect some of the lamp toward the eye.',
    'Read the width of the bright strip before judging its peak. A wider lobe often has a lower peak, but its height depends on lighting and display clipping too. The metal input and the painted pattern stay fixed here. For a worn prop, put variation in the roughness map where handling has polished the surface. Darkening the base map would also change the tint of the metal.',
    [
      ['Both polished', [14, 42]],
      ['Satin finish', [46, 42]],
      ['Very rough', [88, 42]],
    ],
    [
      'The highlight has spread, but the gold tint remains. Which edit best explains that?',
      'Increase roughness',
      'Reduce metalness to zero',
      'A rough conductor still colors its reflection. Switching to a dielectric also brings back diffuse body color and changes the reflected tint.',
    ],
    'Compare the smooth and rough examples with a fixed metallic value.',
  ),
  lesson(
    39,
    'Can a stamped sun catch light without cutting into the badge?',
    'The surface normal is the direction a shader uses to decide how light strikes a point and where a reflection belongs. This badge stores a field of small directions in a texture. Red and green describe sideways tilt in the local texture frame. Blue points out of the surface. The lighting calculation uses the resulting direction instead of the original smooth one.',
    'The two badges have identical vertices. As the light moves, a ridge brightens on one side and darkens on the other. Turn the badge toward its edge. No tooth of the sun interrupts the outline and the ridge cannot hide anything behind it. Model a chipped rim with geometry. Reserve the normal map for fine engraving and sample it as data without sRGB decoding.',
    [
      ['Smooth', [0, -50, 0]],
      ['Stamped', [85, -50, 0]],
      ['Grazing view', [85, -50, 68]],
    ],
    [
      'Which detail would still need geometry in a close silhouette shot?',
      'A missing piece of the rim',
      'A shallow engraved line on the face',
      'Changing the shading direction does not move the boundary or cut a hole. Even a very strong normal cannot make a missing piece.',
    ],
    'Follow the tangent frame construction to see how a sampled normal becomes a lighting direction.',
  ),
  lesson(
    54,
    'How can rough paint carry a sharp white reflection?',
    'Look at a varnished sign from an angle. Light can reflect from the smooth air-to-varnish interface before it ever reaches the pigment. Light that passes through meets the rougher base. Those two boundaries explain why a narrow moving streak can coexist with a broad, colored response.',
    'Change the roughness of the base on both sides. The clear layer on the right still has its own fixed roughness of 0.10. A layered model attenuates the base as more light reflects from the coat. Simply adding white streaks to the texture locks them to the artwork. This shader models a thin dielectric layer, without simulating the thickness of a deep transparent casting.',
    [
      ['Bare paint', [0, -36, 68]],
      ['Varnished', [100, -36, 68]],
      ['Smooth base', [100, -36, 19]],
    ],
    [
      'How would you keep a wide base highlight under a sharp moving glint?',
      'Add a smooth clear layer',
      'Make the whole base smoother',
      'Smoothing the single base narrows its own reflection. A second interface lets the two widths coexist and move together under the same lamp.',
    ],
    'Find the separate controls for clear coat weight and coat roughness.',
  ),
]
