## Put a second light in the shadow

If the wedge were a hole in the fog, a lamp inside it would have very little mist to light up. If the sign merely blocks the first lantern, the second lamp could make the same patch glow.

Change Shadow weight in the drawing. Follow the air just below the grey bar. The amount of mist stays the same on either side of the shadow. The light reaching it changes.

## Look through the alley one layer at a time

Imagine three pockets of fog between you and a doorway. The nearest one is dark, the next catches the lantern and the last is in shadow. All three can obscure the doorway. The bright one also sends light towards your eye, and some of that light is lost in the first pocket.

The live example divides the view into little boxes called cells. Each holds an estimate of density and light. Looking into the picture, the shader combines the contributions of 24 layers, keeping track of how much you can still see through the layers in front.

## Why is the shadow shaped like stairs?

Compare Coarse grid and Fine grid. Follow the diagonal below the block. The boxes get smaller across the image, so they can describe the sloping edge more closely. The grid is twice as wide as it is high. Double the rows and you double the columns too. That's four times as many cells even before you touch the depth.

Try removing the shadow at the fine setting. If the wedge disappears while the block and the glow remain, you have a useful clue for the alley. Check the way the fog receives shadows before changing its density.
