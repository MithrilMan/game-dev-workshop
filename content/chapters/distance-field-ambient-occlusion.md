## How a field can stand in for a rock

Imagine an invisible volume around a boulder. At each sampled position it stores an estimate of the distance to the surface. An occlusion query can use large distances to advance through open space and small distances to detect where the rock begins to obscure a direction.

This allows a nearby boulder to affect sky visibility after it leaves the camera view. The shape being tested is only as good as the stored field. A thin fence or deep slot may disappear at coarse resolution, leaving the nearby ground unexpectedly bright.
