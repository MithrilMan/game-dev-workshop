## Draw the river from above

Imagine standing on the rock in the picture and tossing a handful of leaves into the stream. Some drift past your left foot, others go around to the right. A leaf in a quiet pocket beside the rock hardly moves.

An artist could describe that current by drawing arrows on a plan of the river. Each arrow answers a local question. If a leaf were here right now, which way would it start moving? A long arrow means it would go farther in the same amount of time. A dot means it would stay put.

To give that plan to a game, we need a way to store an arrow in a pixel.

## Two numbers are enough

Try giving directions on a sheet of squared paper. “Three squares right and one down” gets you to a particular corner. Draw a line there from your starting point and you have an arrow. You only needed a horizontal instruction and a vertical one.

An image already has somewhere to put two numbers. Each pixel has a red channel and a green channel. In the drawing below we use red for horizontal movement and green for vertical movement. The blue channel stays the same throughout.

Turn Flow speed down to zero. See how every square has the same color? Both channels are at their halfway value. We’ve agreed that halfway means “stay here.” That leaves room on either side for opposite directions.

## Read one corner before you look at the arrow

Turn the speed up. Find the yellow square at the top right. Yellow means there’s a lot of red and a lot of green. In this example, extra red sends you right and extra green sends you down. Check the arrow in the same corner. Which way would you expect the one at the top left to point?

If you want to try the arithmetic, use a scale from zero to one. Double each stored value and subtract one. Red at 0.75 becomes 0.5. Green at 0.5 becomes zero. Together they describe a push to the right with half the strength of a unit arrow. Some tools count upward instead of downward, so check which direction the artist meant by positive green.

This convention also explains a particularly odd bug. A quiet pool starts drifting even though the artist painted both channels exactly halfway. If the game treated the image as a photograph, it might have converted the colors for lighting calculations. The numbers you wanted to use as directions have changed. Importing the map as data keeps them intact.

## When does the paint start moving?

The live example puts a stripe of gold dye under a map of arrows. Select Time zero and change Eddy strength. The arrows turn, but the stripe should stay straight. You’re changing the instructions for the current before you give it any time to carry the dye.

Now select Advance dye. The game looks a short distance upstream at each point to see what color would arrive there. Two bends appear in the stripe. Turn the eddies down to zero and the whole pattern can travel together.

A map like this describes the current at a place. It doesn’t remember where a particular leaf has been. And if you try to move the dye a long way in a single step, the stripe can stretch badly. The Flow Mapping example takes that problem a little further and shows how a second copy of the pattern can help.
