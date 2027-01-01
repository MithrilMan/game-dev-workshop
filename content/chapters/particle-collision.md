## Catch a spark between two pictures

Try the exercise called Follow a spark through the floor near the end of the page. A spark travels five millimetres every millisecond. The plate begins at 45 millimetres and ends at 55. The spark passes right through so you can examine the timing without a rebound getting in the way.

Check its position every ten milliseconds. The first check after launch finds it at 50 millimetres, inside the plate. Checking more often should be safer, right? Try every eight milliseconds. Now the two checks fall at 40 and 80 millimetres. Neither finds a spark in the metal.

A swept test looks along the whole path between those positions. It finds the entry at nine milliseconds. With eight-millisecond updates, the game learns about that entry when the second update finishes at sixteen milliseconds. The time of contact and the time you discover it can differ.

## What should the spark do next?

Look at the incoming arrow in the drawing. Part of the spark’s speed carries it along the floor. The rest carries it down into the floor. For a bounce, that downward part has to change direction.

Restitution tells you how much of that speed comes back. Set it halfway. The outgoing arrow reaches just as far sideways but only half as far vertically. On this frictionless floor the sideways speed has no reason to change.

For a straight drop under constant gravity, half the upward speed buys you only a quarter of the original height. The spark climbs more slowly and runs out of upward speed sooner.

## Can you shorten a bounce without lowering it?

Choose No friction in the live study. Notice the highest point of the cyan arc. Choose Full friction. The horizontal speed falls from two metres per second to zero. Check the upward speed. Did the peak move down or just sideways?

Here Friction removes a fraction of the sideways speed. At zero restitution the drawing ends at the gold contact point. A real spark might keep sliding. Try the shower in the Effect lab too. Its Bounce control changes the rebound while each impact keeps 78% of the sideways speed.

## Did the picture go backwards?

Return to the plate exercise. In its second experiment the simulation always advances in ten-millisecond steps. Swap arrivals two and three and stop at arrival three. The display that accepts every update goes back from 100 millimetres to 50. The display that keeps the newest state stays at 100.

Both have a record of the same contact. This local replay changes the order in which the pictures arrive. Before adjusting a collision test, find out whether the spark first went wrong in the simulation or only on the screen.
