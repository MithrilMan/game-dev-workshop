## A second view of the bridge

Imagine putting a camera high above the bridge, looking down along the rays of the sun. For each pixel you write down how far you can see before you hit something. Sometimes you hit the paving. Sometimes a post or the handrail gets in the way first.

That record of distances is a shadow map. When the game draws a particular stone, it can look up the stone’s position in the sun’s picture. If the record says the light hit something closer, that patch of stone is in shadow.

Now try to fit the entire road to the castle into one small picture. A single pixel might have to cover more ground than the width of a post. The game could look straight through a gap on either side of the post and never record it. How would it know to draw a stripe on the ground later?

## Count the missing stripes

Choose Split at 12 m. In the live study you’re looking at two pieces of the same bridge. The middle post on the left is six meters from the player. Its twin on the right is 66 meters away. We’ve enlarged both views to the same scale so you can see what happens to a shadow you’d normally have to squint to make out.

The first map covers the first 12 meters. The second covers the remaining 60 meters of our 72-meter bridge. Each map has 80 columns along the bridge. A pixel in a texture like this is often called a texel. Here the near texels measure just 15 centimeters along the road. The far ones are 75 centimeters across.

How many of the five posts on the left cast a stripe? Now look at the other railing. You can see the shadow of the horizontal bar, apparently hanging in midair.

The diagram zooms in on the middle post of each railing. The gold rectangle is 28 centimeters wide. Each dot is a place where the game checks what the sun can see. On the left at least one dot has to hit the post. On the right the post fits between neighboring dots. The long bar running across the tops of the posts still crosses plenty of them.

Try moving the split to 58 meters. Both maps keep their 80 columns. Now the near map has to stretch over most of the bridge, while the far map gets to spend all its columns on the last 14 meters. Switch to Split at 58 m in the live scene. All five stripes appear under the far railing. On the near side only two survive, and look how thick they’ve become. Even a narrow post can put a whole column of paving in shadow if the sample lands on it.

## Why give the nearby posts special treatment?

Look down at your boots. From here one paving stone might fill the bottom of your screen. The same stone near the castle gate might take up only a few pixels. When you see a staircase along the edge of a shadow, what matters is how big each step looks from where you’re standing.

That’s why games often use several cascades with a short first range and progressively longer ones beyond it. The illustration shows three. Our experiment uses just two to make the trade easy to see. Try increasing Map width. Those missing stripes can come back even without moving the boundary. The catch is that doubling both dimensions gives the game four times as many texels to store per map.

On our straight bridge the sun shines across the road, so we can divide a length by a number of columns and get an exact spacing along the road. A game in an open valley has more work to do. It divides the space visible to the player into slices, then looks at each slice from the sun’s direction to work out how much ground its shadow map has to cover.

## Why do shadows change while you walk?

The ranges follow the player. As you approach the castle, a post can leave the territory of one map and enter the next. If one map missed the post and the other caught it, the stripe pops into existence at the boundary. Watch for several nearby shadows changing at about the same distance ahead of you.

A game can hide much of that sudden change by letting the ranges overlap a little. In the overlap it checks both maps and gradually blends their answers. A missing stripe can fade in instead of appearing all at once.

You can still get a different kind of flicker well inside one range. If the grid slides as you move, even a small shift can make a sample land first on a post and then in the gap beside it. Some renderers move the grid in whole texel steps to keep it aligned with the scenery. The sun hasn’t moved in either case. What changed was where the game chose to measure the shadow.
