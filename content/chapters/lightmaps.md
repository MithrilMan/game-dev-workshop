## Two addresses for one brick

Take a stone halfway up the first arch. The artist can tell the game where to find the image of that stone in a texture. These addresses are called UV coordinates. Copy the arch and the same addresses will give you the same chips and scratches on every copy.

What would happen if the tree’s shadow used those addresses too? Every copy would have a suspiciously identical patch of shade. So we give the lighting its own addresses. The arch under the tree gets one piece of the lightmap. Its sunny neighbour gets another.

## Follow the cyan square

Imagine cutting a cardboard model of the cloister apart and laying the pieces flat. A connected patch in that flat layout is often called a UV island. In the drawing each wall gets its own square island.

Find the cyan square and look at the lighting stored in its place in the second picture. At the coarsest setting you have just four little squares along each side. Each square in a texture is called a texel. Can you follow the narrow diagonal shadow all the way across the wall?

Raise the resolution until the line comes together. At sixteen texels along each side, the wall has gone from 16 to 256 samples. You made the grid four times finer in each direction and needed sixteen times as much room.

## Find the window in eight samples

The live study uses a wall twice as wide as it is high. Choose 4 texels wide. That leaves only two rows. Try to guess the shape of the window from those eight blocks of light.

Switch to 64 texels wide. Now you have 32 rows and 2,048 samples. Can you make out the cross between the four panes? Look at the wall texture in the shade. Its grain was there at both settings. A sharper image of the wall wouldn’t have helped the missing window frame.

Change Baked angle. Each time you move it the study calculates a fresh pattern at the centres of the grid cells. It imitates a bake and shows the nearest sample without smoothing so you can count the steps. A saved lightmap in a game wouldn’t recalculate itself this way.

## What’s that dark seam?

Games often smooth the lighting by mixing nearby texels. Imagine doing that at the edge of a sunny patch when the next island in the texture holds a dark ceiling. A little of the ceiling’s shadow could leak onto the wall.

Leave space around each island for the lighting at its edges to extend into. If you see a dark line that follows a cut in the UV layout exactly, check that padding before you start moving the tree.
