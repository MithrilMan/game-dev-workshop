## Read the staircase

Suppose the handrail goes up one row of pixels every five columns. From the middle of any one step you see a perfectly horizontal edge. You have to follow it to the ends to find the clues that it's part of a slope.

Lengthen the highlighted run in the drawing. Look at the turns at its ends. The distance between them tells you something about the slope. If the edge rises one row over a longer run, the climb must be shallower.

## How much of a pixel belongs to the rail?

Imagine the true edge crossing the corner of a pixel. A little of the rail's colour mixed into the background could suggest that small overlap. Farther along the run, the rail might cover nearly the whole pixel. Applying the same blur everywhere would lose that difference.

SMAA first finds edges, searches along them and uses the pattern of distances and crossings to look up blending weights. That long name refers to using the shape of the pattern to infer detail smaller than a pixel.

## Follow the gold stripe

Compare Short search and Long search. Watch the ends of the horizontal steps in the right picture. You're looking at a close view of the gold stripe on a wing. With a longer search, more of the transition can vary along each run. Lower Coverage weight to zero and the original steps come back.

This study looks along the boundary between two rows. Near one end it brings a little colour down from above. Near the other it brings colour up from below. It assumes the stripe rises to the right. It leaves out SMAA's area tables and diagonal searches. The distinction matters when comparing results. Try a thin rail during a pan as well as a still wing. If pieces of the rail vanish between samples, a spatial pass working on that one image has very little evidence to work with.
