## A height needs somewhere to go

Lay a ruler across two low points on either side of a hump. The ruler misses the shape in between. A single straight edge on a model has the same problem. Give it a point in the middle and you can lift that point to the top of the hump.

Try Subdivisions in the drawing. Watch the outline while the number of faces climbs. Every new point is still in the original plane. Dividing the patch gives you places to describe the shape. You still have to tell each point where to go.

## Bring out the petals

Switch from Coarse grid to Dense grid. The live example asks the same height pattern how far to raise each point. With just three divisions across, most of the fine ridges fall between the points. With 48, follow a row of tiny triangles up a petal and down the other side. Tilt the panel until you can look along its surface.

This example rebuilds the grid on the CPU. A renderer with a tessellation stage on the graphics card can generate small triangles as it draws a patch. The wire lines here let you inspect the result of changing the count.

## How many triangles are worth it?

On this square each little cell becomes two triangles. Three divisions each way give you 18 triangles. Double the divisions and you get 72. How many of those would you see if the whole panel were the size of a postage stamp?

For a door you can walk right up to, it makes sense to spend more near the camera. Back away slowly as you test it. If the tips of the petals jump as the grid changes, the transition itself needs attention.
