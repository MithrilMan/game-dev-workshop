## An explosion stored on a grid

Arrange successive images of a smoke puff into rows and columns. A particle’s normalized age picks the frame to display, and texture coordinates select its rectangle. Two particles can share the same sheet yet play at different speeds because each age belongs to its own lifetime.

Scrub the sequence slowly. Interpolating adjacent images can reduce stepping, but a fast-moving edge may appear twice during the blend. The puff also retains the viewpoint of its original capture. Rotate the camera around a large explosion to judge when that flatness becomes noticeable.

## A grid gives time a position

The paired illustration has four columns and two rows. Move Particle age from start to finish and watch the highlighted square. After the last square in the first row the next moment lives at the beginning of the second. The selected frame stays in the same display area while its source rectangle changes.

Suppose the eight images are meant to represent eight equal beats over a second. Each beat lasts one eighth of a second. Give another particle a lifetime of two seconds and the same age-driven sequence can spend twice as long in each cell. The artwork and even the size of the card can remain identical.

The live atlas adds a third row. Skip ten of its twelve cells and the last two share the whole lifetime. At 49% age the third column of that row still supplies the sprite. At 50% the source jumps to the last column. A late start changes both the first image and the time available for each remaining image.

## Leave room for the expanding burst

A fireball needs space to expand within each image. Cropping every frame tightly around its visible pixels and stretching it to fill the card can make the fireball pulse at a constant size. Preserve a shared center and consistent scale, or carry the original offsets into playback.

Look at the gaps around the bright edge on the last row. Filtering can reach into an adjacent cell, particularly as the sheet is reduced for distant views. A line from an earlier frame appearing at the boundary is a clue to inspect padding and the sampled rectangle.
