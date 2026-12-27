## Put individual pebbles down without a repeating stamp

Divide the ground into virtual cells and use each cell’s identity to choose a pebble image, position and rotation. At a given pixel the shader considers nearby stamps and blends the ones whose shapes overlap that point. The underlying ground can remain visible between them.

A large pebble can cross into the next cell. Checking only the current cell slices it at the boundary, while checking too many neighbors makes each pixel expensive. The maximum stamp size and the range of cells searched have to agree.

## Look for the grid that remains

Increase Jitter in the diagram. Follow one small colored patch relative to the center of its cell, then step back and look across an entire row. Variation in position, size and rotation breaks up the identical stamps. A row can still be apparent if the placement rule keeps the centers close to one line.

A second pass using larger, sparser clusters can break that remaining rhythm. Another option is to leave some cells empty. Choose the distribution according to the subject. Fallen leaves collect in drifts, while evenly spaced roof tiles may need only a little rotation or edge damage to feel individual.

## Who owns the overlap?

Imagine a red leaf crossing a cell boundary and landing over a yellow leaf. Samples on both sides of the boundary have to agree about which leaf lies on top. Assigning each stamp a repeatable priority lets the shader settle that question even if it visits neighboring cells in a different order.

A camera orbit reveals another boundary of the method. The overlapping leaves belong to an image on the ground. Their tips cannot rise above the path or curl into its silhouette through placement alone. A close-up can combine a broad stamped layer with a few actual leaf meshes near the player’s feet.
