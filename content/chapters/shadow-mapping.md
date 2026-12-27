## See the scene from the lamp

Render the nearest distance seen from a light. When shading a point on the ground, locate its position in that image and compare distances. If a crate was nearer to the lamp along the same direction, the ground point lies behind it and should miss the direct light.

Finite resolution makes the same sloping surface sometimes appear to block itself. A small comparison offset can reduce the resulting stripes. Increase it too far and the crate’s shadow appears detached. Inspect both a shallow ramp and the base of a vertical post when tuning it.
