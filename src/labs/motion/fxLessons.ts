import type { Lesson } from '../contract'
import { exercise as lab, pct } from './axes'
export const fx: Record<number, Lesson> = {
  163: lab(
    ['Throw frame', 0, 20, 7, ''],
    ['Wind-up', 0, 90, 58, '°'],
    'Scrub toward frame 8. The hand moves away from the target before the throw. Remove the wind-up and compare the distance available for acceleration.',
    'A keyed throwing pose releases the ball on frame 13. The path after release is fixed for comparison. This illustrates timing and readability rather than calculating force.',
  ),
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
  166: lab(
    ['Target height', -100, 100, 43, ' cm'],
    pct('Arc jitter', 49),
    'Raise the receiver and increase jitter. The bright core bends while the ends remain attached to both sockets. At zero jitter its sampled length equals the straight gap.',
    'Seeded offsets taper to zero at the source and target. Nested tubes form the core and halo of this frozen discharge. There is no electrical simulation.',
  ),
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
  170: lab(
    pct('Cutoff', 47),
    ['Rim width', 1, 22, 6, '%'],
    'The left crystal shows the threshold field. Track a dark region into the right copy as the cutoff rises. A gold line hugs the last surviving area.',
    'A fragment shader discards low noise values and colors the surviving interval above the cutoff. The noise lives in object space. No shadow pass is involved.',
  ),
  173: lab(
    ['Births per second', 5, 145, 90, ''],
    ['Lifetime', 200, 1900, 1230, ' ms'],
    'Hold the rate constant and lengthen the life of each ember. Follow the change from white to gold to red with age. Some of the oldest embers fall below the floor while still alive.',
    'A CPU loop assigns each surviving particle a birth time and integrates gravity at fixed steps up to its current age. This snapshot illustrates workload without benchmarking it.',
  ),
  174: lab(
    pct('Restitution', 71),
    pct('Friction', 24),
    'At the gold pin, lower restitution to shorten the upward arrow. Raise friction to shorten the red arrow along the floor. The cyan arc follows these two speeds.',
    'A ballistic point hits a flat plane. A single contact impulse reverses and scales normal speed, while a separate factor damps the tangent. Only airborne travel is drawn. At zero restitution the point may still slide.',
  ),
}
