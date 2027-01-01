## What does half muddy look like?

Take a brush loaded with thin brown paint and run it over a photograph of cobbles. You’ll still see the stones through the brown. Now imagine pouring a bucket of mud over the actual road. You might see bare stone beside a patch of mud so thick you can’t see the road at all.

Both pictures could contain about the same amount of brown. The difference is where it ends up. A game artist often wants to paint the general path of a trail without tracing the outline of every cobble along the way.

## Which stone will disappear first?

The drawing shows a slice through the road. Find the short stone marked 1 and the taller one marked 2. Bring the mud level all the way down and then raise it to halfway.

On the left, the same fraction of brown goes onto every bit of stone. On the right, imagine drawing a line across the road at the surface of the mud. Everything below the line gets covered. By halfway, one crown has gone under and the other is still clear. Keep going until you can just hide the taller one.

## Turn the side view into a picture from above

The game needs a way to ask how high the stone is at each point. A small image called a heightmap can store that answer, with dark values for the deep cracks and light ones for the crowns. The live example generates those heights from a pattern instead of loading an image.

Choose Low silt. Find a narrow amber seam and follow it around one dark stone. Where would you expect that seam to widen first? Switch to Rising silt. The warm colour spreads onto the lower shoulders, leaving islands of dark rock. The percentage tells you the height the silt has reached on the model’s scale. It doesn’t tell you how much of the picture will be brown.

Now leave the level alone and move Transition width. At the narrow end, points just above and below the chosen height look quite different. Widen it and a band of intermediate heights gets some of each material. The edge softens while the layout of the stones stays put.

## How close will the player get?

From a rider’s seat the colours and the way the light catches the stones might be enough to sell a muddy road. In the example, shading does all that work on a flat surface. A player lying down beside it would see a flat edge.

Suppose the game lets you track someone by their footprints. The blend can tell you where there’s mud to step in. You still need a way to remember which boot pressed down there and what mark it left behind.
