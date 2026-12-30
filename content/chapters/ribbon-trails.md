## Yesterday’s position becomes today’s tail

Follow the tip of a sword through a swing. Each recorded position adds a point to a history. Connect successive samples with a strip and fade its oldest end. The curve tells the viewer which way the blade traveled even when the current pose is hard to parse.

A fast turn with too few samples creates straight chords through the arc. A stationary blade can accumulate many nearly identical points. Sampling by movement and time can address both. A teleport introduces a different problem. The weapon never occupied the space between the two recorded poses.

## Read the ladder inside a slash

Lower Samples until the two curves in the drawing break into obvious straight segments. Each crossbar stands for a recorded blade orientation. The outer line joins the tip positions. The inner line joins points closer to the hand. Connecting adjacent crossbars fills in the region the blade appeared to sweep through.

Increase Samples and compare the two curves. During a rotation through the same angle the tip travels much farther than a point near the hilt. A sampling interval that works beautifully near the hand can therefore leave a conspicuous flat edge along the outside of a fast cut.

## Did the blade cross the path?

Try the courtyard replay in the Effect lab before revealing its guides. Where would you have been in danger? When the weapon comes down, which doorway draws your attention? A bright bridge across the path can compete with the lit exit even after the threat has moved away.

Pause at 750 ms. Crossbars 9 and 10 mark consecutive samples on opposite sides of the path. Joining their ends creates a quad, two triangles in this model. Give the first sample after a teleport a fresh stroke ID and that pair contributes zero triangles. The left tail still fades where the swing happened. Clearing the entire history would erase it immediately.

Now try a continuous sweep. The sampled positions are identical, but the weapon passes through the space between them. Here a distance threshold that broke the trail on the teleport would cut a valid stroke in two. Use the movement event to decide when to start a new strip. Check gameplay collision independently. A visible trail alone cannot tell you where a hit was registered.

## Decide which moment owns the texture

Imagine drawing bright ticks at equal distances along the strip. A fast swing should create a long region of ticks. If instead a tick is attached to every recorded instant, ticks crowd together near a pause and stretch apart during the fastest movement. The two choices describe distance and time respectively.

A useful debugging view colors samples by age and places a mark at each recorded blade tip. A broad gap in the marks suggests the history needs more samples. If the marks are dense but the strip flips over, inspect which side of each crossbar is being joined to the next.
