## Watch one pixel change its mind

Imagine the kite drifting down a fraction of a pixel. If you test only the centre, the entire pixel changes colour at the instant the edge passes that point. A whole row of those decisions makes a staircase. In motion, the steps seem to crawl along the edge.

Move Edge position slowly in the drawing. Watch the single dot in the first square. In the other square, stop when three of the four dots are white. What does the little colour swatch beside them look like?

## One colour from four answers

Each white dot is a position covered by the triangle. Imagine that three positions see the fabric and the fourth sees sky. Give the four answers equal weight and you get three parts fabric to one part sky. Combining the samples to produce a pixel colour is called resolving them.

There’s a useful saving here. The renderer can often calculate the colour of the fabric once for this pixel and use it at all the positions the fabric covers. It still keeps track of coverage and depth at individual positions, so another triangle could appear in front of some of them.

## Look along the whole edge

In the grid study choose Single center. Follow one horizontal step in the gold edge from left to right. Both sides make the same abrupt jump. Switch to Eight positions and look for the cells that now contain intermediate colours on the right.

Change Edge angle. Which steps stand out now? This shader deliberately magnifies the pixels and uses its own pattern of test points. The setting controls that pattern, independently of how many samples your browser uses to draw the canvas.

## What about the string?

Imagine the string is a very thin strip of triangles. More positions give you more chances to catch it, but the strip could still slip between all of them.

Now imagine a bright glint moving across the middle of the fabric. Every position already agrees that the pixel belongs to the kite. Testing that question more often won’t tell you how bright the glint should be. When you see shimmer, check whether it follows a geometric edge or lives inside the surface.
