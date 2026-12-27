## A cable thinner than one pixel

A distant cable can hit the sample point in one frame and miss it in the next. Temporal anti-aliasing deliberately varies the sample position slightly between frames. After aligning earlier results with the current view, the renderer can accumulate evidence of how much of the pixel the cable covers.

Move a bright character in front of it. History from the cable now belongs to a different surface and must lose influence quickly. Excessive reuse produces trailing edges, while aggressive rejection brings back shimmer. Examine slow pans, fast movement and newly uncovered areas separately.
