## A leaf cut from a rectangle

A single rectangular card can carry the color of a leaf and a mask describing its outline. At each sample the renderer compares coverage with a cutoff. A surviving fragment can behave like opaque foliage and write depth, while a discarded fragment leaves the view behind it open.

Raise the threshold and watch thin stems disappear before the middle of the leaf changes. At distance filtering averages the mask and may shrink an entire canopy. Coverage-preserving mipmaps or multisample coverage techniques can help stabilize the apparent density.
