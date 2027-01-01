## The floor becomes a light source

Cover the floor with a black rug and the underside of the ball will get darker. A pale floor sends some of the light it receives back up into the room. A little reaches the ball, scatters again and finds its way into your eye.

Imagine trying to draw that pixel by releasing tiny packets of light from the ceiling. Almost all of them would miss your eye. A path tracer can work backwards instead. It starts at the camera and looks through the pixel to find the point on the ball you can see.

## Which way should it look next?

Light could have reached that point from anywhere on the floor. The program picks a direction at random and follows it. Suppose it hits the floor. From there another choice might take it straight to the glowing ceiling. Now we have a route we can use.

Trace a few routes in the drawing. It shows successful connections so you can follow them. In a simple tracer a path that escapes into darkness contributes zero. Others carry different amounts of light depending on the surfaces along the way and how likely those directions were to be chosen. The pixel takes an average of these estimates.

## Two different reasons for a bad picture

Try Two hits. Here the ceiling itself counts as a hit. The camera can see floor, then ceiling, so the floor can be bright. Count the stops for the underside of the ball. Ball, floor, ceiling. What happens if you turn up Paths per pixel?

Even at 24 there's no room for that third stop. Switch to Five hits and look under the ball again. Then bring Paths per pixel down to one. Neighbouring pixels can now disagree wildly because one route found light and another missed it.

## Where to spend the next second

This little renderer computes a fresh estimate for the chosen settings. Waiting won't smooth it out. A production renderer can accumulate more samples over time. If the underside is speckled, that can help. If it's uniformly black, check whether you've allowed the light to get there in the first place.
