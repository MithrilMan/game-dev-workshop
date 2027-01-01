## Make a picture of distances

Imagine a lamp facing a wall. Instead of recording colours, take a picture from the lamp where every pixel records how far away the first surface is. That's a shadow map.

Follow the two lines to A and B in the drawing. The wall is six metres away on each one. Raise the blocker until the distance stored for B changes. Does anything about the wall itself need to move?

## Compare two distances

When the game draws the wall from your seat, it can find where B would fall in the lamp's picture. B is six metres from the lamp, but the map says something got there first, at three metres. B misses the direct light. A still receives it. A distance measured from your seat wouldn't answer the question.

Choose Coarse map in the temple. Look at the shadows on the tiles just left of the dial. Switch to Fine map. The sun stays in place. The number of samples across its picture rises from 64 to 2,048. Try Light map and move Map level yourself. Bright areas in this view represent surfaces nearer the light.

## When the dial looks striped

A single square in the map can cover several points on sloping stone. Their distances differ a little, so one part of the stone can appear to block another. A small allowance in the comparison, called a bias, can hide those false shadows. Too much and a real shadow can pull away from the foot of the sword.

If you need to read the time from the tip, check how much of the map is actually spent on the dial. The same number of samples covers it in much finer detail when the light's view includes less empty courtyard.
