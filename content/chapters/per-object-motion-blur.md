## The propeller spins while the camera stands still

A camera-only blur knows the observer has stayed put. It has no evidence that the blades of a fan have crossed half the image. Per-object motion uses earlier and current positions of the moving geometry to supply a screen-space displacement for each visible region.

Check the tips of the blades, then the stationary protective cage in front. Their different velocities should preserve a sharp cage over blurred blades. A single straight vector cannot fully describe a long circular arc, and skinned or procedurally animated objects need their earlier deformation represented too.

## Assign motion to the right pixels

In the road study compare a lamp above the roof with a rear light. Only the car layer moves during the exposure. Switch to the ball diagram and advance Object speed while watching a tree just beyond the ball’s path. The path length changes, but the bark should retain its detail. Blurring everything inside a rectangle around the ball would smear some of that bark, especially near the corners of the rectangle.

A motion buffer can store the projected displacement of the surface visible at each pixel. Where the ball ends, the recorded value can jump from a large displacement to zero in one step. The blur filter must decide whether a moving foreground sample can contribute to a nearby background pixel and whether that background was actually visible during the exposure. Depth helps distinguish those cases.

## One wheel, several speeds

Picture a wheel rolling along level ground without slipping. Relative to the road, the point touching the ground is momentarily stationary. The hub moves with the vehicle and the top of the rim moves forward at twice that speed. Observe the wheel from a fixed camera looking squarely at its side.

A single speed assigned to the whole wheel would suggest a sliding disk. Comparing positions of points on the rotating mesh captures much more of the pattern. With very fast rotation, even the straight segment joining two measured positions can miss much of the curved path between them.
