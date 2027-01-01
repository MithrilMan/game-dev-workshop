## What does the table know about a car?

Pause the game and use a colour picker on the stripe and the sky. Suppose you find a pixel in each with exactly the same amounts of red, green and blue. If you wrote those three numbers on two slips of paper and shuffled them, could you tell which came from the car?

That’s all the information a three-dimensional colour lookup table gets. Picture the cube above with a drawer at each grid point. Red tells you how far to go across, green how far to go up and blue how far to go back. Inside the drawer is the colour the artist wants you to use instead. Together those choices make up a colour grade.

## Follow one yellow-green square

In the picture below, find the white outline on each side. Turn Grade amount down to zero, then bring it up slowly. The square stays in the same place in the grid, even as its colour changes. The left square tells you what went into the lookup. The right one shows what came out.

These swatches show a handful of examples. A sky can contain thousands of subtly different colours. What happens when the exact shade you want falls between drawers?

## Try to make a sunset with eight colours

Choose Just the corners in the road study. With two positions along each of three axes, the whole table holds just eight results. Look above the horizon. Do you see eight flat bands?

The renderer can make intermediate colours. Halfway along an edge it takes half of each end colour. It can do the same across a face and through the cube. Blending along all three directions this way is called trilinear interpolation.

There’s still a catch. Imagine we want a strong green tint in the middle of a gradient and very little at either end. Knowing only the ends gives us no hint that we should add green in the middle. Choose Denser cube and watch the sky. Fourteen positions per axis give the same colour rule 2,744 places to record what it does. Turn Grade mix to zero and the choice of table stops mattering.

## Keeping the warning readable

More samples help reproduce a tricky grade. They still give our two identical yellow pixels the same answer. If the stripe must stay yellow, give the renderer a way to identify it, perhaps a separate mask. If every colour looks wrong, even with a table meant to leave colours alone, check that the artist and the game agree on how the input numbers represent colour.
