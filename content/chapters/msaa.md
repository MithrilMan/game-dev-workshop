## A diagonal edge crosses half a pixel

Imagine four coverage locations inside one pixel. A triangle covers two of them and the background covers the others. Multisampling can retain separate coverage and depth information at those locations while often evaluating the triangle’s shader only once for the covered pixel. Resolving the samples produces a mixed edge color.

A sparkling highlight entirely inside the triangle presents another problem. All coverage locations may belong to the same surface, so extra coverage alone does little for the rapidly changing shader result. Compare a geometric silhouette and a detailed specular texture separately.

## A vote at each sample

Move Edge position slowly and choose one instant to freeze the drawing. On the left, ask whether the center dot falls on the purple side. The entire pixel has only one answer. On the right, count the dots on that side and divide by four. Three covered dots represent three quarters foreground and one quarter background in a simple equal-weight resolve.

If the foreground is white and the background black, that result corresponds to a linear value of 0.75. Its appearance on a display depends on the later encoding. The drawing enlarges one pixel and uses an easy-to-read pattern. Real devices can arrange the sample locations differently.

## Which edge did the renderer actually draw?

Imagine a cable modeled as a thin strip of triangles. As it crosses a pixel, its edges can pass between the sample locations. More coverage tests give the renderer a better chance of detecting the narrow strip. If it slips between every sample, it still disappears.

Now imagine a leaf painted inside a large rectangle. A shader can discard parts of the rectangle using a texture mask. If it makes only one discard decision for a whole pixel, the geometric coverage tests alone cannot describe the leaf’s outline. Converting opacity into a sample coverage mask is one way to address that different problem.
