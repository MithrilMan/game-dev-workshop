## Look for the gaps between branches

Sunlight filtering through a canopy makes alternating bright and dark corridors in mist. A screen-space approximation can sample an image of visible light and obstructions repeatedly along lines pointing towards the sun. The repeated contributions stretch gaps in the canopy into radial streaks.

Move the sun just outside the picture or pass a foreground object close to the camera. Streaks may fade or cross unrelated geometry because the filter knows only the visible image. A shadowed volumetric solution can place the illuminated shafts at specific depths in the forest.

## Build one streak from a line of samples

Mark the position of the sun on a screenshot. Choose a pixel below a branch and draw a straight line from that pixel towards the sun. Along the line, mark several evenly spaced points. Many might land on the branch, but a few could land on a bright patch of sky between leaves.

A radial filter gathers some brightness from those samples. Other pixels farther along the same spoke can gather light from the very same opening. Together they describe a streak. Giving less weight to distant samples can limit how far it extends. Sparse sampling of a very narrow gap can produce a chain of separated bright spots.

## Which bright pixels get a vote?

In the diagram, vary Shaft intensity and follow one streak back to the gap that produced it. Now imagine a polished shield in front of the trees. A filter reading the final image might stretch a glint on that shield into another shaft pointing towards the sun.

An image prepared specifically to identify open sky and blockers can exclude such glints. The quality of the effect then depends on what that image contains. A missing foreground character, for example, can let the sky shine through an area that should have interrupted the streak.
