## The reflection that disappears when you look down

A neon sign reflects in a puddle. Tilt the camera down until the sign leaves the top of the frame while its reflection should remain visible. A screen-space trace searches only the scene color and depth available in this view, so it can lose the sign at that moment.

The failure can also occur behind a foreground object. The depth buffer usually records the nearest visible layer there. A renderer may fade unreliable hits into a reflection probe or another fallback. Look for a sudden change in detail as the reflection switches sources.
