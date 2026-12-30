import { dot, line, loop, oval, pic, rect, text, W } from './ink'

// Uniform sky, no interreflection. A sphere above a plane blocks a projected
// solid angle of pi * (radius / distance)^2 * cos(theta) at each floor point.
const radius = 25
const height = (lift: number) => radius + 50 * lift
const blocked = (lift: number, x = 0) => {
  const d = Math.hypot(x, height(lift))
  return ((radius / d) ** 2 * height(lift)) / d
}
const light = (lift: number) => Math.round(100 * (1 - blocked(lift))) + '%'

function floorView(lift: number) {
  // Convert the diffuse light fraction to the approximate display brightness of the floor.
  const stops = loop(49, (i) => {
    const v = 1 - (1 - blocked(lift, i * 3)) ** (1 / 2.2)
    return '<stop offset="' + i / 48 + '" stop-color="#131622" stop-opacity="' + v + '"/>'
  })
  return (
    '<defs><radialGradient id="ballFloor">' +
    stops +
    '</radialGradient>' +
    '<linearGradient id="ballSurface" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ffffff"/><stop offset="0.6" stop-color="#e4e0df"/><stop offset="1" stop-color="#868291"/></linearGradient></defs>' +
    rect(0, 0, 240, 140, '#a8bcd7', 0) +
    rect(0, 66, 240, 74, '#e5e0dc', 0) +
    loop(5, (i) => line(0, 73 + i * 16, 240, 73 + i * 16, '#c7c0bd', 0.7)) +
    loop(4, (i) => line(24 + 64 * i, 66, 24 + 64 * i, 140, '#c7c0bd', 0.7)) +
    oval(120, 105, 144, 36, 'url(#ballFloor)') +
    dot(120, 105 - height(lift), radius, 'url(#ballSurface)') +
    line(120, 121, 120, 110, '#1c2740', 1.8) +
    dot(120, 105, 3, '#ffb83d') +
    dot(120, 105, 3, '#22182e', 1) +
    rect(61, 119, 118, 19, '#19233c', 5) +
    text(120, 132, 'Point on floor', W, 11)
  )
}
function skyView(lift: number) {
  const sky = '#a6ecff',
    ball = '#33364f'
  return (
    dot(120, 56, 50, sky) +
    dot(120, 56, (50 * radius) / height(lift), ball) +
    dot(120, 56, 50, '#7883a2', 1) +
    dot(23, 42, 5, sky) +
    text(46, 46, 'Sky', W, 12) +
    dot(189, 42, 5, ball) +
    dot(189, 42, 5, '#9b9fb3', 1) +
    text(212, 46, 'Ball', W, 12) +
    text(120, 130, light(lift) + ' of sky light gets through', W, 12)
  )
}
export const ball = pic(
  'Lift the ball',
  'Looking up from the dot',
  'The dark disk shows the part of the sky the ball blocks. Watch the blue ring grow as you lift the ball. We give more weight to light from overhead and leave out light bouncing off the ball.',
  (right, lift) => (right ? skyView(lift) : floorView(lift)),
  'Gap',
  (lift) => +(lift * 50).toFixed(1) + ' cm · ' + light(lift) + ' light',
  50,
)
