## Ask which way the corner faces

Imagine a little arrow sticking straight out of the lid. That arrow is the face normal. The side of the chest has its own arrow pointing sideways. The narrow sloping strip that joins the two, called a bevel, faces somewhere in between.

When you want smooth shading, the renderer needs a direction at each corner that accounts for the faces meeting there. Give every face an equal vote and a tiny bevel can have as much say as a broad panel. The directions at the corners are blended across the face. That's how the rim can change a reflection well away from the edge.

## Give the lid a stronger vote

Look at the gold arrows in the drawing. In the weighted version the one near the lid points almost straight up. The one by the side points almost straight out. The directions do most of their turning across the little bevel itself.

Compare Equal weights with Area weighted. Watch the broad blue face on the right, especially along its top edge. Rotate both pieces slowly so the reflection travels over them. This example lets the larger triangles pull the shading directions towards their own normals. The bolts and the outlines stay in place.

## What should you change on the chest?

Check the edge against a plain background first. If it bends there too, inspect the geometry. If the edge is straight and only the reflection bows, try changing the weights.

Then take the chest into the game and repeat the light test. If the dent comes back, check whether the importer has recalculated the normals you took such care to set.
