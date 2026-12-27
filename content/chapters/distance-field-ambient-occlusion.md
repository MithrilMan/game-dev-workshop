## How a field can stand in for a rock

Imagine an invisible volume around a boulder. At each sampled position it stores an estimate of the distance to the surface. An occlusion query can use large distances to advance through open space and small distances to detect where the rock begins to obscure a direction.

This allows a nearby boulder to affect sky visibility after it leaves the camera view. The shape being tested is only as good as the stored field. A thin fence or deep slot may disappear at coarse resolution, leaving the nearby ground unexpectedly bright.

## What the circles actually measure

Pick one of the clearance circles under the overhang in the drawing. Its radius represents how far the nearest surface is from that sample point. Inside an ideal distance field the corresponding empty region is a sphere. The circle is the part of that sphere visible in the slice.

Consider a cone opening upwards from the ground. Close to the ground it covers very little width. Farther up, the same cone spans a much wider region. Comparing the clearance at a sample with that width gives a clue about how much of the bundle of directions might be blocked, even if its center passes beside the rock.

## Walk under a stone arch

A wide stone bridge can darken a path before the player sees the full arch. Orbit the camera while keeping a point beneath the center in view. The shape occupying the field stays put, so the estimate has a chance to remain stable across the turn.

Then replace a solid parapet with a thin lattice of bars. Inspect the distance field representation itself before changing the occlusion strength. A coarse volume might merge several bars into a continuous obstruction or miss them altogether. Strength can rescale the resulting darkening but cannot reconstruct those openings.
