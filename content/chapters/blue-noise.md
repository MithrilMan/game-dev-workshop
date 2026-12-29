## Why some noise looks less blotchy

Scatter a small number of samples independently and some land in clusters while other areas stay empty. A blue-noise distribution suppresses much of that broad variation while retaining irregularity at fine scales. The resulting error often looks like fine grain instead of slowly varying patches.

Inspect a dim gradient with only a few available brightness levels. A well-chosen threshold texture can distribute the quantization choices across neighboring pixels. Repeating one small tile can reveal a grid. Changing tiles every frame also introduces a separate question about how the noise behaves over time.

## Look for the empty patches first

Both panels of the Minimum gap illustration have the same number of points. Squint until single dots blur together. The independent samples can form little dark holes and bright islands. In the spaced version a new point cannot sit arbitrarily close to one already placed. A blurred view therefore tends to contain fewer large variations in local density.

The term blue refers to where variation lies across spatial frequencies. A good blue-noise pattern has relatively little energy at low frequencies and more at higher ones. Enforcing a minimum spacing, as in this illustration, is one way to encourage that behavior. A perfect square lattice also has spacing but introduces a strong repeating direction.

The live tiles use a softer rule. For each new dot, try several positions and keep the one farthest from its closest neighbor, including neighbors across the seam. Even the best candidate can be close to another dot if all the choices were poor. The circled pair measures what spacing you actually achieved. It gives no guarantee about the full spectrum.

## One shadow sample per pixel

Imagine every pixel along a soft shadow edge testing just one position on a lamp. If neighboring pixels often choose similar positions, whole patches may decide the lamp is hidden and leave large blotches. Distributing the choices more evenly across a neighborhood can shift the error towards a finer texture.

A spatial filter then has an easier job collecting different answers from nearby pixels. A temporal filter also needs useful variation from one frame to the next. A beautiful pattern frozen on the screen can keep giving a stationary pixel exactly the same answer every frame.
