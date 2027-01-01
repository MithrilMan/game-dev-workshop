## The view from the sun

Look straight down a sunbeam. If you see the sword first, the stone behind it is in shadow. A shadow map records the distance to the first surface in each little square of the light's view. When drawing the stone we compare its distance with the stored one.

Several points on the stone can fall in the same square. Give all of them the same yes or no answer and a fine diagonal edge starts to look like a staircase.

## Give the neighbours a vote

Instead of trusting one square, compare the stone's distance with several nearby entries in the map. Imagine the stone is five metres away and four entries read two, two, eight and eight metres. Two neighbours have something closer than the stone. The other two let sunlight through. We'd give this point half the direct sunlight.

What if we averaged the distances first? We'd get five metres. Comparing five with five can still only give us one yes or no answer. That's why the order matters. In the diagram, make five of the sixteen cells white. What fraction of the light gets through?

## Find the point where the tip disappears

Choose Tight taps. Each tap is a lookup in the map. In Isolate the display shows the amount blocked, so the white shape here is the shadow. Follow it out towards its narrow end. Switch to Wide taps without moving the sun or changing Map level.

The renderer combines five lookups, each already filtered by the graphics hardware. As you spread them out, neighbours on either side of the tip can see sunlight. Even a point right in the middle of the tip gets lighter. A broad part of the shadow still has neighbours entirely in shade.

## What should the player see?

If that shadow tells the time, keep the radius small enough to read the tip against the marks. A larger map might be worth its cost here. Widening the filter everywhere can't reproduce the way a real shadow stays crisp at contact and spreads out farther away.
