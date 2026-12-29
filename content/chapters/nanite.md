## Zoom into a carved doorway

From a rooftop the carved doorway occupies a handful of pixels. Up close, one side of the arch can fill the image while the opposite side remains far away. A hierarchy of geometry clusters allows Nanite to select different amounts of detail across the same asset as the view changes.

Compare a solid stone arch with a pile of overlapping leaves. The arch hides much of its own geometry behind a clear surface. Many small layers of leaves may remain visible through one another. Inspect the cluster and overdraw views to find out which kind of work survives in each case.

## Which chip in the stone deserves triangles?

Choose a carved flower beside the doorway. From the rooftop, removing a tiny notch between two petals might shift the visible contour by a fraction of a pixel. At arm’s length the same change could remove a clearly visible shadow and a piece of the outline. What matters is how large the difference would appear in the current picture.

During asset preparation Nanite builds groups of triangles at different scales. Follow the small groups on the near side of the diagram towards the coarser shapes farther away. The engine can use a finer representation for one region while keeping another comparatively simple. Streaming supplies the needed data and visibility tests help avoid work on regions the camera cannot see.

In the cliff study, the gold marker is a shortcut for choosing which patches get more triangles. Moving it leaves the total budget unchanged. Real selection depends on the projected error of the geometry. A carving at the edge of the frame can still need fine detail when it fills enough pixels.

## A wall made of overlapping stones

Build a test arch by stacking detailed stone pieces. View it straight on and then along its face. A continuous opaque front surface can hide much of the geometry behind it. Several nearly coincident layers can leave many candidates close enough to the visible surface that rejecting them early becomes difficult.

Try the same view with a simple material. If GPU time falls sharply while the pattern of geometry stays similar, the original material deserves separate attention. A system that manages geometric detail still has to shade the surfaces that survive.
