## A staircase can reveal a diagonal

Look at a magnified diagonal line on a pixel grid. The lengths of its horizontal runs and the points where neighboring edges meet provide clues about the continuous shape that produced it. SMAA searches those patterns and uses precomputed information to choose blending weights near the boundary.

Check a shallow diagonal and a small corner beside it. Preserving the corner while smoothing the long slope is harder than blurring both. The basic spatial pass uses one image, while additional SMAA variants can bring in more samples over space or time.

## What can a run of pixels tell us?

Suppose a handrail rises by one pixel every five pixels across the screen. A short horizontal stretch between two changes in height could be part of a shallow slope. If the stretch turns sharply around a right angle instead, the corner may be a deliberate feature that should remain sharp.

Follow the marked run in the illustration to its ends. The edge map describes where neighboring samples differ. A search along the edge finds how far it continues and which way the crossing edges turn at its ends. For recognized patterns, the algorithm can use stored area estimates to decide how strongly the colors on each side should contribute.

## The neighboring pixel gets a share

Imagine a diagonal crossing only a narrow corner of a dark pixel. A little light from the bright side can suggest that partial coverage. Applying the same blend everywhere along the run would give the edge a uniform fuzzy border. Varying the weights lets a shallow slope progress more gradually across the grid.

On the live wing, compare Search distance one and ten at full Coverage weight. The model measures matching colors to either side and uses the difference in run lengths as a shortcut. It omits the precomputed areas and diagonal searches of the full method.

The spatial evidence has a limit. A thin rail can disappear between sample locations during a pan. An edge search has very little to work with in the missing section. When comparing two SMAA options, check whether either also uses samples from other frames or additional coverage positions.
