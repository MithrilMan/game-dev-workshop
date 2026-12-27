## Can the footprints cut the skyline?

Look across a snowy ridge from ground level. Shading can suggest depressions on the near slope, but a deep track across the crest should actually cut into its outline. Displacement moves points on a surface so that the new geometry can change the contour and cast shadows.

The available points set a detail limit. A narrow footprint between two widely spaced vertices may leave both unchanged. Subdivision can supply more samples where needed. A separate collision mesh may still describe undisturbed snow, so check the feet as carefully as the ridge.

## Where is zero height?

A grayscale image can represent a depression, a raised stamp or a mixture of the two. The material needs a reference level. Imagine that middle gray represents the original surface, white means a rise of five centimeters and black means a drop of five. A footprint can now have both a hollow center and a ridge of displaced snow.

Set black as the resting value instead and the same image can lift the entire patch above neighboring ground. At a border this looks like a step even when the image is perfectly smooth. Change Height in the diagram and follow the moving points against the original profile to separate the size of the motion from its starting level.

## What makes a seam open?

Two adjacent terrain patches can sample the same height image and still move apart. If their edge points move along different normals, equal distances send them towards different destinations. If one patch samples a ridge more often than its neighbor, one boundary can become a curve while the other remains a straight chord.

Use a simple test image with one broad ridge running across the join. Inspect the result from below and then under a low lamp. A continuous silhouette with a broken highlight suggests a shading issue. A visible sliver of sky under the displaced edge means the surfaces themselves disagree.
