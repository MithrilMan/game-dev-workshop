## Why a stone can look like it floats

Look at the sword in the temple. Cover the bottom of the pedestal with your hand. The sword still looks planted in its socket. Uncover the paving and look at the seam where the pedestal meets the ground. A very thin change in brightness can tell you whether the stone is carrying weight or hovering a finger’s width above the floor.

A cast shadow also helps, but it answers a different question. Picture moving a sun lamp from one side of the courtyard to the other. The long shadow swings around the pedestal. The narrow darkening at its base tends to stay put, because the visible fraction of the sky at that seam barely changes.

## A radius is a choice of scale

Choose Compare in the live temple and put the divider across a column base. Set Strength to zero and drag the divider. Both sides should agree. Raise Strength and use a small Sample radius. Look for tight darkening between adjacent blocks. Now increase the radius without touching strength. Larger architectural features start to contribute. Radius determines which neighbors count. Strength controls how much their presence affects the final picture.

Switch to Isolate. Dark areas have more estimated occlusion. The live shader reconstructs nearby points from camera depth and gives closer neighbors more influence. The Samples control sets how many positions it checks. For clarity the mask darkens the combined image here, including direct light.

## Compare two ways of finding nearby surfaces

The separate Effect lab uses three images rendered in Blender. One has no occlusion and two use radii of 36 and 150 centimeters. In these renders occlusion affects only the ambient lighting. A setting between those radii blends the results, so it can show how scale matters without tracing fresh rays. The live temple recalculates its screen-space estimate for every view.

## When the dark edge tells a lie

Imagine painting a black stripe around the stone and then lifting it. The stripe would remain attached to the floor. A baked occlusion map can have exactly this problem with a moving prop. Screen-space AO can update every frame, but a pillar just outside the picture can vanish from its calculation. Ray-based alternatives can include that pillar at the cost of querying more scene data.

For a useful diagnosis, compare the unlit base color, the indirect lighting and the final composite. If the same seam is dark in all three, find out where the occlusion is already present before increasing it again.
