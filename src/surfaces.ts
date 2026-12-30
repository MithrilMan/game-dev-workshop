export const surfaces: Record<number, { label: string; observation: string; method?: string }> = {
  33: {
    label: 'Roughness',
    observation: 'Turn the light. The gold remains gold while the reflected shapes soften.',
  },
  36: {
    label: 'Metalness',
    observation:
      'Look for a colored reflection replacing the diffuse body color. Intermediate values represent mixtures.',
  },
  37: {
    label: 'Roughness',
    observation: 'Compare how far the reflection spreads over the round head and the curved base.',
  },
  38: {
    label: 'Specular weight',
    observation:
      'Move the light across the dark ceramic. Follow the white glint as the dielectric reflection gains strength.',
  },
  53: {
    label: 'Anisotropy',
    observation: 'Use the small marks around the rim like a clock. Turn Light angle and follow the glow on the right through the center of the dial. What happens on the opposite side?',
    method: 'Both dials have the same shallow curve and the same painted rings. A single moving light shines on them against a soft blue fill. On the right, the Three.js material can spread the reflection more across the rings than along them. The shader models many tiny grooves together.',
  },
  54: {
    label: 'Clear coat',
    observation: 'Turn the light. Can you follow the outline of a white rectangle in the blue paint on both pieces?',
    method: 'Both pawns reflect the same room. Three.js gives the paint a roughness of 0.67 and the clear coat a roughness of 0.08. The slider changes the strength of the coat on the right. It has no units of thickness. The shader combines two reflections on one surface.',
  },
  55: {
    label: 'Iridescence',
    observation:
      'Look for a colored band around the right crown. Turn the light to see a different part of the curved film catch the bright room.',
    method:
      'The left pawn has bare lacquer. The right blends in a 390 nm film. Reflections from the two boundaries interfere, favoring different wavelengths at different angles. The shader approximates the resulting color in RGB.',
  },
  56: { label: 'Sheen', observation: 'The raised rim picks up a soft pink response from simulated fibers.' },
  57: {
    label: 'Film thickness',
    method:
      'Both pawns have the same coating material and share the rotating lights. The left film stays at 100 nm. Thickness changes the path through the film, shifting the wavelengths that reinforce one another. This is a thin-film approximation.',
    observation: 'Compare interference colors as the film grows from 100 to 900 nanometers.',
  },
  58: {
    label: 'Emission',
    observation:
      'The shadow side brightens even as you rotate the lamp away. This sample does not simulate bounced light.',
  },
  249: {
    label: 'Metalness',
    observation: 'Follow the shift from a painted diffuse response to a colored reflection.',
  },
}
