import type { Lesson } from '../contract'
import { exercise as lab, pct } from './axes'

export const rigs: Record<number, Lesson> = {
  147: lab(
    ['Shoulder', -36, 34, 8, '°'],
    ['Elbow', -55, 55, 32, '°'],
    'Turn the shoulder. The forearm and tongs travel with it. Now turn just the elbow and watch which joint stays put.',
    'Each Three.js group inherits its parent transform. The two dials expose one planar hinge each. The pale dots mark the rest direction.',
  ),
  148: lab(
    ['Bend', 0, 102, 74, '°'],
    ['Blend span', 1, 12, 6, ' rings'],
    'Look at the gold region around the sleeve’s center. A wider blend shares the bend with more neighbors. Check how the cross section pinches.',
    'The CPU blends two transformed positions per vertex. Color shows the transition in bone weights. This example uses a planar bend and linear skinning.',
  ),
  149: lab(
    pct('Smile', 76),
    pct('Blink', 28),
    'Compare the neutral mask on the left with its twin. Mix the smile with a blink and follow the mouth corners and the eyelid rim separately.',
    'Corresponding lip and eyelid vertices interpolate between sculpted targets. The simplified controls affect separate regions and have no collision checks.',
  ),
  150: lab(
    ['Bend', 5, 108, 88, '°'],
    pct('Correction', 82),
    'Compare the two elbow silhouettes. Increase the bend before raising the correction. The wrist should stay fixed while the outer fold fills in.',
    'A pose-dependent radial offset restores part of the cross section lost during linear skinning. The offset is illustrative and does not guarantee constant volume.',
  ),
  151: lab(
    pct('Jaw opening', 65),
    pct('Lip curl', 38),
    'Open the jaw and inspect the lower lip and chin. Raise the corners independently. The mask on the left stays at rest.',
    'One control coordinates lower-face motion, while another reshapes the corners. The moving parts are a teaching rig with no speech model.',
  ),
  152: lab(
    ['Sample', 0, 20, 11, ' / 20'],
    ['Arm scale', 65, 135, 118, '%'],
    'The glowing dots track a reaching performer. Compare the end of the cyan arm with the gold marker on the right as proportions change.',
    'This synthetic marker take stores 21 poses. The target copies measured segment directions with different lengths. No real performer was recorded.',
  ),
  153: lab(
    ['Desired turn', -65, 65, 16, '°'],
    ['Lead foot bias', -100, 100, 30, '%'],
    'Aim the white path between candidates. Change the preference for the left or right foot and see the cyan selection switch discretely.',
    'The search minimizes normalized angle and lead-foot errors over five authored candidates. A production database can contain many more pose features.',
  ),
  154: lab(
    ['Handle X', -50, 270, 95, ' cm'],
    ['Handle Y', -100, 110, 66, ' cm'],
    'Move the crosshair. The elbow folds to meet nearby goals. At the far right the arm straightens and a red line marks the unreachable distance.',
    'An analytic two-link solver chooses one elbow branch and clamps reach to the triangle limits. It does not enforce mechanical joint stops.',
  ),
  155: lab(
    ['Reach', 40, 235, 184, ' cm'],
    pct('Hip freedom', 55),
    'Push the gold target away. Allow more movement at the hips and compare the remaining gap. Both feet must stay planted.',
    'A constrained search chooses a pelvis shift to reduce the hand error, then two-link solvers bend the arm and both legs. This miniature planar rig has no spine twist.',
  ),
  156: lab(
    ['Step height', 0, 62, 38, ' cm'],
    ['Slope', -24, 24, 12, '°'],
    'Lift the right tread and tilt it. Watch the sole follow its incline as the raised knee folds. The dots show the original foot level.',
    'The ankle target follows a known surface height and normal. A two-link knee solve keeps both segment lengths. The foot is in stance for this entire study.',
  ),
  157: lab(
    ['Travel angle', -60, 60, 37, '°'],
    pct('Counterturn', 80),
    'Turn the amber footprints away from the straight guide. The cyan aim arrow reveals how counterrotation in the torso preserves a target direction.',
    'This overhead pose rotates a hip frame and compensates at the spine. It shows orientation warping on one pose without foot locking.',
  ),
  158: lab(
    pct('Run weight', 62),
    ['Phase', 0, 90, 35, '%'],
    'The outer figures walk and run. Scrub the phase, then adjust the center figure between them. Check the arcs of the hands and feet.',
    'Local joint angles interpolate between two analytic cycles at the same phase. The demo has no ground solver, so a foot can slide even with aligned cycles.',
  ),
  159: lab(
    ['After start', 0, 1600, 640, ' ms'],
    pct('Damping', 26),
    'Move time forward past the stop at 450 ms. The payload overshoots its attachment. Add damping and compare how quickly it stops swinging.',
    'A damped spring pulls a free mass toward a rest offset below the moving carrier. The strap can stretch. This is a fixed-step planar simulation.',
  ),
  160: lab(
    ['Wind', -100, 100, 72, '%'],
    ['Constraint passes', 1, 12, 4, ''],
    'Follow the free corner of the pennant. The gold pins stay fixed when the wind reverses. Fewer solver passes allow the grid to stretch.',
    'A Verlet integration step advances gravity and gusts. Iterative structural and diagonal distance constraints hold the mesh together. Self-collision is omitted.',
  ),
  161: lab(
    ['Comb', -100, 100, 52, '%'],
    pct('Frizz', 23),
    'Look for the three golden guides. Bend them, then lift frizz to separate individual fibers without changing the guide paths.',
    'Each finer curve interpolates two neighboring guides and adds a seeded perturbation toward its tip. These are geometric strands without a hair lighting model.',
  ),
  162: lab(
    ['Strands per card', 3, 28, 14, ''],
    ['Turn', 0, 88, 24, '°'],
    'Compare one isolated card on the left with a lock made from several on the right. Turn the strips edge-on to expose their thin profile.',
    'A procedural alpha texture cuts individual fibers into bent rectangular strips. The silhouette depends on angle even when the texture contains many strands.',
  ),
}
