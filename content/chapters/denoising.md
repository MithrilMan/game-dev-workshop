## Which neighboring pixels have useful evidence?

A sparse ray-traced reflection can be extremely noisy. A plain blur mixes neighboring pixels indiscriminately, including the wall beyond the edge of the mirror. A denoiser can compare depth, normal, material properties and motion to favor samples likely to describe the same surface.

Examine a fine reflected grille while the camera turns. Strong filtering may remove the grille together with the noise or keep an outdated pattern in motion. The renderer must balance uncertainty against real detail, and a stable still image alone can hide a poor temporal result.

## Make the noise reveal itself

Freeze a scene and render the same view twice with different random samples. A line painted on the wall stays in place. Bright flecks caused by the particular light paths sampled tend to move. Across many repetitions the spread of those estimates gives a clue to where the image is most uncertain.

In the diagram, increase Filter radius and inspect the circle boundary. The drawing knows exactly which samples belong together. The live road study has to guess from color differences alone. Compare the grain in the sky and the bars across the rear lights as you widen its filter. Averaging only on the appropriate side can reduce the variation without pulling a gray fringe across the silhouette. This is easiest when a clear depth or normal change marks the boundary.

## A mirror has two kinds of edge

The rim of a mirror and the wall behind it have different surface properties that a filter can detect. A fine grille appearing inside the reflection may lie entirely within one smooth mirror surface. The primary depth and normal can be nearly identical on either side of every reflected bar.

A denoiser may need information about the reflected hit or more samples of the reflection to preserve those lines. Look for an improvement in the bars themselves as sample count rises. A clean wall beside a convincing mirror frame can distract from the fact that the reflected pattern has been averaged away.
