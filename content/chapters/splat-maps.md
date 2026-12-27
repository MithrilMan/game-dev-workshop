## Reading a landscape as ingredient weights

At one location a terrain mask might hold three quarters grass and one quarter exposed earth. The shader looks up the grass and earth materials at their own texture scales and uses those weights to combine them. The painted map can be much coarser than individual blades or stones.

Check what happens where three paths meet. Normalized weights share a fixed total, so increasing one can reduce the others. Some systems reserve a background layer for any remaining weight. Knowing that convention explains why painting a road can unexpectedly erase a nearby patch of moss.
