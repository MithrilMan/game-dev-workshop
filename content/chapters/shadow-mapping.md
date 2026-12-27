## See the scene from the lamp

Render the nearest distance seen from a light. When shading a point on the ground, locate its position in that image and compare distances. If a crate was nearer to the lamp along the same direction, the ground point lies behind it and should miss the direct light.

Finite resolution makes the same sloping surface sometimes appear to block itself. A small comparison offset can reduce the resulting stripes. Increase it too far and the crate’s shadow appears detached. Inspect both a shallow ramp and the base of a vertical post when tuning it.

## A shadow map stores a question for later

Imagine looking down a narrow beam from a spotlight. A shelf lies two meters away and a book on the floor lies three meters away along the same line. The light sees the shelf first. The stored distance for this direction is therefore two meters. Comparing the book’s distance with that record explains why it cannot receive direct light from this direction.

Follow the two receivers in the drawing. Each needs its own position in the light’s view. Getting the comparison right requires matching depth conventions. A distance measured from the player’s eye has no useful ordering against the depth recorded from the spotlight.

## Find out where to spend resolution

Aim the same map at an entire warehouse and then tighten the light cone around a single workbench. Each texel now covers a smaller area of the bench. A thin tool can gain a detailed shadow without changing how many texels the map stores.

Try moving the tool slowly across the workbench. If the shadow advances in visible steps, look at the spacing of samples projected onto that surface. A softer filter can disguise some of the steps, while changing the light’s coverage changes how much detail was recorded in the first place.
