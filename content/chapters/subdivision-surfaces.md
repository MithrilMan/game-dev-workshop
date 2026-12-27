## Controlling a rounded corner

Start with a simple box and subdivide it with a smoothing scheme. The points move as the surface gains faces, so the box may start to resemble a cushion. Add a loop of edges close to one rim and that corner holds its shape more tightly.

The spacing of the control edges now describes how rapidly the surface should turn. Slide the loop away and watch the highlight spread. This is why a sparse control cage can be easier to art direct than thousands of final vertices. Check irregular junctions for pinching under a moving light.

## Two ways to add faces

Imagine one square face in a regular grid. A subdivision step can split it into four smaller faces and another step into sixteen descendants. The amount of geometry increases quickly even in the middle of a perfectly flat panel. There the new points can remain in one plane and leave the picture unchanged.

Adding a supporting edge to the original cage changes the arrangement that the smoothing scheme starts with. Move Edge support in the drawing and compare the corner with the middle of a side. The support adjustment changes the curve itself. Increasing the number of refinement steps mainly gives a closer approximation to the curve defined by that cage.

## End a crease without denting the hood

A car hood may have a narrow fold beside the headlight that gradually disappears towards the windshield. Two tightly spaced edges can establish the sharp end. Let them spread apart as the hood opens into a broader smooth surface.

Those edges eventually have to connect to the rest of the cage. A junction with an unusual number of neighbors can redirect the curvature locally. Slide a reflected strip of sky across that junction. If the strip suddenly hooks sideways, move the junction into a flatter area or redistribute its neighbors. More subdivision can make an unintended dent beautifully smooth while leaving it quite visible.
