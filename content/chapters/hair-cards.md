## Take one lock apart

Cut a strip of clear film and paint a dozen fine lines along it. Hold it over your hand. You see the lines and, through the little gaps between them, the skin underneath. Now bend the film around a finger. All twelve lines follow the bend without your having to shape a single one.

That’s a good way to picture a hair card. The game draws a strip made of a few connected polygons. A texture supplies the picture of the hairs. Part of that texture, called the alpha channel, tells the renderer how much of the strip each hair covers. In the live example, pixels below a coverage threshold get cut away entirely so you can see through the gaps.

## Which details belong to the strip?

Find the five bare strips in the drawing. Follow the bend of the middle one from the roots to the tips, then find the same bend in the finished lock. Try adding strands. The ends get finer and the gaps begin to close. Count the strips again.

That division of work is useful to an artist. You can revise the taper of the tips in a texture and see the change on every card that uses it. If the fringe sticks out too far over the nose, you can pull a few points of the mesh back towards the forehead and leave the hairs in the picture alone.

## Reproduce the bald patch

Look inside the two rings in the live example. The lock on the left has one card. The one on the right has seven, set at different angles. The gold bars mark the tops of the strips. Choose Face on and look at the width of the left lock against its ring.

Before you turn it, imagine squeezing all 28 strokes into the space occupied by just one. That’s roughly what happens as you approach the Edge on view. The hairs are still in the texture. There’s barely any surface facing you on which to see them.

Keep that angle and reduce Strands per card to three. Bring it back up to 28. Compare how much of each ring you can see through. The right lock has neighbours turned far enough to take over as the first card slips out of view. The single card on the left has no such help.

## Fix the fringe from the side

In the character editor, turn slowly until the first sliver of scalp appears. If you can see straight between two locks, try tucking a broader card underneath at an angle that covers the gap. Turn back to the front. Does the new strip still follow the sweep of the hair, or have you put a conspicuous stripe across the fringe?

It’s tempting to cover the whole head with extra layers. Each strip can make the graphics hardware visit the same patch of screen again, including places where it has to check whether there’s any hair to draw. Spend those layers where the camera will reveal them. For the archer, check the profile while she draws the bow as well as the pose in the editor. That might be the angle the player sees for most of the game.
