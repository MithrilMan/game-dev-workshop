## Why a neighboring tile leaks into a sprite

Picture a sheet containing a red apple next to a green leaf. The apple mesh points to its rectangle through texture coordinates. Near that rectangle’s edge, filtering can combine texels from both sprites. At smaller mip levels, one sample covers an even larger patch of the original sheet.

Extend each sprite’s border color into a gutter and inspect the smallest intended display size. Packing assets together can reduce texture changes when the rest of the rendering state is compatible. It also ties their loading and resolution together, which matters if the leaf appears everywhere and the apple rarely does.
