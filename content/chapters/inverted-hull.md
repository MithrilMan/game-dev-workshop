## Make an outline with two pieces of paper

Cut the same shape twice, once from coloured paper and once from black paper. Stack them with the coloured one on top. From straight above you can’t see any black. Now imagine the black piece growing a little on every side.

Try that in the drawing below. Start with Shell expansion at zero and follow the edge of the turquoise shape as you increase it. A dark band appears all the way around. Why doesn’t the purple jewel in the middle get a matching band?

The trick only puts ink where the larger shape peeks out from behind the smaller one. The jewel is well inside that boundary.

## How do you keep the ink behind a 3D object?

The paper trick has a problem in three dimensions. Put a larger black helmet around a smaller coloured helmet and you’ll cover the whole thing. You need a way to see through the front of the black helmet while still seeing its far side.

A triangle in a model has a front and a back. The renderer can skip triangles that face a particular way, an operation called culling. For the ink layer it skips the faces pointing towards you. This leaves you looking through the near side of the shell. The coloured helmet hides most of what remains, just as the coloured paper did.

## Watch the side of the helmet

Switch from Original shell to Expanded shell. Trace the dark line from the crown around the piece over the ear. Now turn the object. As different parts of the helmet come into view, different triangles supply the ink. Look at the gold eye lights. The demo gives them no shell, so they keep their original edges.

For the helmet, the renderer moves each vertex a short distance in the direction that sticks out of the surface there. That direction is called the normal. It’s a useful distinction from simply enlarging the whole object. Imagine scaling a character around a point between their shoes. The top of the head would travel much farther than the heels.

## How thick should the stroke be?

Go back to the key. Picture the lines growing inwards from both sides of the gap between two teeth. By the time the outside edge looks satisfyingly bold, the gap might have filled with ink.

There’s another place to check when you see a break in the line. At a sharp corner, two faces can have separate copies of the same point so they catch the light differently. Push those copies along different normals and the shell may split. An artist can give the outline its own shared directions along the seam. Inspect the teeth at the distance where the player first needs to recognise the key.
