## Borrow light from a picture

Imagine estimating the light on a floor from a photograph of the room. You can see a brightly coloured wall nearby. It seems reasonable that some light from that wall would tint the floor. Crop out the wall and someone working from the smaller photograph has lost an important clue.

Move the frame across the coloured strip in the drawing. Watch the floor in the reference as the strip disappears. The real room hasn't changed. The estimate based on the cropped picture has.

## How much of the monitor do we need?

Choose Monitor visible. The example uses 32 places on the screen of the monitor as possible sources of light for the desk. Find the ring on the desk. As you increase Crop progress, watch the little white marks disappear and the cyan spill fade.

Choose Crop monitor, then increase Sample reach as far as it goes. Will the light come back? Try the reverse experiment too. Uncover the monitor and set reach to its minimum. This time the samples exist but they're too far away.

## Two ways to lose the blue

In a game the renderer can use the depth recorded at each pixel to work out where the nearby surfaces are. Hold a book between the camera and the monitor without blocking the light falling on the desk. Now those pixels describe the book. Even a source inside the frame can be lost.

The experiment isolates the crop and distance tests. It skips depth and previous frames. For a puzzle that depends on seeing the glow while looking down, I'd give the monitor a source of light in the level itself and use the screen estimate for extra colour.
