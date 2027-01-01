## Borrow the camera's view

If you put a tiny camera on the paving, the pedestal would fill much of its view on one side. Out in the courtyard it would see more open sky. That difference helps explain why the paving often looks darker close to the stone.

Drawing the view from every spot would be expensive. Screen-space ambient occlusion, or SSAO, makes a guess from an image the game already has. For each pixel the depth buffer tells us how far away the first visible surface is. Look down the columns in the drawing. Which ones reach the floor and which stop on the step?

## Try to put a point inside the step

The right panel tests points above the floor. If a column hits the step before it reaches a test point, that point is hidden. Widen Screen radius. The gold squares mark places where a nearby surface might be blocking light.

In the temple, choose Isolate and compare Four taps with Thirty-two taps. A tap is one look at the depth image. Follow the lower joint, then look a little farther out on the stone. Taking more samples within the same reach can quiet the grain while keeping the seam.

## A bigger search answers a different question

The drawing measures reach in pixels. The temple starts with a distance in metres and works out how wide that looks from the camera. Increase Sample radius and look at how far the shade spreads. The shader also discounts distant surfaces so a pole across the courtyard is less likely to darken the wall behind it.

Orbit until a corner slips out of sight. Even thirty-two taps can't describe a hidden wall. For a seam that flickers near the edge of the frame I'd check that loss of information before spending more on samples. The demo darkens the combined picture for clarity. In a lighting pass you can restrict the effect to indirect light.
