## A color recipe stored in a cube

Imagine a cube whose three axes are the red, green and blue components of an input color. Each location stores the output color chosen by a grade. The renderer finds the input’s position and interpolates among neighboring stored samples to approximate the transformation.

A small cube needs little storage but may struggle with steep changes between nearby colors. The input range and color encoding must match the one used when authoring the table. A color-only table also gives identical input colors the same answer wherever they occur in the image.

## A table that leaves the picture alone

Imagine a table in which each stored output equals the input at that location. A sample halfway between two neighboring grid points also returns the original color when interpolated correctly. This identity table is a useful first test. If applying it changes a gray ramp, inspect the encoding and the way the table is sampled before blaming an artistic grade.

Follow a single square in the diagram as Grade amount changes. The same position in the two palettes represents the same input. A complete three-dimensional table can contain many slices like these, each corresponding to another value of the remaining channel. In the road study, try two and fourteen steps per axis at full Grade mix. Those settings store 8 and 2,744 colors respectively. Inspect the sunset between the samples. A tiny table can still produce a smooth gradient while getting its hue wrong.

## When three curves are not enough

Suppose a grade should add green to yellow sunlight while leaving a patch of gray fog alone. Those two colors can begin with exactly the same green value. A curve that sees only the green channel has to give both the same replacement green. A three-dimensional lookup table can use the red and blue coordinates too, letting it tell those inputs apart.

Now paint a warning stripe the exact same input color as the sunlight. The table must treat them alike again. To protect the stripe the renderer needs more information, such as a mask identifying the object or a separate stage for the marker.
