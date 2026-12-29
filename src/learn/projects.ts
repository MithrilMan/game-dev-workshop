import type { Checkpoint } from './curriculum'
type Project = { title: string; test: Checkpoint; solution: string; proof: string }
export const projects: Record<string, Project> = {
  'render-a-frame': {
    title: 'The invisible lamp',
    test: [
      'A parapet hides the bulb from the camera. Light still reaches the courtyard. What can be culled from the camera pass?',
      'The fully hidden bulb mesh',
      'The entire light contribution',
      'The sight line from camera to bulb differs from the path from bulb to floor. Keep the lamp in the light list for the visible floor.',
    ],
    solution:
      'Reject the hidden bulb mesh for this camera. Retain geometry that can cast a shadow in the lamp’s view. At the floor pixel, keep the nearest opaque depth, recover the position and read its normal and color. Add the unblocked lamp contribution. Validate any temporal history before blending, then map the bright paving into the display range.',
    proof:
      'Freeze the camera. Hiding only the bulb mesh should leave the pool of light intact. Switching off the light should remove that pool. Compare before tone mapping if the center clips to white.',
  },
  'light-a-scene': {
    title: 'The exit at dusk',
    test: [
      'The exit disappears when fog and lens effects are disabled. Which cue survives both changes?',
      'A wider aperture',
      'A sunlit threshold against a shaded wall',
      'A contrast in surface lighting survives a change in lens and clear air. Haze and focus can support a strong shape but may vanish at lower settings.',
    ],
    solution:
      'Aim a low sun across the threshold and let the frame cast a diagonal shadow inward. Bounce a little warm light from the inner wall so the opening reads as a space. Keep the contact band narrow. Focus on the far jamb and leave enough depth to read the next step.',
    proof:
      'Start with surface light alone. Reduce the shot to thumbnail size and locate the exit. Add haze and focus one at a time. If either makes the doorway harder to find, reduce it.',
  },
  'build-a-material': {
    title: 'The scratched shield',
    test: [
      'The lacquer scratches off to reveal wood. Which input must fall at the scratch?',
      'Clear coat',
      'Metalness',
      'Varnish and wood are both dielectrics. The scratch interrupts the top reflection. Bare brass elsewhere needs a separate metal mask.',
    ],
    solution:
      'Keep wood grain in the base map and broad roughness under the varnish. Mask the smooth coat away at the scratch. Put bare metal on the exposed studs and let their base color tint reflections. Use a normal map for fine grain and model the studs and broken rim where they interrupt the outline.',
    proof:
      'Turn the lamp. The narrow glint should break at the scratch while the grain continues underneath. In an unlit color view there should be no captured glint. Inspect the rim in silhouette to check the missing wood.',
  },
  'design-an-effect': {
    title: 'One second to dodge',
    test: [
      'The next warning begins at 1.4 seconds. Sparks start at impact and stay bright for 0.8 seconds. What overlaps the next cue?',
      'The final 0.4 seconds of sparks',
      'Nothing, emission stopped',
      'A particle can outlive its emitter. At 1.4 seconds this burst still has 0.4 seconds left. Read the next warning against the surviving sparks.',
    ],
    solution:
      'Show reach at zero and pull back the arm immediately. Reserve the final 0.2 seconds for the fast swing. Align the last blade sample and the contact flash at 1.0 seconds. End the ribbon there. Give the burst a 0.25 second lifetime and erode the remaining glow before 1.4 seconds.',
    proof:
      'Scrub just before, at and just after the hit. Check the boundary with a player on each side. Then play two attacks back to back with the sound off. The second boundary should be as readable as the first.',
  },
  'render-a-world': {
    title: 'The forest behind the keep',
    test: [
      'Most crowns are behind a solid wall. Which change can remove their geometry from this camera pass altogether?',
      'Instance the entire forest as one batch',
      'Cull fully hidden groups',
      'Instancing reduces submissions. If one tree keeps the combined bounds visible, a single large batch can still send the entire forest.',
    ],
    solution:
      'Build the wall from aligned bays. Divide the grove into spatial groups and instance compatible trees inside each. Reject groups hidden behind the wall, then select simpler meshes for distant survivors. Reserve local refinement for a large mesh such as the cliff that crosses several projected scales.',
    proof:
      'Replay the same camera track first behind the wall and then over it. Compare CPU submission time, visible groups, submitted triangles and GPU time separately. Reduce group size only while the saved work pays for the extra tests.',
  },
  'tactical-visibility': {
    title: 'The guard around the corner',
    test: [
      'The last scout retreats. The wall fades for a friendly runner. What should the outline pass receive?',
      'All units in explored cells',
      'Only units the player may currently identify',
      'Camera fading removes an obstruction for the viewer. It cannot grant a new sight line to the team. An old survey is enough for the wall, never for a live guard position.',
    ],
    solution:
      'Compute sight against the wall for each scout. Union both results for current team vision and add those cells to explored terrain. Once both leave, draw the remembered room and remove the live guard. Fade the pier for the friendly runner or outline the runner using the filtered selection.',
    proof:
      'Withdraw just one scout. The guard stays visible if the other still has sight. Withdraw both and orbit the camera through the wall. Neither the guard nor its outline should return until someone sees it again.',
  },
}
