## Draw the shape with fewer points

Imagine making a wire frame for the case. You'd put long straight runs across the sides and a few wires close together around the lip. That rough description of the shape is often called a control cage.

A subdivision rule uses the faces, edges and corners of the cage to calculate a new mesh. In the Catmull–Clark method used here, each four-sided face becomes four smaller ones. Positions are also worked out from neighbouring points. A corner with neighbours on several sides gets pulled inwards as the surface smooths out.

## Where should the turn start?

Bring the support lines closer to the corners in the drawing. The rounded outline has less room to drift away from the straight sides. A row of connected edges that runs around a case like this is called a loop. Adding one close to the lid is a way to tell the smoothing rule where the shoulder belongs.

Try Loose cage and Support near ends. Both use three passes. Look along the side towards the top and judge how abruptly the outline turns. The left view lets you see what changed in the cage.

## Would another pass help?

Set Refinement to zero, then work up to four passes. The fourteen faces of this cage become 3,584. Even a perfectly flat patch can pick up a lot of faces while looking much the same.

If you can see short straight segments along a curve you like, another pass might be worth it. If the entire lid looks too soft, go back to the cage. Moving the support loop changes the shape that all those little faces are trying to approximate.
