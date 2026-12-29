## Estimate a corner from the depth image

Pick a point on the visible floor beside a column. Construct sample locations around it and project them into the depth image. If a location sits behind another nearby surface, it can provide evidence of occlusion. Combining many tests produces a local darkening around the column base.

Move the column just outside the image. The visible floor still touches it in the world, but the depth image has lost the blocker. Watch for fading at the border and a halo around foreground silhouettes where distant surfaces can be mistaken for neighbors.

## Notice which side of the step changes

Adjust Screen radius in the illustration. On a continuous flat patch, the reconstructed depths should mostly agree with an open surface. Near a step, some sample positions fall behind the visible front of a neighboring object. Those comparisons give the shader a reason to darken the lower surface.

A larger radius reaches across a wider patch of the image. Imagine a palm resting on a desk. Very short distances can pick out fine gaps between the fingers. A broad search may turn the entire hand into one dark blot. The unit matters here. In the illustration the radius is in pixels. Ten pixels cover more of a distant wall than of a nearby hand.

The temple uses meters. Its shader projects the requested distance into the camera image, so the search covers fewer pixels with depth. A sample also loses influence as its reconstructed distance approaches the limit. Try increasing Samples while leaving Sample radius alone. The extra taps can reduce speckle without turning a fingertip-sized search into a palm-sized one.

## A foreground pole is a revealing test

Stand where a slender pole crosses a bright wall several meters away. A simple depth comparison can mistake the pole for an immediate neighbor of the wall because their screen pixels touch. A check on the actual depth separation helps keep the wall clear.

Now inspect the same pole where it enters the ground. There, nearby samples should produce a tight darkening. Filtering the noisy result without respecting depth edges can spread darkness across the outline. Check both ends of the pole before deciding whether the radius or the filtering is responsible.
