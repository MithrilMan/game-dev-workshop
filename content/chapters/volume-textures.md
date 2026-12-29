## A cloud you can slice from any direction

A two-dimensional texture answers a lookup across a sheet. A volume texture adds a third coordinate, so samples can describe density inside a cloud or temperature inside a simulation. Sweep a plane through the volume and each slice reveals a different cross section of the same structure.

A ray through the cloud can sample many such points and accumulate their contributions. Doubling resolution on all three axes multiplies the number of stored voxels by eight. Sparse storage, smaller volumes and repeated detail patterns can reserve memory for regions worth looking inside.

## A single slice can be misleading

Move Slice through the six layers in the drawing. The turquoise cross section grows and then shrinks. One small patch could represent the tip of a large rounded cloud or the whole of a small wisp. The adjacent layers reveal which interpretation fits. The third texture coordinate lets the renderer ask for any of those locations.

Consider a point halfway between two slices. One has a dense patch at that horizontal location, while the other contains clear air there. Linear interpolation along depth can return an intermediate density. In a 3D texture the renderer can also blend across neighboring positions within each slice. The live study places its plane at the center of each of 32 layers. Stepping Slice index lets you compare those stored sections directly. It skips the spaces between layers where you would see the depth interpolation.

## A stack of pictures or a volume?

A texture array can hold a collection of separate images. Switching between character portraits in such an array should never mix one face into the next. In a volume the continuity between layers is often the whole point. A camera moving through fog should pass smoothly between stored cross sections.

Try sampling a sharply bounded sphere of density at a low resolution. Filtering can smooth the transition between voxels but it cannot restore a small cavity that was absent from every stored sample. A few finer samples at the boundary may matter more than extra detail deep inside the sphere.
