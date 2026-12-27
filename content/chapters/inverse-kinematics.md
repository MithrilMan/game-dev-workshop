## A hand on a moving handle

When a door opens, its handle follows an arc. Specify that moving point as the target of the wrist and an inverse kinematics solver can rotate the shoulder and elbow to keep the hand attached. Several arm configurations can reach the same place.

A hint for the elbow tells the solver which side the arm should bend towards. Move the handle beyond reach and observe the response. A convincing solution may release the grip, allow the torso to lean or take a step. An arm solver alone cannot choose the right action for the scene.

## Locate the elbow using two circles

Draw a circle around the shoulder with the upper arm’s length as its radius. Draw another around the target with the forearm’s length. A possible elbow must lie on both circles. Where they intersect there are usually two choices in this flat drawing, one above the line from shoulder to target and one below it.

Slide Target position and follow the cyan elbow. As the hand moves farther out, the elbow straightens because the two intersections approach each other. The drawing consistently chooses the lower branch. A sudden change to the other solution would look like the elbow snapping through the arm.

## Touching and gripping are different requests

Suppose the character reaches a steering wheel. Getting the wrist to the rim solves the position problem. The palm also needs to face the rim, the thumb has to clear it and the elbow should stay on a comfortable side of the torso. In three dimensions the elbow can often swivel around the shoulder-to-hand line.

Test the reach while turning the wheel through a corner. A fixed world-space elbow hint may pull the arm awkwardly as the torso turns. Attaching the hint to the character or seat can keep the intended bend aligned with the body.
