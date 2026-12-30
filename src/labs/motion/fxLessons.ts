import type { Lesson } from '../contract'
import { exercise as lab, pct } from './axes'
export const fx: Record<number, Lesson> = {
  163: {
    controls: [
      ['Throw frame', 0, 20, 7, ''],
      ['Wind-up', 0, 90, 58, '°'],
    ],
    cycle: { axis: 0, milliseconds: 2000, once: true },
    observation: 'Press Play to start at frame 0. Watch the ball before the arm swings forward. After release, try changing Wind-up while the ball is in the air.',
    method: 'We play the throw slowly, ten frames per second. Wind-up adds up to 90 degrees to the turn of the upper arm at frame 8. Both versions use the same release pose at 13 and the same curved flight to the target. We set that path by hand so the speed of the arm can change without affecting the ball in flight.',
  },
  164: lab(
    ['Elapsed', 0, 1000, 620, ' ms'],
    ['Player position', 0, 230, 102, ' cm'],
    'Move the center of the player past 148 cm to escape the red boundary. The inner ring approaches it over one second. Check who is inside when the two meet.',
    'A circular range test uses the player center. The timing ring renders a countdown to one damage instant. Character radius and network delay are omitted.',
  ),
  165: lab(
    ['Strike frame', -2, 2, 0, ''],
    pct('Graphic emphasis', 68),
    'Step to contact at frame zero. Adjust the black burst at the point of contact and compare the frames immediately before and after the strike.',
    'The contact frame replaces the palette and draws a directional graphic for one frame only. Manual stepping avoids a looping flash.',
  ),
  166: {
    controls: [['Target height', -100, 100, 80, ' cm'], pct('Arc jitter', 0)],
    cycle: { axis: 0, milliseconds: 3800, once: true },
    observation:
      'Press Play to raise the lift. Watch where the beam meets the gold socket. Increase Arc jitter to bend the beam away from the straight line of gold dots.',
    method:
      'We connect 25 points with 24 short cylinders. Each interior point can move up or down and in depth. Its offset shrinks toward the ends. The same pattern repeats so you can compare lengths. Play takes the lift from one meter below the middle of the rail to one meter above it. This drawing has no collision detection or electrical simulation.',
  },
  167: lab(
    ['Samples', 3, 29, 8, ''],
    ['Sweep', 30, 156, 122, '°'],
    'Follow the crossbars between the two rails. Wider sweeps expose the straight shortcuts between sparse sword samples.',
    'Each sample records the inner and outer blade positions. Two triangles connect neighboring pairs and the older colors fade. This trajectory stores no interruptions.',
  ),
  169: lab(
    pct('Particle age', 54),
    ['Cells skipped', 0, 10, 1, ''],
    'Follow the gold frame on the atlas and compare the enlarged sprite on the right. Starting at a later cell changes the pose at the same age.',
    'A generated 4 × 3 texture stores twelve stages of a burst. Age picks an integer cell in the remaining sequence. UVs select it without interpolating between frames.',
  ),
  170: {
    controls: [pct('Cutoff', 47), ['Rim width', 1, 22, 6, ' pts']],
    cycle: { axis: 0, milliseconds: 5700, once: true },
    observation: 'Take Cutoff to zero and press Play. Watch the hem of the curtain. What part of the window can you see before you get a glimpse of the moon?',
    method: 'The left curtain shows a mask drawn in the coordinates of the fabric. It gets brighter toward the top, with a little noise to break up the edge. For each visible patch of the right curtain the shader checks this value. Below Cutoff it skips drawing the cloth. Rim width sets how many percentage points above Cutoff get a fiery color. At zero the whole curtain keeps its original colors. The rod and night scene use separate materials.',
  },
  173: lab(
    ['Births per second', 5, 145, 90, ''],
    ['Lifetime', 200, 1900, 1900, ' ms'],
    'The game draws the sparks on the left. The cutaway on the right marks every spark below the floor with a blue diamond. Shorten its life until the last diamond disappears.',
    'JavaScript calculates the position of each living spark from its age, launch speed and gravity at one instant. The game view skips sparks below the floor. The cutaway draws all of them. Neither the stonework nor the blue grid stops a spark.',
  ),
  174: lab(
    pct('Restitution', 71),
    pct('Friction', 24),
    'At the gold pin, lower restitution to shorten the upward arrow. Raise friction to shorten the red arrow along the floor. The cyan arc follows these two speeds.',
    'A ballistic point hits a flat plane. A single contact impulse reverses and scales normal speed, while a separate factor damps the tangent. Only airborne travel is drawn. At zero restitution the point may still slide.',
  ),
}
