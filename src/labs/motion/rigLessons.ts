import type { Lesson } from '../contract'
import { exercise as lab, pct } from './axes'

export const rigs: Record<number, Lesson> = {
  147: lab(
    ['Shoulder', -36, 34, 24, '°'],
    ['Elbow', -55, 55, 32, '°'],
    'Both arms share the same elbow angle. Turn the right shoulder and follow the cyan dots. The forearm inherits that new direction before adding its own bend.',
    'Each Three.js group inherits its parent transform. The two dials expose one planar hinge each. White dots mark rest. Cyan dots extend the upper arm.',
  ),
  148: lab(
    ['Bend', 0, 102, 74, '°'],
    ['Blend half-span', 1, 12, 6, ' rings'],
    'Look at the gold region around the sleeve’s center. A wider blend shares the bend with more neighbors. The center stays evenly weighted. Bend the elbow to see it pinch.',
    'The CPU blends two transformed positions per vertex. Color shows the transition in bone weights. Dark seams mark every third mesh ring. This example uses a planar bend and linear skinning.',
  ),
  149: {
    controls: [pct('Smile', 76), pct('Blink', 28)],
    observation:
      'Set Smile to 50%. Press Play to close the eyes slowly. Check the height of the mouth corners before and after the blink.',
    method:
      'The left portrait stays still. On the right, Three.js moves matching vertices on the mouth, brows and lids toward their sculpted positions. The eyelids slide over flat eyes. Each feature responds to one weight here. At this scale one model unit represents 40 mm.',
    cycle: { axis: 1, milliseconds: 1900, once: true },
  },
  150: {
    controls: [['Bend', 0, 108, 88, '°'], pct('Correction', 82)],
    observation: 'Compare the white marks at the center of each sleeve. Try Play with Correction at 100%. When do the widths start to differ? Watch the two cuffs as well.',
    method: 'Both sleeves blend positions from two bones. On the right a Three.js morph target moves local points along the measuring line. The bend drives its weight. The marks measure one diameter of the cloth, so they can’t tell you the volume of the whole sleeve.',
    cycle: { axis: 0, milliseconds: 2800, once: true },
  },
  151: lab(
    pct('Jaw opening', 65),
    pct('Lip curl', 38),
    'Open the jaw on the right. Watch the chin and the middle of the lower lip. Then try lifting just one corner with Lip curl.',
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
    'Aim the white path between candidates. The gold step marks the leading foot. Favor left (negative) or right (positive) and watch the cyan selection jump between clips.',
    'The search minimizes the sum of squared, normalized turn and lead-foot errors over five authored candidates. Lower cost wins. A production database can contain many more pose features.',
  ),
  154: lab(
    ['Handle X', -50, 270, 95, ' cm'],
    ['Handle Y', -100, 110, 66, ' cm'],
    'Move the crosshair through the dotted reach limit. The elbow folds to meet nearby goals. At the far right the arm straightens and a red line marks the unreachable distance.',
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
  158: {
    controls: [pct('Run weight', 50), pct('Phase', 25)],
    cycle: { axis: 1, milliseconds: 2000 },
    observation:
      'Follow the turquoise thigh on each courier. At 25% of the stride it points forward. Press Play to watch all three, or move Phase to pause at a particular pose.',
    method:
      'The left courier walks and the right one runs in place. The middle one blends their joint angles. All three use a slow two-second stride for comparison. Each cycle has eight key poses per side. We adjust the height of the hips to keep the boots above the floor and add a short airborne interval for the run. The boots can still slide. The angles measure the turquoise thigh from vertical, positive toward the right.',
  },
  159: lab(
    ['After start', 0, 1600, 640, ' ms'],
    pct('Damping', 26),
    'Move time forward past the stop at 450 ms. The payload swings past the dotted vertical. The lower trail plots its position, with newer samples higher. Add damping and compare how quickly it stops swinging.',
    'A damped spring pulls a free mass toward a rest offset below the moving carrier. The strap can stretch. This is a fixed-step planar simulation.',
  ),
  160: lab(
    ['Wind', -100, 100, 72, '%'],
    ['Constraint passes', 1, 12, 4, ''],
    'The arrows mark the starting height of the dot on the hem. Turn off the wind to see how far it falls. One row is the original height of a square.',
    'Every setting starts with the same flat banner and runs 48 steps of damped Verlet integration. The pins stay put. Each pass corrects the lengths of horizontal, vertical and diagonal links. The percentage is the greatest excess over one link’s original length at the last step. Wind applies a sideways push and a ripple in depth. The model omits bending resistance and collisions.',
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
