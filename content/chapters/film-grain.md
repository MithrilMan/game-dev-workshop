## Grain should have a scale

A film-like texture can break up very smooth gradients and give a digitally clean picture a rougher surface. Its apparent character depends on the size of the grains, how they vary between frames and how strongly they respond to different brightness levels.

Watch a quiet sky beside a detailed face. Frozen grain can look like grime on the display, while excessive animated grain can overwhelm skin detail or compression. Applying it after temporal reconstruction often helps preserve the intended pattern because the reconstruction no longer tries to remove it as noise.

## A flat sky and a busy stone

In the image comparison, set Grain low and sweep the comparison divider across the sky. Then find a stone with plenty of cracks and compare it at the same setting. The variation in the stone can disguise a pattern that is easy to spot in the sky. Raise Grain until it begins to compete with the natural texture on the stone.

The image comparison uses a repeatable, monochrome pattern. Adjusting Grain changes the strength of the same specks. In the live temple, hold Grain size and Sample index fixed to make the same test with Amount. Change only Sample index to move the specks. This gives you a stable comparison at a specific pixel. An animated grain pass could refresh the pattern for each frame and would need to be judged in motion as well.

## When noise has another cause

Imagine a dark room lit indirectly through a narrow window. A renderer estimating the light with very few samples may leave noisy patches on the back wall. As more samples accumulate in a stationary view, that variation can diminish. A grain pass added to the finished image can remain visible even after the underlying light estimate settles.

Try disabling the finishing effect before changing the lighting quality. A second check is to compare two captures at equal display size. A very fine pattern can vanish when one version is resized, making its lighting look cleaner even if both started with identical samples.
