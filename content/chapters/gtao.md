## Try catching some light

Picture a sheet of paper in a sunbeam. Hold it squarely across the beam and you get a small, bright patch. Tip it almost edge on and the same light spreads out over a much larger patch. Each square centimetre gets less light.

On an overcast day the light arrives from all over the sky. You could imagine a whole collection of those beams, each with a different angle to the paper. Together they explain why the garden wall matters. With the paper flat, the wall cuts off light that would have hit at a shallow angle anyway. Tip the paper towards the wall and you’re losing light that would have landed almost square on.

## A skyline from the stone’s point of view

Imagine you could shrink down to a point on the paving. Look towards the wall and slowly raise your eyes until you see sky. The top edge of the wall forms your horizon in that direction.

The drawing below cuts a thin vertical slice through the scene. The gold line just clears the wall. Move the wall farther away and watch the line drop. You gain a strip of sky even though the wall is still the same height.

In the second picture, each visible direction has a spoke. Its length shows how directly light from there would strike the floor. Those little spokes near the ground are why the last few degrees of sky you uncover are worth less than the first few. The percentage also accounts for how much of the sky dome each part of the slice represents.

## Turn the stone, leave the wall alone

In the live model the white arrow sticks straight out of the imagined face of the stone. Artists call that direction the surface normal. Switch from Face away to Face the wall. Which spokes grow long enough to make you worry about the wall?

The ones with dots on their tips run into it. As the arrow turns right, some of the longest spokes end up in that group. At the same distance of 102 cm, the visible weight falls from 100% to about 46%. Push the tilt the remaining ten degrees towards the wall and you’ll get down to 39%. Even at 100% the wall is still there. It’s blocking directions that carry no weight for that particular tilt.

The model adds up 63 directions across a single flat fan. It divides the weight that gets through by the total for that tilt. It’s a way to isolate the effect of turning the stone. The earlier drawing includes the curvature of the sky dome, so the two readouts answer slightly different questions.

## How can a game do this for a whole courtyard?

A game already has a depth image that tells it how far away the first surface at each pixel is. GTAO looks along a line of nearby pixels to estimate the horizon on either side of a point. It works out the contribution of the open part of the slice, then turns the line to examine other slices around the point.

The “ground truth” in the name refers to the answer you’d like to match under even illumination. The game still has to work with what the camera sees. Swap the solid wall for a thin railing and walk past it. From some angles the depth image contains the rail and gives no hint of the open space behind it. If a heavy dark band follows the camera across the stones, check that lost depth information before changing the colour of the paving.
