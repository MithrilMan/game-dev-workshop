## Find the skyline from the floor

Imagine a tiny observer standing on a paving stone and looking along one direction. A nearby step blocks the lower part of the sky. A taller wall behind it matters only where it raises the visible horizon farther. Horizon-based occlusion tracks these limiting angles through samples in the depth image.

Repeat the search along several screen directions and combine their contributions relative to the surface orientation. Widely spaced samples can jump over a thin rail. Even a very dense search has no direct evidence for a wall hidden behind the first visible depth layer.

## Height alone cannot pick the blocker

Look along a level terrace at two walls. One rises a meter above the observation point and stands a meter away. The other rises two meters but stands six meters away. The first top is seen at forty-five degrees above level. The taller one rises by less than twenty degrees in the view. From this point the nearer wall sets the skyline.

Change Ridge height in the illustration. Follow the line that just clears the nearer obstruction. A farther peak affects that horizon only once it rises beyond the line. This helps explain why adding another object behind a solid bench can have almost no effect on a patch of ground next to it.

## A skyline in many directions

Imagine turning around while crouched at that point. A long wall blocks a broad range of directions. A single post of equal height at the same distance occupies a much narrower range. Searching several directions lets the method tell those situations apart.

A narrow post can fall between directions, or between two steps along one direction. Rotating the sample pattern across nearby pixels can spread the error into a fine texture. Smoothing that texture reduces noise but can also erase a genuine thin contact.
