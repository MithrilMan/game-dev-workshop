type Axis = [label: string, min: number, max: number, start: number, unit: string]
type Sample = { labels: [string, string]; axes: Axis[]; note: string }
const lamp: Axis = ['Light angle', -80, 80, 48, '°']
const rough: Axis = ['Roughness', 10, 95, 29, '%']
export const samples: Partial<Record<number, Sample>> = {
  33: {
    labels: ['Opaque paint', 'Metalness mix'],
    axes: [['Metalness', 0, 100, 100, '%'], lamp, rough],
    note: 'Both badges use the same gold RGB values. Metalness changes the response across the whole right badge, including the decoration.',
  },
  35: {
    labels: ['Unlit base color', 'Lit enamel'],
    axes: [['Paint hue', 0, 360, 202, '°'], lamp, ['Baked shadow', 0, 100, 0, '%']],
    note: 'Rings mark the same point. Readings are display colors in sRGB. Baked shadow deliberately stains the map to simulate a capture mistake.',
  },
  37: {
    labels: ['Polished · 14%', 'Adjustable'],
    axes: [['Roughness', 10, 95, 58, '%'], lamp],
    note: 'Both badges are metallic. Rectangular studio lights stay fixed as the directional light moves.',
  },
  39: {
    labels: ['Smooth dome', 'Normal map'],
    axes: [['Normal strength', 0, 100, 80, '%'], lamp, ['View tilt', 0, 70, 12, '°']],
    note: 'A generated tangent-space normal map changes lighting on the right. Both meshes have the same curved profile.',
  },
  54: {
    labels: ['Bare paint', 'Clear coat'],
    axes: [
      ['Clear coat', 0, 100, 100, '%'],
      ['Light angle', -80, 80, -36, '°'],
      ['Base roughness', 10, 95, 68, '%'],
    ],
    note: 'The top layer has fixed 10% roughness. Base roughness affects both samples.',
  },
}
