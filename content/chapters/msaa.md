## A diagonal edge crosses half a pixel

Imagine four coverage locations inside one pixel. A triangle covers two of them and the background covers the others. Multisampling can retain separate coverage and depth information at those locations while often evaluating the triangle’s shader only once for the covered pixel. Resolving the samples produces a mixed edge color.

A sparkling highlight entirely inside the triangle presents another problem. All coverage locations may belong to the same surface, so extra coverage alone does little for the rapidly changing shader result. Compare a geometric silhouette and a detailed specular texture separately.
