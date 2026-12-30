import { pic, loop, rect, solid, group, oval, star } from './ink'

function display(adjust: boolean, value: number) {
  const rim = adjust ? value : 0
  // The radial profile is mirrored about half the disk area. Keep position and diameter fixed.
  const key = adjust ? 'bokeh-adjustable' : 'bokeh-reference'
  const gradient =
    '<defs><radialGradient id="' +
    key +
    '">' +
    loop(9, (i) => {
      const f = i / 8,
        energy = 0.1 + 0.9 * ((1 - f * f) * (1 - rim) + f * f * rim)
      return '<stop offset="' + f + '" stop-color="#ffad46" stop-opacity="' + energy + '"/>'
    }) +
    '</radialGradient></defs>'
  const lamps = [
    [7, 39, 35],
    [59, 31, 24],
    [90, 55, 43],
    [150, 19, 43],
    [185, 53, 28],
    [222, 29, 39],
    [35, 75, 27],
    [235, 85, 24],
  ]
  const glass = group(
    132,
    96,
    oval(0, 20, 58, 8, '#1b0e26') +
      solid('M-50 11L-28 -20L-9 -34L23 -30L43 -7L48 17L-8 22Z', '#0a7d85') +
      solid('M-50 11L-28 -20L-19 9Z', '#80e4db') +
      solid('M-50 11L-8 22L-19 9Z', '#106575') +
      solid('M-28 -20L-9 -34L23 -30L5 -25Z', '#4abcbc') +
      solid('M-28 -20L5 -25L-19 9Z', '#22b8be') +
      solid('M-19 9L5 -25L26 7L-8 22Z', '#095468') +
      solid('M5 -25L23 -30L43 -7L26 7Z', '#94fff2') +
      solid('M26 7L43 -7L48 17L-8 22Z', '#2ab8b8') +
      solid('M26 7L-19 9L-8 22Z', '#0b3c58') +
      solid('M5 -25L-11 -2L-19 9L-9 -17Z', '#488ca0') +
      star(24, -28, 0.84, '#fcfff3'),
  )
  return (
    gradient +
    rect(0, 0, 240, 140, '#301736') +
    '<g style="isolation:isolate">' +
    lamps
      .map(
        ([x, y, r]) =>
          '<circle style="mix-blend-mode:screen" cx="' +
          x +
          '" cy="' +
          y +
          '" r="' +
          r +
          '" fill="url(#' +
          key +
          ')"/>',
      )
      .join('') +
    '</g>' +
    solid('M0 94L240 104V140H0Z', '#401f38') +
    oval(126, 115, 98, 15, '#65364a') +
    oval(128, 115, 78, 8, '#c27b58') +
    glass
  )
}

export const bokehRims = pic(
  'Soft edges',
  'Adjustable edges',
  'Follow the two overlapping lamps above the jewel. Move the light toward their rims. Can you still pick out each circle when you move it back toward the center?',
  display,
  'Rim emphasis',
  (p) => Math.round(p * 100) + '%',
  95,
)
