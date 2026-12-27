## What color should a moving character pick up?

A guard walks from a blue courtyard into a warm doorway. The nearby walls can use baked surface textures, but the guard carries its own moving mesh. Samples placed in the space the guard occupies can describe the incoming diffuse illumination at several positions and directions.

The renderer blends nearby samples as the guard walks. A single probe on the other side of a thin wall can tint the wrong room. Inspect the path at shoulder height and near the floor. Strong transitions need enough samples to describe both sides.

## A sample can remember direction

A single average color could tell a guard’s uniform that the doorway is warm. It would also light the back of the jacket as warmly as the front. A probe that stores a broad directional description of the light can make the side facing the courtyard cooler while keeping the side towards the fire warm.

A common representation uses a few coefficients called spherical harmonics. Think of these as weights for smooth patterns spread over a sphere. Together they can preserve a broad bright region overhead and a darker one underfoot. A small sharp image of a candle flame would require much finer directional detail.

## Move the sample path sideways

Adjust Object position in the illustration and notice how smoothly the two colors mix. Imagine repeating that walk a meter to the left, where a solid section of wall replaces the doorway. A blend based on proximity alone could still borrow warm lighting through the stone.

Place extra samples on the paths players actually use and inspect how the renderer connects them. In difficult layouts, separate regions or a visibility-aware solution may be needed. For a useful visual reference, carry a matte gray sphere through each room and compare it with a stationary gray patch beside it.
