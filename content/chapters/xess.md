## What an XeSS upscaler receives

Imagine a moving bicycle against a patterned street. An XeSS Super Resolution integration supplies a lower-resolution scene and supporting information that helps the reconstruction follow motion across frames. The wheel, the road and newly uncovered paving each have a different relationship to the previous picture.

Inspect the spokes during motion and the paving just after the wheel passes. A stable stationary image can hide errors in the motion data or history reset. Compare upscaling modes at a fixed display resolution and record the actual input resolution to understand the quality and workload trade.

## Which grid does a vector describe?

Suppose a fence post moves six pixels across an input that is half the width of the final image. The same displacement spans twelve pixels on the output grid. Expressed as a fraction of image width it has a third numerical value. All three describe the same motion only when the receiving system knows the units.

Follow the two colors of sample points in the diagram. A small shift between frames can reveal different sections of the same thin slat. For those samples to reinforce each other, the integration must account for the relationship between sampling offsets and motion. The Intel developer guide describes the input conventions for the supported paths. In the car study, move the cyan tap away from the gold one and inspect the taillight strip above it. The two samples can now disagree even though the cell size is unchanged. The illustration simply averages them. It cannot predict how the XeSS model would reconstruct the light.

## Check the wheel against three backgrounds

First stop the bicycle in front of a plain wall and examine the spokes. Next move it across painted lane markings. A trailing copy of the wheel can be easier to recognize against those straight lines. Finally cross a dark doorway and watch the bright street that emerges behind it.

A camera cut to a new street gives an even stronger case for resetting history. Earlier spokes now belong to an entirely different shot. A comparison that waits for every camera move to finish can miss exactly these transition problems.
