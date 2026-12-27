## A huge map viewed through a small window

From a rooftop you need a small, detailed patch of concrete near your feet and broad, blurry regions of the distant city. A virtual texture divides each resolution level into pages. A lookup translates the requested region to a slot in a smaller pool of resident data.

Turn abruptly and some high-resolution pages may still be traveling from storage. A coarser resident page can cover the gap until detail arrives. If the pool cannot hold the working set, pages repeatedly evict one another and the same patches keep sharpening and softening.

## Follow one lookup into the cache

Pick one of the highlighted squares in the diagram. Its location on the large image gives the page address and the sample’s position inside that page. The page table supplies a slot in the smaller physical cache. Combining the slot with the position inside the page tells the renderer exactly where to read.

The neighboring slot may contain a piece of a distant mountain. Ordinary texture filtering near the page edge could accidentally mix that mountain into the pavement. A border containing texels from the page’s actual virtual neighbors lets local filtering continue across the join. Those borders take up space in the cache too.

## A second trip down the street

Follow the same route twice, then stop in front of one shop sign. If the letters become sharp and stay sharp on the return trip, the first blur may have come from waiting for the right pages. If the letters keep softening and recovering even while nearby signs alternate in sharpness, investigate the pool occupancy.

The same address scheme can serve pages arriving from disk or pages rendered from scene materials on demand. In the first case, storage and transfer matter. In the second, producing a missing page can itself consume rendering time. Inspect the source of the pages before deciding which budget needs attention.
