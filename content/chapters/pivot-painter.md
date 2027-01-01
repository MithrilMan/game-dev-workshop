## Try swinging a pencil

Pin one end of a pencil to the table with your finger and swing the other end sideways. Move your finger halfway along the pencil and repeat. You've kept the same turn but changed which point stays still. That point is the pivot.

In the drawing, increase Branch rotation. Watch where each branch meets the trunk, then follow a white tip. Why does the tip travel so much farther than a leaf near the trunk even though both turn through the same angle?

## What gets painted?

Once you combine a whole tree into one mesh, the graphics card sees a collection of points and triangles. How will it know which end of each branch you held down with your finger?

An artist can set up the parts and their pivots while modelling the tree. Epic's Pivot Painter tool can write information about those parts into textures. A shader reads the data for each point, measures its offset from the appropriate pivot, rotates that offset and adds it back to the pivot. A point right on the hinge has an offset of zero. It stays put.

## Follow one fan of leaves

Choose Rest pose and pick one of the six gold sockets. Switch to Full sway. Change Branch phase to catch adjacent branches at different points in their swing. Check the nearest leaf as well as the tip. At zero Sway, what difference should phase make?

Here we supply the hinges directly with the mesh. The shader turns the leaves and their lighting directions, and the wood follows the same turns. The trunk stays still. A bigger tree might need a whole family of pivots. A branch carries the twig, and the twig carries the leaf.

If your branches slide off only when you enlarge the tree, try doubling its size with the wind nearly off. Check whether the distance between the hinges doubled too.
