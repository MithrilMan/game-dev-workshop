## What happens halfway between two bones?

A sleeve vertex on the forearm can follow one bone almost entirely. Near the elbow the mesh must transition to the upper arm. Skin weights describe how much the transformations associated with different joints contribute to the final location of each vertex.

Bend the arm and inspect the inside fold, then twist the wrist. Simple linear blending can shrink volume under a large twist, producing a candy-wrapper effect. Redistributing weights, using another blending model or adding a corrective pose can address different parts of the problem.

## One point, two proposed positions

Choose a point in the transition between violet and cyan. Imagine attaching a separate copy of that point rigidly to each bone. When the elbow bends, the two copies move apart. In linear blend skinning, equal weights place the visible point halfway between those two proposed positions. A stronger forearm weight pulls it closer to the forearm’s proposal.

The illustration uses a smooth progression of rotations to show how influence changes across the joint. Use Elbow bend to follow both rows of dots. A real weighted position blend can shrink the distance between those rows when two transformed positions disagree sharply.

## Why a twist can pinch

Take a vertex on the rim of a round sleeve. Imagine one bone keeping it on the left of the axis and a second bone rotating it half a turn to the right. With equal linear weights the midpoint falls on the axis itself. Repeat that around the sleeve and an entire ring can collapse.

Distributing the turn over several joints gives neighboring transformations smaller differences to blend. Extra edge rings give the artist places to assign those intermediate weights. Merely adding faces while preserving the same opposing transformations leaves the underlying geometric problem in place.
