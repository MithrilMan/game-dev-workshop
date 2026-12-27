## A branch needs to know where it bends

Rotating all the leaves of a tree around the trunk makes distant branches sweep huge arcs. Each leaf needs a local attachment, and that attachment moves with its parent branch. Pivot Painter prepares information such as these pivots and orientations for use in a material.

At runtime a shader can rotate a leaf around its stem, then carry it with the moving branch. Freeze the larger motion to inspect the small one. If leaves orbit empty space, check how the exported pivot data and the mesh interpret scale and coordinates.
