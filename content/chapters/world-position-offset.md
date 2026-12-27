## Make a banner wave in the material

In a vertex shader, use time and position along the cloth to compute a moving offset. Multiply it by a painted weight that reaches zero along the pole. Each frame the free edge moves through a wave while the attachment stays fixed.

Check a wireframe view. A banner made from just two triangles can move its corners but has no intermediate points to form a smooth fold. The renderer’s bounds and the physics shape may still describe the resting banner, so extreme displacement can cause clipping or misleading collisions.

## Find the points the shader can move

Imagine drawing a wave along a row of fence posts and running straight wire from post to post. Only the posts receive the height you measured. Everything between two posts follows the straight connection. A displaced triangle mesh behaves much the same way. A wave whose peaks always land between posts can almost disappear.

Keep the mesh fixed and shorten the wavelength. At first you see more ripples, then the outline can look strangely flat or appear to ripple in the wrong direction. Increasing the offset makes each sampled motion larger. Adding vertices supplies more places to sample. These operations solve different problems.

## When the picture leaves its original box

Use Vertex offset and compare the raised line with the original bounds. A renderer may use a box around the object to decide whether it could be visible at all. If only the displaced tip enters the view, a test against the old box can discard it before any vertices move.

For a fluttering banner, allowing room for the largest gust may be sufficient. For a moving walkway, put a ball on the surface as well. If the ball sinks through the painted wave or floats above it, the collision system needs a matching motion or a simpler playable shape.
