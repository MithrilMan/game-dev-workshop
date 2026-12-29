## Draw the walls before paying for their paint

A first pass draws enough geometry to establish which opaque surface is nearest at each sample. A later pass performs expensive material shading with that depth information available. Hidden layers of a crowded scene can then fail the depth test before most of their shading work begins.

The first pass also has a cost. In a scene with little overlap and cheap materials, drawing geometry again can outweigh the saving. A waving curtain or cutout leaf needs consistent deformation and coverage in both passes or the stored depths can reject the wrong fragments.

## Three layers at one screen location

Imagine a bookstore window with an opaque display board, a shelf behind it and a wall beyond the shelf. Ignore the glass for a moment. Draw the wall, then the shelf, then the board. With a normal nearest-surface test each new layer can pass, and the renderer might evaluate expensive material code three times even though only the board survives.

A preliminary depth pass can find the board’s distance with little material work. During the color pass the wall and shelf are already known to be farther away. Drawing the board first in a single pass can also save shading, so a fair comparison includes the order in which the game actually submits the objects.

## A fence with holes

Replace the board with a metal grille represented by a rectangle and a cutout texture. Writing the entire rectangle into the depth buffer would hide the books visible through the gaps. The early pass must know where the holes are, which may require fetching a texture after all.

In the temple comparison, the solid depth draw hides lines behind the steps. Push Depth offset negative and even the front edges can disappear. The line geometry is unchanged. The test is now comparing those lines with depth written slightly too close to the camera.

For a performance test, compare a crowded aisle with an empty room while keeping the camera resolution fixed. The useful measurement is the combined time of the preliminary draw and the later shading. A faster color pass alone leaves the cost of the new work unaccounted for.
