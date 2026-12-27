## A staircase can reveal a diagonal

Look at a magnified diagonal line on a pixel grid. The lengths of its horizontal runs and the points where neighboring edges meet provide clues about the continuous shape that produced it. SMAA searches those patterns and uses precomputed information to choose blending weights near the boundary.

Check a shallow diagonal and a small corner beside it. Preserving the corner while smoothing the long slope is harder than blurring both. The basic spatial pass uses one image, while additional SMAA variants can bring in more samples over space or time.
