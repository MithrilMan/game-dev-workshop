## Cut another slice

Imagine a loaf with a pocket of air inside. One slice shows a little hole. The next shows a larger one. Lay the slices back in order and you can start to picture the shape of the pocket.

Move the coloured plane in the drawing. The enlarged section grows and shrinks as you pass through the same object. A small patch on one slice takes on a different meaning once you've seen its neighbours.

## Put a number at every address

An ordinary texture gives you a grid of samples. Stack grids in depth and each little volume element is called a voxel. The live example stores one density value at each of 32 positions across, 32 up and 32 deep. That's 32,768 values in the cube.

Compare First layer with Last layer at the same threshold. Where has the bright patch gone? Scrub Slice index slowly through the middle and look for the two lobes. Now hold the plane still and raise Density threshold. The outline picks out places near the chosen density. It can disappear even though you haven't moved the plane.

## What lies between the slices?

Imagine the same spot in two adjacent layers holds dense fog in one and clear air in the other. Halfway between them you could blend the two values. That's useful when the camera travels smoothly through the cloud. The slider here stops at the centre of each stored layer so you can examine it directly.

To see the whole cloud from outside you'd need another step. A renderer can follow a ray from the eye, asking for density at many points and combining their effects on the light. The texture gives it somewhere to look up the answers.
