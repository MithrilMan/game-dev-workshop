## Tilt a mirror, then put it back

Imagine a row of tiny mirrors laid flat on a table. Tilt one and a bright patch moves across it. Tilt the next one the other way and it might go dark. A change in the direction a surface faces can make a very visible difference to the light that reaches you.

A normal is an arrow pointing straight out from a surface. A renderer uses that direction when it calculates lighting. A normal map lets the artist supply a different arrow at each point, even when the triangles underneath all face the same way.

## Read the three strips

Start with Normal strength at zero. Look at the gold line in the drawing. It’s the edge of our flat panel. The cyan arrows stand upright and the strip of light above them has an even brightness.

Raise the strength. Find a cyan arrow that leans towards the light coming from the upper left. Check the brightness right above that arrow. Then try one leaning the other way. Has the gold line bent at all?

The coloured strip below the arrows stores the directions. In a common format, red and green describe tilt along the two directions of the texture. Blue carries the component pointing out of the surface. Straight out gives about half red, half green and full blue. That’s why a flat patch in the map looks violet.

## Try to see behind a petal

Choose No tilt in normals in the study. The coloured map is still visible on the left. Look at the brass on the right, then choose Mapped normals. Follow the bright and dark sides of one petal.

Raise View tilt to 89 degrees. If the petal were raised metal, you might see it stand above the plate. Instead the whole design narrows to a line. The brass still consists of just two triangles.

## Where would you spend the triangles?

For a plaque fixed to a wall, try modelling the rim and the highest part of the horse’s head. Keep the fine strands of the mane in the map. Now walk past the plaque at eye level. Any missing profile will be much easier to see than it was when you stood directly in front of it.
