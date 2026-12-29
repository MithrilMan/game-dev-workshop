## Why a neighboring tile leaks into a sprite

Picture a sheet containing a red apple next to a green leaf. The apple mesh points to its rectangle through texture coordinates. Near that rectangle’s edge, filtering can combine texels from both sprites. At smaller mip levels, one sample covers an even larger patch of the original sheet.

Extend each sprite’s border color into a gutter and inspect the smallest intended display size. Packing assets together can reduce texture changes when the rest of the rendering state is compatible. It also ties their loading and resolution together, which matters if the leaf appears everywhere and the apple rarely does.

## Find the middle of one sprite

Imagine the four rectangles in the illustration filling an atlas with no gaps. The upper-left sprite takes half the width and half the height. Its center lies a quarter of the way across the sheet and a quarter of the way down. A mesh that samples the entire sheet by mistake puts the intersection of four sprites at its center.

To select one sprite, shrink its usual coordinate range to the size of its rectangle and offset it to the correct corner. Increase Sprite gap in the diagram. In the live example, Gutter reserves space inside each cell. The available spacing changes, so an actual packer needs to report the new interior rectangle for every sprite. Empty space and a border filled with repeated edge pixels serve different filtering needs.

## What happens when the icon scrolls?

Suppose a compass needle uses a scrolling pattern. On a standalone texture the sampler can wrap a coordinate beyond the right edge back to the left. Inside an atlas, the needle’s right edge may be only halfway across the image. Moving past it can immediately enter a neighboring symbol.

A shader can repeat the pattern in local coordinates before translating them into atlas coordinates, with care at the seam. For artwork that repeats constantly, keeping a separate tileable texture can be simpler. An atlas works especially well when a set of small images is drawn together at predictable sizes.
