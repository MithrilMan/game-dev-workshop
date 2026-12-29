## What does the GPU actually do?

A blacksmith strikes an anvil. Hundreds of sparks fly out, but the game only needs one event to say that the hammer landed. That split between a meaningful event and many visually rich consequences is a good starting point for deciding where to run a particle system.

A particle is a small record. It can hold a birth time, position, velocity, size and color. The emitter initializes those records. A simulation updates them, while a renderer turns the results into points, textured cards, ribbons or meshes. A GPU simulation can keep this data close to the hardware that draws it.

## Predict the size of the shower

Set Birth rate to 200 sparks per second and Lifetime to 1 second in the temple. The stream includes births before the clock starts, so you can count about 200 active sparks even while paused. Double the lifetime and you expect about 400. Now halve the emission. You are back near 200, but the plume looks different. Fewer sparks leave the source each second and older ones have time to travel farther.

That estimate assumes continuous emission, a fixed lifetime and no early death. A single explosion is a burst, so the number alive follows the burst schedule. A configured particle cap can also cut the stream short.

## When a smaller cloud costs more

Imagine replacing tiny sparks with large translucent smoke cards. Even with fewer particles, several cards may cover the same region of the screen. Each can shade many pixels before its contribution is blended with the rest. Moving simulation work to the GPU does little to solve that particular cost.

For a collision that has to change a score or damage a player, decide where the authoritative state lives. A CPU-side event can trigger the visual shower without waiting for thousands of particle positions to come back from the graphics device.

## Where the spark positions come from

In the temple the CPU supplies a clock, the number of live sparks and shared settings. The GPU’s vertex shader works out each spark’s age and position from its birth order and a repeatable seed. Pause the stream and reverse Wind. An older spark two seconds into flight shifts twice as far as one a second old. No spark needs to know where its neighbor was last frame.

That shortcut has a cost. A collision that permanently changes a spark’s path would require a way to store or reconstruct what happened. Open the separate Effect lab to see a two-dimensional CPU calculation with floor bounces. Its Lifetime uses milliseconds, so 1,000 ms corresponds to one second in the temple. The two examples use different motion models and cannot establish a CPU versus GPU speed ratio.
