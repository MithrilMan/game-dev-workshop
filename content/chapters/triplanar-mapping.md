## Why cliff faces stretch

Project a photograph of sand straight down onto a landscape. The beach accepts the projection cleanly. A vertical cliff receives almost the same row of texels from top to bottom. Triplanar mapping also projects from the sides, giving that cliff a better view of the texture.

The surface normal controls how much each projection contributes. A diagonal face may blend two copies of a recognizable pebble into a ghost pair. Sharpen the blend and watch the transition become narrower. Strongly directional patterns such as lettering remain difficult to align across the change of axis.

## Color the three projections

On the live block, gold identifies the projection from above. Teal and violet mark the two side projections. As a terrace turns into a cliff, the top color gives way to one of the side colors. A corner tilted equally towards all three axes can receive equal shares. This diagnostic view shows where the texture samples overlap.

A typical blend takes the magnitudes of the normal’s three components and divides each weight by the sum. The weights then add up to one. That last step matters. If each projection displays the same gray, an angled slope should keep that gray instead of brightening wherever multiple projections contribute.

## Rotate a textured cube

Apply a checker pattern to a cube and inspect all six faces. With a world-space projection, rotating the cube changes which direction each face favors. An object-space projection rotates with the cube. Either can use three axes. The choice of coordinate system determines where those axes live.

Now replace the checkers with a normal map of raised tiles. A bump pointing out of the top should point sideways on a vertical face. Each projection needs its directions interpreted in a matching frame before they are combined. If a lamp makes a raised tile look recessed on only one side, inspect the projection orientation before editing the source map.
