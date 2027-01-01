## Look around from the floor

Put yourself down at the level of one paving stone. The sun is hidden, but you can see those bright bricks. Light from the sun hits the wall, the brick absorbs some colours more than others and some reddish light reaches your stone. We call that indirect lighting.

A renderer can work backwards from the stone. Send a ray out in one direction and see what it hits. In the drawing the first ray misses the bright strip completely. Increase Samples. Does every extra ray make the estimate brighter, or do some bring the average down?

## The unlucky neighbour

Choose One ray and look just below the wall. Two adjacent pixels have almost the same view of the bricks. Each gets one chance to find light. One might pick the brightest brick while the other looks away from the wall entirely. That's why a perfectly smooth floor can look speckled.

Switch to 32 rays. We keep the sunlit width at 145 cm. More choices per pixel make the reddish spill easier to see. Shrink Sunlit width and try one ray again. How often do you see a bright fleck now?

## What happens at the other end of the ray?

An intersection gives us a location. We still need to know how bright that bit of wall is. This example supplies the sunlight pattern and estimates just one bounce from the bricks to the floor. A game might evaluate the lights at the hit or look up a result it saved earlier.

Try the white sheet test in a level. The floor should lose much of its red. If the old colour lingers for a moment, investigate how long the renderer keeps earlier lighting samples when it smooths away noise.
