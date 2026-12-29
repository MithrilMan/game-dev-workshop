## Fit a cave and its entrance on one display

The radiance outside a cave can exceed the radiance inside by a huge factor. A display has a finite range for showing both. A tone curve allocates screen brightness to scene values, often keeping useful contrast in middle tones and gradually compressing bright highlights.

Hold exposure fixed and compare two curves. Look for detail in the clouds, separation in the stone shadows and changes in skin color. A smooth highlight transition can preserve differences that a simple cutoff would erase. Once values have been clipped upstream, a later curve cannot recover them.

## Three patches above white

Imagine three bright patches with scene values of two, four and eight after exposure. Suppose the output range ends at one. A simple cutoff sends all three to one, so a cloud with those internal values becomes a flat white shape. No amount of contrast adjustment applied afterwards can distinguish the three original patches.

A simple teaching curve divides each input by one plus itself. Two becomes about 0.67, four becomes 0.80 and eight becomes about 0.89. The values still fit inside the output range and the patches remain ordered. The shrinking gaps illustrate the compromise. The brighter the region, the less output contrast is left for another doubling of light.

## What to inspect at the cave mouth

Change Compression in the illustration. Count how many of the brightest steps you can distinguish, then look at the middle steps. Keeping detail in the brightest section may change the apparent separation elsewhere. The live temple adds a White point control to that teaching curve. At full Compression, setting White point to six maps a channel value of six to one. Lower it to one and values above one lose their separation again.

Now imagine carrying a torch into the cave. Raising exposure to reveal a carving also pushes the entrance farther into the compressed region. A curve determines how values are distributed once they reach it. Exposure controls where the scene values enter that curve.
