## Estimate a corner from the depth image

Pick a point on the visible floor beside a column. Construct sample locations around it and project them into the depth image. If a location sits behind another nearby surface, it can provide evidence of occlusion. Combining many tests produces a local darkening around the column base.

Move the column just outside the image. The visible floor still touches it in the world, but the depth image has lost the blocker. Watch for fading at the border and a halo around foreground silhouettes where distant surfaces can be mistaken for neighbors.
