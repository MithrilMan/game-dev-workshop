## The reflection that disappears when you look down

A neon sign reflects in a puddle. Tilt the camera down until the sign leaves the top of the frame while its reflection should remain visible. A screen-space trace searches only the scene color and depth available in this view, so it can lose the sign at that moment.

The failure can also occur behind a foreground object. The depth buffer usually records the nearest visible layer there. A renderer may fade unreliable hits into a reflection probe or another fallback. Look for a sudden change in detail as the reflection switches sources.

## Why tracing starts on the floor

Choose a pixel on the puddle. Its depth and surface orientation help reconstruct a viewing ray reflected away from that point. Project the path back across the screen. At each step, compare the depth of the path with the surface recorded at that location. A crossing can suggest where the ray met the sign.

At the candidate hit, the renderer can reuse the color already drawn there. That color describes the sign as seen from the camera. A strongly directional reflection on the sign itself might look different from the puddle’s viewpoint. Even a well-located hit is an approximation to the reflected view.

## Tell missing data from a missed hit

Use Pan and track the tree relative to the illustrated view rectangle. Once the source leaves the rectangle, better search precision cannot provide the missing color. A probe containing the surrounding landscape can keep a plausible tree line in the reflection, though individual branches may shift during the transition.

Now imagine a narrow sign still clearly visible near the middle of the screen. A coarse search can step past its thin edge. Shorter steps or a refined intersection can help here. Treating every surface as very thick can also catch more candidates, but can make a railing block an implausibly large part of the reflection behind it.
