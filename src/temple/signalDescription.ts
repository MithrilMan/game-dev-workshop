import type { Setup } from './experiments'

// Explain the isolated signal from its inputs. No framebuffer readback or per-frame announcements.
export function signalDescription({ key, view, knobs: [a, b, c] }: Setup) {
  if (view !== 'Isolate') return
  switch (key) {
    case 'focus':
      return b === 0
        ? 'The whole map is black because the blur is off. Moving focus alone won’t change the picture.'
        : 'Dark means little or no blur. Teal marks surfaces closer than ' + a + ' m and orange marks those farther away. The colors get brighter as the blur grows and reach full brightness before the largest blur.'
    case 'sunlight':
      return a === 0
        ? 'With Sun power at zero, both pictures are identical. The difference is black even if the sky is bright.'
        : 'You’re looking at the light added by the sun. Choose Scene to bring back the sky fill and the glow of the jewel.'
    case 'prepass':
      return 'Amber marks a pixel where a line disappeared. Where two lines crossed, a surviving line can hide the loss of the other.'
    case 'edges':
      return (
        'White marks the strongest lines. Ink starts to appear when a neighbor ' +
        a +
        (a === 1 ? ' pixel' : ' pixels') +
        ' away differs in depth by more than ' +
        Number((b * 100).toFixed(1)) +
        '%. Ink opacity only affects the colored picture.'
      )
    case 'depth':
      return 'Near surfaces look dark and far surfaces look pale. Display exponent has no effect here. Try moving the near plane, then watch the sword and the stone in front of it.'
    case 'customDepth':
      return 'Blue means the two surfaces agree. Orange marks a gap behind the foreground. Black means the selected pass saw nothing here. The slice and tint only affect Scene and Compare.'
    case 'bokeh': {
      const row = (depth: number) =>
        b * Math.abs(1 / depth - 1 / a) <= 1
          ? 'dots'
          : c + '-sided lights' + (c === 3 ? (depth < a ? ' pointing right' : ' pointing left') : '')
      return 'Upper row at 12 m shows ' + row(12) + '. Lower row at 4 m shows ' + row(4) + '.'
    }
    case 'bloom':
      return a === 0
        ? 'Every lit pixel can contribute. Raise Threshold to leave the darker surfaces out of the glow.'
        : 'Only the part of each color above ' +
            a +
            ' remains. Spread and Gain leave this source image unchanged.'
    case 'metal':
      return c === 0
        ? 'The guard has no panel light to reflect. The gem still emits its own light in the dark room.'
        : 'Panel light now reaches the guard. Increasing roughness spreads the panel reflections. The gem still emits its own light.'
    case 'occlusion':
      return b === 0
        ? 'Zero strength leaves the mask white, including the joint where the pedestal meets the paving.'
        : 'The pedestal and paving block more directions at their joint than on open ground. Darker seams mean less light. Only surfaces in camera depth contribute.'
    case 'sparks': {
      if (!a) return 'No births. The stream is empty, so wind cannot displace any sparks.'
      if (!c) return 'Still air. Sparks rise and swirl without extra sideways drift from wind.'
      const distance = Math.abs(b * c)
      return (
        'Wind adds ' +
        (c > 0 ? 'positive' : 'negative') +
        ' X drift. A newborn starts with zero drift. An older spark approaches ' +
        +distance.toFixed(3) +
        ' m of sideways drift over its lifetime.'
      )
    }
    case 'sight': {
      const distance = Math.hypot(a + 0.65, 2.48 - 2.85)
      const reach =
        distance >= b
          ? 'The previous survey center is outside current range. It is remembered, not visible now.'
          : 'The previous survey center is within range. A clear path at eye height is still required for current sight.'
      return (
        reach +
        ' White marks current sight, gray the fixed earlier survey alone, and black unexplored ground.'
      )
    }
  }
}
