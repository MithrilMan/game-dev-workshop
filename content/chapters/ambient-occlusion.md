## Why a stone can look like it floats

Return to the sword scene in the lab and cover the bottom of the pedestal. The sword still looks planted in its socket. Uncover the paving and look at the seam where the pedestal meets the ground. A very thin change in brightness can tell you whether the stone is carrying weight or hovering a finger’s width above the floor.

A cast shadow also helps, but it answers a different question. Picture moving a sun lamp from one side of the courtyard to the other. The long shadow swings around the pedestal. The narrow darkening at its base tends to stay put, because the visible fraction of the sky at that seam barely changes.

## A radius is a choice of scale

Put the divider across a column base. Set strength to zero and drag the divider. Both sides should agree. Raise strength and use the smallest radius. Look for tight darkening between adjacent blocks. Now increase the radius without touching strength. Larger architectural features start to contribute. Radius determines which neighbors count. Strength controls how much their presence affects the final picture.

The browser blends three images rendered in Blender. Two radii were actually sampled, so a setting between them shows an interpolation. Treat it as a way to study scale rather than a prediction of the exact result for a particular engine.

## When the dark edge tells a lie

Imagine painting a black stripe around the stone and then lifting it. The stripe would remain attached to the floor. A baked occlusion map can have exactly this problem with a moving prop. Screen-space AO can update every frame, but a pillar just outside the picture can vanish from its calculation. Ray-based alternatives can include that pillar at the cost of querying more scene data.

For a useful diagnosis, compare the unlit base color, the indirect lighting and the final composite. If the same seam is dark in all three, find out where the occlusion is already present before increasing it again.
