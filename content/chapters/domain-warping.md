## Bending a contour without moving a vertex

Start with equally spaced lines painted on squared paper. At each point use a slowly varying vector to look up ink from a slightly different position. Neighboring lookups move together, so straight bands curl into wood grain or veins of marble.

The displacement field determines the bend, while the original pattern still determines what appears inside it. Inspect the two separately. A very strong warp can fold several regions onto the same source and squeeze many lines into one pixel, creating sharp knots or shimmer.

## A constant offset only slides the paper

Choose three neighboring points across a row of the input grid. If each looks two squares to the right, the entire pattern shifts and every interval keeps its width. Now leave the outer two fixed and send the center point half a square to the right. One interval grows and its neighbor shrinks.

Increase Displacement and follow a row in the warped grid. A curved row tells you how a whole family of neighboring positions changed together. Even a modest offset can cause severe stretching if its direction reverses over a very short distance. Both the size and spatial rate of the change matter.

## Keep a vein and its ridge together

Imagine a marble floor with a bright mineral vein and a slight raised ridge following it. Feed the same warped coordinates into the color pattern and its height source. Both features bend around the same knot. Warp only the color and a moving lamp can reveal a straight ridge crossing the curved white vein.

The order also changes the result. Distorting the coordinate before generating evenly spaced lines produces changing line spacing. Adding brightness after generating the lines leaves their positions intact. Use a simple grid as a temporary input when the final stone is too busy to reveal which operation caused a pinch.
