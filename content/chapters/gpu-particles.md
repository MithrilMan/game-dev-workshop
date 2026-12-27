## What does the GPU actually do?

A blacksmith strikes an anvil. Hundreds of sparks fly out, but the game only needs one event to say that the hammer landed. That split between a meaningful event and many visually rich consequences is a good starting point for deciding where to run a particle system.

A particle is a small record. It can hold a birth time, position, velocity, size and color. The emitter initializes those records. A simulation updates them, while a renderer turns the results into points, textured cards, ribbons or meshes. A GPU simulation can keep this data close to the hardware that draws it.

## Predict the size of the shower

Set emission to 200 sparks per second and lifetime to 1,000 milliseconds. Once the stream settles, approximately 200 sparks should be alive. Check the estimate in the corner of the lab. Double the lifetime and you expect about 400. Now halve the emission. You are back near 200, but the plume looks different. Fewer sparks leave the source each second and older ones have time to travel farther.

That estimate assumes continuous emission, a fixed lifetime and no early death. A single explosion is a burst, so the number alive follows the burst schedule. A configured particle cap can also cut the stream short.

## When a smaller cloud costs more

Imagine replacing tiny sparks with large translucent smoke cards. Even with fewer particles, several cards may cover the same region of the screen. Each can shade many pixels before its contribution is blended with the rest. Moving simulation work to the GPU does little to solve that particular cost.

For a collision that has to change a score or damage a player, decide where the authoritative state lives. A CPU-side event can trigger the visual shower without waiting for thousands of particle positions to come back from the graphics device.

## What this lab demonstrates

The browser example runs a deterministic two-dimensional calculation on the CPU. You can inspect emission, aging and the distribution of sparks while paused. The illustration shows how the effect reads. Neither view benchmarks a GPU or the performance of a particular engine.
