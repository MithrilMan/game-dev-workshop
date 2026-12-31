## Draw the camera’s view on the ground

Look down at the camera in the illustration. Imagine drawing a line from it past the left edge of the picture and another past the right edge. The wedge between the two lines widens as you go deeper into the trees.

Now put the top and bottom of the picture back in. You have something like a pyramid with its tip at the camera. A game usually cuts off a little of the tip and stops drawing beyond a certain distance. The shape that remains is called the view frustum. The two cuts give it a near plane and a far plane. Count the four sides as well and you have six boundaries.

A tree completely behind the camera is an easy decision. The interesting one is the tree just outside the picture with a branch sticking in.

## What’s wrong with checking the trunk?

Imagine waiting until the middle of the trunk crosses the edge of the screen before drawing the tree. By that point the player should already have seen the branch. Instead the whole tree appears at once.

You could check every twig first, but the idea was to save work. So the game wraps the tree in something much easier to test, perhaps a box or a sphere big enough to contain all its branches. You’ll hear that shape called a bounding volume. Seen from above, the sphere looks like one of the circles in the drawing.

## Find two trees that get a second chance

Start with the narrowest view. Look at the first column of circles, right beside the tip of the wedge. The two nearest the middle have their little square centres outside the gold lines. Each circle still reaches across a line. Follow them into the second picture. Both survive.

Here’s the test a renderer can do for a sphere. Imagine measuring how far the centre sits outside one side of the view, straight across to that side. If the distance is greater than the radius, even the nearest point of the sphere falls short. You can skip the whole tree.

Try the same test against each boundary. One clear rejection is enough. If you can’t rule it out, keep the tree for now. It’s fine to send a few extra trees along. Losing a visible branch is much harder to hide.

## Turn the camera without moving a tower

The live example lets you watch the test from above. Switch between Narrow cone and Wide cone. The eye stays put. Each newly bright tower has made the list of things the camera might see. The dim towers are still drawn here so you can inspect what the test rejected.

Now turn Camera yaw and follow a single tower near the edge. The two gold lines represent just the side planes. A real camera also has to ask whether a tall tower pokes up into view from below and whether it lies within the near and far limits.

## Why keep a tree you can’t see?

A trunk can sit squarely in the middle of the picture and still be hidden by a closer tree. Frustum culling has done its job correctly. Deciding whether something else blocks the view is called occlusion culling.

And those trees behind you? Put a rear-view mirror in a racing game and some of them might be the most important things in the picture. The mirror has a camera of its own. It gets its own list.
