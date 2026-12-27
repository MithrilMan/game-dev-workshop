## How to keep a current from stretching forever

Push a texture along a velocity field. At first a stripe bends neatly around a rock. After a while neighboring samples have traveled so far in different directions that the stripe becomes a long smear. Resetting the displacement abruptly would make the whole river jump.

One common solution runs two offset animation phases. Blend towards the second sample while the first returns to its starting position, then trade roles. The flow map supplies local directions. The timing and blending scheme decides how long a particular patch of texture stays recognizable.

## Read the amber streaks as a clock

At the start of the illustration, the amber marks lie in the same column. Increase Advection time and compare the middle row with those near the banks. Their different travel distances over the same interval describe the speed profile. Connect the marks mentally to see what would happen to a thin stripe of foam crossing the river.

A uniform offset would keep that stripe straight. Where the middle moves much faster than the banks, the stripe develops a long bend. Increasing the time exaggerates the separation between neighbors even when the underlying vector field is perfectly steady.

## Hide a reset without hiding the flow

Imagine two transparent sheets carrying the same painted streaks. Start one halfway through the other’s cycle. As one sheet reaches its most distorted state, fade it away and let the other carry the picture. The invisible sheet can then return to its starting coordinates. Staggering their resets avoids moving the whole picture backwards in a single frame.

Watch a bright patch for several cycles. If the water grows dull whenever the two copies are equally visible, averaging has reduced their contrast. Distinctive leaves or pieces of debris may even appear twice. Use a separate tracked object for a leaf that players need to follow.
