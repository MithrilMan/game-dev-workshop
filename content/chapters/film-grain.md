## Grain should have a scale

A film-like texture can break up very smooth gradients and give a digitally clean picture a rougher surface. Its apparent character depends on the size of the grains, how they vary between frames and how strongly they respond to different brightness levels.

Watch a quiet sky beside a detailed face. Frozen grain can look like grime on the display, while excessive animated grain can overwhelm skin detail or compression. Applying it after temporal reconstruction often helps preserve the intended pattern because the reconstruction no longer tries to remove it as noise.

## A flat sky and a busy stone

Set Grain low and sweep the comparison divider across the sky. Then find a stone with plenty of cracks and compare it at the same setting. The variation in the stone can disguise a pattern that is easy to spot in the sky. Raise Grain until it begins to compete with the natural texture on the stone.

The lab uses a repeatable, monochrome pattern. Each adjustment changes the strength of the same specks. This gives you a stable comparison at a specific pixel. An animated grain pass could refresh the pattern for each frame and would need to be judged in motion as well.

## When noise has another cause

Imagine a dark room lit indirectly through a narrow window. A renderer estimating the light with very few samples may leave noisy patches on the back wall. As more samples accumulate in a stationary view, that variation can diminish. A grain pass added to the finished image can remain visible even after the underlying light estimate settles.

Try disabling the finishing effect before changing the lighting quality. A second check is to compare two captures at equal display size. A very fine pattern can vanish when one version is resized, making its lighting look cleaner even if both started with identical samples.
