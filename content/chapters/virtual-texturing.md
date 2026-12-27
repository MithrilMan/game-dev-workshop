## A huge map viewed through a small window

From a rooftop you need a small, detailed patch of concrete near your feet and broad, blurry regions of the distant city. A virtual texture divides each resolution level into pages. A lookup translates the requested region to a slot in a smaller pool of resident data.

Turn abruptly and some high-resolution pages may still be traveling from storage. A coarser resident page can cover the gap until detail arrives. If the pool cannot hold the working set, pages repeatedly evict one another and the same patches keep sharpening and softening.
