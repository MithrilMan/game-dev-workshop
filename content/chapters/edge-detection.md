## Which differences deserve a line?

Consider a red stripe painted on a flat white door. A color filter finds a strong border at the stripe. A depth filter sees one flat panel. A filter comparing surface directions may pick out the beveled handle while ignoring the paint entirely.

This choice determines what the player learns from an outline. Combine depth and normal differences to describe shape, or include color when printed patterns should get ink too. Lowering the threshold reveals small changes everywhere. Test on a moving, textured background where harmless fluctuations can turn into crawling marks.

## What a filter sees as it crosses the door

Imagine a row of brightness samples with values of twenty, twenty, eighty and eighty on a scale of a hundred. A comparison spanning the middle sees a change of sixty. Slide it onto the uniformly bright region and the change falls to zero. Reverse the order of the samples and the change reverses direction, yet the boundary remains equally strong.

A Sobel filter extends that idea into a small neighborhood. It weights differences across the image in two directions. Combining the strengths gives an edge response even on a diagonal. A cutoff can turn that graded response into a decision about where to place ink.

## Choose the width of the inspection

Look at the inner painted shapes in the illustration. Moving the comparison samples farther apart can make a single border affect a wider strip of pixels. It can also skip over a thin painted stripe when both samples land on the same background color.

Try rendering a picket fence against an open field. Start close enough to see the grain, then back away until individual slats become thin lines. If the drawing gains more ink than wood, distinguish the search for boundaries from the decision about how thick to draw them. A clean edge mask can be widened separately after detection.
