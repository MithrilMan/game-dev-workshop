## How four dots suggest a shade of gray

Imagine a two-by-two patch that can display only black or white. Light one pixel, then two, then three. Seen from far enough away those different fractions suggest intermediate brightness. A threshold pattern decides which locations change first as the requested shade rises.

Regular patterns can create an intentional printed texture. More irregular patterns can hide repeating structure, and a pattern that varies over time can integrate through temporal filtering. Inspect a still frame and a slow pan. A useful approximation in one can become conspicuous crawling noise in the other.

## Recover a gentle sunset

Follow the sky across the comparison. A smooth source gradient changes by very small amounts between adjacent pixels. After reducing the number of available values, many neighbors choose exactly the same shade. Eventually they all switch to the next shade along an obvious contour. Our eyes can follow that contour across a large quiet region.

Imagine a patch whose desired brightness falls a quarter of the way from one available level to the next. Give roughly one pixel in four the higher value and the other three the lower value. Averaged in the same linear brightness scale, that patch now has the intended value. Choosing which pixels receive the higher value determines the visible texture.

## Attach the pattern to a place

Put an ordered pattern on a fading character. Anchor the dots to the screen and the character moves through a stationary mesh of holes. Anchor them to the costume and the dots travel with the character, changing their projected spacing as it turns. A slow camera move makes the difference immediately visible.

Changing the pattern each frame offers another way to distribute the samples. A temporal reconstruction can combine them into a smoother transition where history is reliable. Watch a newly uncovered edge during a fast turn. With little useful history, the original grain can become visible just where the viewer is following motion.
