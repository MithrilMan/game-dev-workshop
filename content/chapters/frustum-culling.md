## The camera’s field of view has depth

Imagine a truncated pyramid extending from a perspective camera between its near and far planes. An object enclosed by a box entirely outside one of the boundary planes cannot contribute to this view. Testing that box can avoid submitting a much more complicated model.

A long bridge may cross the image even when its center is off screen. Testing only the center would make it disappear too soon. Conservative bounds keep uncertain cases visible. A building hidden behind another building can still be inside the frustum and needs a different visibility test.

## A test with six walls

Picture the left and right sides of the camera view extending outwards, with a top, a bottom and two ends cutting off the very near and very far regions. Together these six planes define the frustum. For each plane, ask whether the entire bounding box lies on the excluded side. One definite rejection is enough to skip the object for this view.

Change View angle in the overhead diagram. Follow a circle near an angled boundary. Its rim can enter the view while the center is still outside. The illustration shows the horizontal limits. A full test must also account for the object’s height and distance.

## The grass that disappears in the wind

A clump of grass might fit inside its resting bounds until the wind bends the tallest blades across the screen edge. If the original box is rejected, the visible tips can disappear together. Enlarging the bounds to include the expected bend trades a little extra work for a steadier silhouette.

Now add a rear-view mirror to a racing game. A tree completely outside the driver’s forward view can fill the mirror. Culling removes work for a particular view. The mirror, a shadow pass or another player’s camera may still need the same tree.
