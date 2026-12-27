## Make a banner wave in the material

In a vertex shader, use time and position along the cloth to compute a moving offset. Multiply it by a painted weight that reaches zero along the pole. Each frame the free edge moves through a wave while the attachment stays fixed.

Check a wireframe view. A banner made from just two triangles can move its corners but has no intermediate points to form a smooth fold. The renderer’s bounds and the physics shape may still describe the resting banner, so extreme displacement can cause clipping or misleading collisions.
