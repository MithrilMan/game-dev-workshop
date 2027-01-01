## Let the landscape write a map

Imagine looking straight down on the meadow. Divide the view into squares and give each square a little image of the ground. The landscape supplies the colour. A point on the boulder can use its position in the world to find the corresponding patch of the map.

Follow the arrow to the green swatch in the drawing. Raise the blend height. The colour climbs the rock while the outline stays put. The rock has its own say in how far up the sampled green should reach.

## Why divide it into squares?

Detailed shading for every square of a mountain range would take a lot of memory. A virtual texture gives the material one large map to look up while the renderer keeps smaller pieces, called pages, available where they're needed. A runtime virtual texture can generate those pages from the scene as the game runs and save them for reuse.

Try Two resident pages. Follow both rows of tyre marks until they stop. If the vehicle really stopped there, could making more pages available extend the tracks? Choose Whole field resident without touching Track position.

## What's missing at a page boundary?

The demo has the same track all along. It uses a mask to show where detailed pages are available and leaves plain ground elsewhere. A real system can show coarser data while it prepares a page. Updating the ground and refreshing a stored page can happen at different times.

Back in the meadow I'd include the terrain as a writer and let the boulder read from it. I'd be careful with a bridge. From above, its deck and the mud underneath share coordinates. A single saved colour can't describe both.
