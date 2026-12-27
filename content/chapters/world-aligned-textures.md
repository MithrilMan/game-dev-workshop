## Walking a crate through wallpaper

Project a brick pattern using each surface point’s position in the world. Two wall modules meeting at a seam sample the same pattern there, even if their local UV layouts differ. Changing the scale of one module also leaves the apparent brick size consistent.

Now drag a loose crate through the same coordinates. As the crate crosses the stationary pattern, bricks appear to swim across it. Static architecture benefits from this shared frame of reference. Moving props often need coordinates attached to the object or a projection anchored to a moving origin.

## Choose a ruler and an origin

Suppose a stone pattern repeats every meter along a wall. A point one quarter of a meter from the world origin reads one quarter of the way along the image. A point two meters farther down the wall reaches the same part of the pattern. It makes no difference which wall module supplied either point.

Move Block position and watch a stripe cross the edge of the moving piece. Pick a location on the background grid and imagine a narrow slot there. As different parts of the block pass the slot, the sampled stripe at that world location stays the same. A local scratch painted onto the block would move through the slot instead.

## Should a painted line survive a rotation?

A horizontal tide mark across several harbor pilings belongs to a common water level. Its alignment can survive pilings with different heights and rotations. A painted inventory number belongs to an individual piling. It should stay readable on that piling even when the player drags it onto the pier.

A shader can combine the two by sampling the tide effect from world height and the number from the mesh’s texture coordinates. For the stone texture, a separate choice determines the projection direction. A world-space pattern can still stretch on a steep face if it uses only one projection.
