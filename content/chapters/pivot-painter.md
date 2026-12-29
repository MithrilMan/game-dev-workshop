## A branch needs to know where it bends

Rotating all the leaves of a tree around the trunk makes distant branches sweep huge arcs. Each leaf needs a local attachment, and that attachment moves with its parent branch. Pivot Painter prepares information such as these pivots and orientations for use in a material.

At runtime a shader can rotate a leaf around its stem, then carry it with the moving branch. Freeze the larger motion to inspect the small one. If leaves orbit empty space, check how the exported pivot data and the mesh interpret scale and coordinates.

## Turn around the branch socket

In the diagram, follow a white branch tip and its gold attachment as Branch rotation changes. The tip travels through an arc while the attachment stays on the trunk. Every point on a rigid branch should keep its distance from the pivot throughout that turn.

Imagine subtracting the pivot position from the tip position. The result is a short vector from the attachment to the tip. Rotate that vector, then add the pivot position back. The same operation works for each vertex belonging to the branch. All those vertices need to agree on which pivot and axis describe their shared motion.

In the live example the six sockets supply pivot coordinates directly to the leaf vertices. The branches swing independently. Epic’s Pivot Painter 2.0 tool can instead export the pivot data in textures and preserve a hierarchy of attachments. That distinction matters when the trunk moves too.

## What happens when the trunk moves?

Pin an imaginary flag to the end of one branch. The flag can flutter on its own while the branch bends beneath it. If the branch is then carried by the trunk, both the flag and its hinge must travel with that larger motion. A hierarchy records which movements belong together.

Test a tree at twice its exported size with local wind turned down. A correct hinge still lines up with its branch. If the branch rotates around a point halfway back to the origin, the shader may have transformed the visible tree without applying the same scale to its pivot data. Correcting wind strength cannot repair that mismatch.
