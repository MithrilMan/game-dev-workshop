## One tree mesh, a forest of placements

A renderer can keep one set of trunk and branch vertices and supply many transforms describing where copies belong. Per-instance color, scale or wind phase gives each tree a little individuality while the mesh and much of the rendering setup stay shared.

Walk into the canopy and look up. Thousands of overlapping leaf cards can still cover the same pixels repeatedly. Instancing reduces repeated submission work but leaves that shading cost. Grouping by region also matters because a distant valley should be easy to exclude when it leaves the view.
