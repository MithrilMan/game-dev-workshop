## Put individual pebbles down without a repeating stamp

Divide the ground into virtual cells and use each cell’s identity to choose a pebble image, position and rotation. At a given pixel the shader considers nearby stamps and blends the ones whose shapes overlap that point. The underlying ground can remain visible between them.

A large pebble can cross into the next cell. Checking only the current cell slices it at the boundary, while checking too many neighbors makes each pixel expensive. The maximum stamp size and the range of cells searched have to agree.
