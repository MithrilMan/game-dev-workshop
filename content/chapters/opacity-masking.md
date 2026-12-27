## A leaf cut from a rectangle

A single rectangular card can carry the color of a leaf and a mask describing its outline. At each sample the renderer compares coverage with a cutoff. A surviving fragment can behave like opaque foliage and write depth, while a discarded fragment leaves the view behind it open.

Raise the threshold and watch thin stems disappear before the middle of the leaf changes. At distance filtering averages the mask and may shrink an entire canopy. Coverage-preserving mipmaps or multisample coverage techniques can help stabilize the apparent density.

## Follow a ray through two cards

Look at the grid surrounding the leaf in the diagram. A pixel near the rectangular corner can show the grid as clearly as a pixel outside the card. The cutout has removed that part of the leaf surface from the visible result. A black mark painted into an otherwise opaque card would still cover the grid.

Place a second leaf farther back. Through a hole in the first leaf the second can now win the depth test. This allows complicated overlapping foliage to use ordinary depth ordering. A surviving part of the leaf can still have a material that glows under backlighting. Coverage and the way light crosses the tissue are distinct decisions.

## How a distant branch disappears

Imagine four neighboring mask samples. One belongs to a thin stem and has a value of one. Three belong to empty space and have a value of zero. A smaller texture level storing their average has a value of one quarter. A cutoff of one half rejects the whole region, including the original stem.

Apply that loss across thousands of leaves and a thick tree can turn sparse as the camera retreats. Compare the fraction of background visible through the canopy at successive distances. A mip generation method that adjusts mask values to preserve coverage can help retain the overall tree even as individual leaves disappear.
