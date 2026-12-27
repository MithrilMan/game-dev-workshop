## Turn a straight texture into a ring

Subtract the desired center from a point on a square. The length of that offset gives a radius and its direction gives an angle. Use these as the two texture coordinates and a horizontal strip can wrap around a portal while its rows run from the center to the rim.

Slide the angular coordinate to rotate the marks or animate the radius to make energy travel outwards. Inspect where the angle wraps back to its starting value. The ends of the strip must meet cleanly. The center also squeezes many directions into very little space.

## Find the labels on a dial

Follow the column containing the highlighted square in the rectangular grid. Every point on it shares an angular coordinate. On the circular grid those points lie on one spoke, from the hub to the edge. A horizontal row shares a radius and becomes a ring. This correspondence lets an artist draw the marks of a dial in a straight row before wrapping them around a clock.

An equal angular width covers more physical space towards the rim. A spoke that looks fine at the hub can become a broad wedge outside. To keep lettering legible, reserve a narrow band near the rim where that change of scale is small.

## What reaches the center?

Imagine a portal texture containing a recognizable arrow at the start of the strip. Animate it towards smaller radii. Its available circumference shrinks on the way in, forcing all the angular detail into fewer pixels. At the exact center there is no preferred direction for a lookup.

A soft central disk can cover that singular point and keep fine marks from sparkling around it. Inspect the result on a wide rectangular display too. Equal steps along the two normalized screen axes correspond to different pixel distances unless the mapping accounts for aspect ratio.
