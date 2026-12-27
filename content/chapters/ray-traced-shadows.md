## How many points on the lamp can see the floor?

Trace from a floor point towards a sampled position on a lamp. If the path meets a chair first, that sample contributes no direct light. Repeating the test over the area of the lamp estimates how much of it remains visible through the chair legs.

Near the shadow edge successive samples may alternate between visible and blocked. With few rays that uncertainty appears as speckles. Follow a moving chair to inspect how the denoiser trades a stable penumbra against the risk of leaving a faint old shadow behind.

## The receiver votes on the light

Watch the orange and turquoise segments in the illustration as you change Ray count. Each represents one possible connection from the receiving point to a location on the emitter. A blocker beyond the light cannot interrupt such a segment. A thin wire just in front of it can, even if the wire is invisible to the main camera.

Imagine sampling eight positions uniformly across a small panel and reaching six. When the positions contribute about equally, that suggests roughly three quarters of the unobstructed contribution. A large tilted panel can give different positions very different importance, so a renderer may also account for distance, orientation and how each sample was chosen.

## What happens when a lamp shrinks?

Reduce the panel towards a single luminous point. All sampled directions approach the same line, leaving little partial visibility to estimate. The geometric edge becomes sharply defined even with an expensive tracing method. Softness follows from the source and blocker geometry.

Try a row of parallel chair legs with a broad panel. Narrow slits between them can leave complicated patches of partial shadow. A filter may blur the slits together. Compare a still reference with many rays against the moving version before changing the panel size to compensate.
