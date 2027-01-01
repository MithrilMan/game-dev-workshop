## Give the ground a memory

Imagine a black map of the field viewed from above. Each time a boot lands, draw a white footprint at that location. We can keep this map out of sight. When the game draws the ground it reads the map and decides where the snow should look compressed.

The map is a render target when we draw into it and a texture when we read it back. Try adding Steps in the drawing. Here the ground is grass. Follow an early heel mark as you add the next one. What would happen if we cleared the map before each step?

## How much detail fits?

Suppose the field is twenty metres across and the image is a thousand squares wide. Each square, called a texel, represents two centimetres. A thirty-centimetre boot gets about fifteen texels along its length. A fine groove in the sole might fall between them.

You can see the same limit on the sword in the temple. The first drawing pass puts a whole camera view into a small target. A second pass reads that image and fills the screen with it. Choose Nearest read and inspect the steps along the blade. Can you smooth them without storing a single extra texel?

## Inspect the original

Choose Bilinear read. Now the display blends neighbouring texels. Switch to Isolate and toggle Bilinear filter while watching the grid. The magnifier reads the original target before filtering, so the individual blocks remain. Increase Linear scale to give the first pass more room for detail.

Back in the field I'd keep a detailed map near the player. To let fresh snow cover the tracks gradually, read the old map, fade the marks a little and write the result and new prints into a second target. Swap their jobs for the next update. Each step starts with a complete record of the previous one.
