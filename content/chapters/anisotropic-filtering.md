## How much pavement fits in a pixel?

Imagine holding a little square frame at arm’s length and looking through it at the ground between your shoes. You can see a few inches of paving. Keep the frame the same distance from your eye and lift it until you can see the far end of the promenade.

What shape would you have to chalk on the pavement to mark out everything you can see through the frame now? Its far edge would be wider than its near edge. And if you held the frame just below the horizon, you might have to walk quite a way to draw that far edge.

A pixel on the screen gives the game a similar problem. The pixel has room for one color. To pick a sensible color, the game has to work out which part of the picture painted on the ground contributes to that pixel. We call that patch of the picture the pixel’s footprint.

## Why a perfectly good average can ruin the trim

Let’s put a narrow gold stripe down the length of the path. Zoom in on the image used to paint it and you can see the little squares it’s made of. Each square in a texture is called a texel. Our stripe is two texels wide.

Suppose a pixel halfway up the screen looks out along the stripe. It covers two texels across the path and sixteen along it. All thirty-two texels are gold. What color should the game put on the screen?

Here’s the snag. Games usually keep a stack of smaller, already filtered copies of a texture, called mipmaps. That way, if a single pixel covers a large area, the graphics processor can look up an average someone worked out earlier. Each time you go down a level, the copy shrinks in both directions.

Pick a level coarse enough to cover sixteen texels along the path in one square and you’ve also taken in sixteen across it. Fourteen of those columns are dark stone. You can see what that does to the gold in the diagram. We’ve turned the stripe sideways so you can count the cells along it.

## Could we use those same mipmaps differently?

Move Length on the path down to two texels. Both pictures now show the same little square of gold. Take it back up to sixteen and count the dots on the right. Imagine looking up the color under each of those eight dots using a finer mipmap, then averaging the eight answers.

Together the little squares cover the full length we wanted. Each one is narrow enough to stay on the stripe. We still get the benefit of averaging along the path, and the strip of gold stays gold.

That difference between directions is what “anisotropic” means here. Our patch is eight times as long as it is wide. That’s where a setting like 8× gets its name. In a game’s graphics menu the number usually sets a limit on the ratio the filter can handle. The graphics processor can do less work where the patch is closer to square. The exact sample pattern varies by hardware.

## Why do the checks still disappear?

Choose One lookup in the experiment. Start at the bottom of the mosaic and follow one of the gold lines toward the top. Where does it get hard to tell gold from turquoise? Switch to Up to twelve and look at that same spot again.

Now try to count the rows of checks near the far end. Even when you can make out the trim, you may have trouble counting the rows. A pixel that fits neatly between the edges of a gold line can easily take in several alternating cream and turquoise tiles along the path. A pale ribbon is a perfectly reasonable color for that mixture. Picking just one tile could make the path sparkle as the camera moves from frame to frame.

Try one more thing. Set Surface tilt to zero and move Lookup limit between its extremes. You’re looking squarely at the paving now. Which direction would need the extra samples? In this view the shader has no reason to favor either one.

## Would a bigger texture help?

Before asking the artist for a bigger file, walk right up to the trim and look straight down. If you can already see both gold lines and the turquoise between them, you know the image has that detail. Try changing the filter and looking down the path again.

If the lines are missing even at your feet, check which version of the texture the game has loaded. A game trying to save memory might have kept only the smaller copies. Once the colors have been mixed together in every available copy, no choice of where to sample them will bring the gold back.
