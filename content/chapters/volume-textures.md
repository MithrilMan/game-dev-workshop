## A cloud you can slice from any direction

A two-dimensional texture answers a lookup across a sheet. A volume texture adds a third coordinate, so samples can describe density inside a cloud or temperature inside a simulation. Sweep a plane through the volume and each slice reveals a different cross section of the same structure.

A ray through the cloud can sample many such points and accumulate their contributions. Doubling resolution on all three axes multiplies the number of stored voxels by eight. Sparse storage, smaller volumes and repeated detail patterns can reserve memory for regions worth looking inside.
