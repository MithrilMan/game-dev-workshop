export const surfaces: Record<number, { label: string; observation: string }> = {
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
    observation: 'Watch the highlights stretch along a preferred direction on the brushed surface.',
  },
  54: {
    label: 'Clear coat',
    observation: 'Look for a sharp second reflection over the broad base highlight.',
  },
  55: { label: 'Iridescence', observation: 'Track the changes of hue around the rim as you move the light.' },
  56: { label: 'Sheen', observation: 'The raised rim picks up a soft pink response from simulated fibers.' },
  57: {
    label: 'Film thickness',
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
