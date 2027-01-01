## Take one step to the left

Suppose you choose the colour directly under the centre of that distant pixel. You happen to land on black. Take a small step and the centre lands on white. Keep walking and the far end of the hall starts sparkling, even though the floor is perfectly still.

Now imagine cutting a tiny window in a card and looking through it at the floor. If the window shows equal amounts of black and white, a steady grey is a reasonable way to represent the whole patch. How can the game find that average without visiting every square on every frame?

## Make a stack of smaller floors

Start with the sixteen-by-sixteen texture in the drawing. Each little stored colour is called a texel. Combine neighbouring texels in blocks of two by two, storing their average. The next picture is eight texels across. Repeat until there’s just one texel. This stack of progressively smaller images is a mip chain.

Set Texture frequency to two checks across. Even the tiny two-by-two copy can still show the pattern. Now go to sixteen checks across. Predict what happens in the very first reduction. Every block contains two light and two dark texels. They all give the same answer.

## Which copy would you put under the rook?

In the live study, choose Finest level and look for the small triangles on the nearest tiles. Follow the rows towards the far edge. Now choose Coarse level. What did you give up at your feet to simplify the distance?

This example forces one level across the floor. A game normally estimates how much texture a pixel covers by looking at how quickly the texture coordinates change across neighbouring pixels. That lets it choose different levels near and far, even on a single floor. It can blend between adjacent levels to soften the transitions.

## Look along the floor again

Raise Surface tilt. At a shallow viewing angle the little window can cover a long strip of floor while remaining narrow across it. A square average wide enough to handle that long direction can wash out detail sideways. If the floor looks soft only when you look along it, that’s a good reason to explore anisotropic filtering.
