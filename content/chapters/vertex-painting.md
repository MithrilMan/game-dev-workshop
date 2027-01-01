## Where can the paint stick?

Picture a triangle of wire with a bead at each corner. You can paint the beads. There's nowhere else to store paint. If you miss all three, the triangle has no record of your brush stroke.

In the drawing give the top point a weight of one and leave both bottom points at zero. Think of one as solid moss and zero as bare rock. What should the white ring halfway down get? The renderer blends the corner values according to position. Halfway down you get half moss. Reduce the top weight to half and the ring gets a quarter.

## Put the brush between the dots

Choose Sparse grid. The gold circle shows the smallest brush. Zero on this slider means the start of its size range, so you can still see the circle. Count the white points inside it.

Switch to Dense grid. The brush hasn't moved. Now it reaches points that can carry green across the nearby triangles. Widen the brush and follow the straight pieces along the edge of the patch. The renderer is still filling in between a finite set of painted corners.

## A square with two possible answers

Imagine a square with two opposite corners painted white and the others black. Split the square along the diagonal between the white corners. Every point on that line is white, including the centre. Split it the other way and the centre becomes black. All four stored colours stayed the same.

That's worth remembering when a rock switches to a simpler mesh at a distance. I'd paint the broad damp area on the vertices, then use a texture for the delicate edges of the moss that need to survive the switch.
