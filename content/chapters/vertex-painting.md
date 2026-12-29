## A brush with only four places to store paint

Paint a muddy track across a square made of two triangles. With color stored at the four corners, the renderer can only interpolate between those samples. A tiny circular brush in the center may touch no vertex at all.

Add vertices along the track or store the detailed shape in a texture. A common compromise gives vertex colors the broad job of saying where mud belongs. A material then uses fine stone or soil patterns to break up the transition without requiring a vertex for every grain.

## Predict the middle of the triangle

Set Top weight to its highest value in the diagram. The top vertex now holds one and the two bottom vertices hold zero. Follow the white ring halfway down the face. Halfway down either sloping edge the interpolated weight is one half. Every point on the horizontal line joining those two midpoints has that same weight. The bottom edge stays at zero.

Reduce the painted weight to one half. The same midpoint now receives one quarter. The diagram translates weights into a color gradient so you can see the influence. A material could just as easily turn the number into a wetness amount or a limit on how far a leaf moves in the wind.

## Flip the diagonal under a footprint

Return to the square and paint just two opposite corners white. Leave the other pair black. If the two white corners share the diagonal edge, the center of the square lies on a fully white line. Rebuild the square with the diagonal joining the black corners instead. The center now lies on a fully black line.

This is how a mesh simplification can change a painted transition even when the remaining corner values look correct. Inspect a painted path as the model switches to a coarser version. Keep enough vertices along important turns or transfer that part of the mask to a texture when the shape needs a stable address.
