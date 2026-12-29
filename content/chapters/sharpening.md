## Where a sharp edge gets its halo

A sharpening filter compares a pixel with a local neighborhood. Increasing the difference can make letters and texture edges easier to distinguish after reconstruction. Push the difference too far and a bright stripe appears on the light side of a boundary, often with a dark stripe opposite it.

Check a bright skyline and a noisy patch of gravel together. A setting that helps the skyline may exaggerate noise or shimmer on the road. Sharpening changes local contrast. A fine wire completely absent from the source image requires more than a contrast boost to reappear.

## One pixel at the edge of the sword

Suppose one channel of a pixel has a value of 160 and its four immediate neighbors average 140. The local difference is 20. With a gain of one hundred percent the image comparison adds that difference back, producing 180. Across the edge, a darker pixel at 100 with neighbors averaging 120 would drop to 80. The two sides move farther apart.

A patch whose center matches the average of its neighbors remains unchanged. This is how a simple unsharp mask can alter an edge strongly while leaving a flat field almost untouched. The example uses convenient channel numbers. Very large changes eventually reach the limits of the stored image.

## Find the first invented stripe

In the live temple, choose Isolate. At zero Clamp the image stays gray even with high Gain. Open the clamp gradually. Bright and dark stripes mark the signed correction that can now reach the image.

In the separate image comparison set Gain to zero, then move the divider across the blade against the foliage. Raise Gain in small steps and look immediately outside the blade. A new light or dark band running parallel to its contour is a clue that the correction has overshot the original edge.

Compare that band with the extra texture revealed on the stone. Decide whether the increased definition justifies the halo. A game camera in motion adds another test. Small sample differences on the gravel can be magnified from one frame to the next, turning a sharp still image into a restless surface.
