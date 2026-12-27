## How to keep a current from stretching forever

Push a texture along a velocity field. At first a stripe bends neatly around a rock. After a while neighboring samples have traveled so far in different directions that the stripe becomes a long smear. Resetting the displacement abruptly would make the whole river jump.

One common solution runs two offset animation phases. Blend towards the second sample while the first returns to its starting position, then trade roles. The flow map supplies local directions. The timing and blending scheme decides how long a particular patch of texture stays recognizable.
