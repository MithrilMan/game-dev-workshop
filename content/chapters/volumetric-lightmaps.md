## The parcel isn't part of the stairs

A lightmap on a step can tell you how bright the tread should look. The parcel is a metre above it. The top may face the window while the bottom faces a dark patch of floor. Copying one number from the nearest step would give a poor answer for both sides.

Imagine leaving little lighting measurements hanging in the air along the route. Each can record something about the directions the light comes from. At a spot on the parcel the renderer can blend nearby measurements and use the direction that piece of cardboard faces to work out how to shade it.

## Where would you take more measurements?

In the drawing, add the gold points. They follow the staircase. The open air above still has the same widely spaced grid. Near a tread or under a landing, a small change in position can make a big difference to the light.

Rotate the live example and count the points along one edge of the inner grid. Switch from 3 per axis to 6 per axis. The region stays the same size, but 27 positions have become 216. You doubled the count in three directions.

## Look under the landing

Keep the count fixed and increase Grid half-width. The points now reach farther but leave bigger gaps. The study shows where measurements would go. It doesn't calculate the light inside them.

Take the parcel under a low landing in a game. If a bright patch from upstairs seems to slide straight through the ceiling onto the box, check the sample positions above and below it. A few extra measurements around that landing might be more useful than filling the whole stairwell with a finer grid.
