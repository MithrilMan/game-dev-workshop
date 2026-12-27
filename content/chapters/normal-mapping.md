## A screw head that vanishes in profile

A normal map can make a painted circle on a panel catch light like a raised screw. Each texel stores a direction the shader uses when evaluating lighting. In a tangent-space map that direction is relative to the local surface, so it turns with the panel.

Look along the panel at a shallow angle. The imaginary screw still has no side wall and casts no geometric shadow of its own. If its highlights look hollow even from the front, check the normal map’s channel convention and whether the baker and renderer use matching tangent frames.

## Why so many normal maps look blue

Imagine a small coordinate frame attached to the panel. Two arrows run along its texture directions. A third points out of the surface. In a common tangent-space encoding, a normal pointing straight out has zero sideways components and a positive outward component. Mapping those signed values into color channels produces roughly half red, half green and full blue.

A slope leaning to one side changes the red channel. A slope leaning along the other texture direction changes green. The colors are measurements. Treating them like a photograph and applying a display color conversion can tilt a supposedly flat area even before the artist adds a single dent.

## A two-lamp diagnosis

Increase Normal strength in the diagram. Follow the directions along one ridge and then look at the unchanged profile beneath them. For a test in a material editor, sweep a lamp from left to right across a raised letter. Then move it from top to bottom.

If lighting responds correctly on one axis but appears to reverse on the other, compare the map’s green convention with the shader’s. If the error occurs only where two UV islands meet, inspect the tangent directions along that seam. The baker and shader need to agree on the local axes that give the stored colors meaning.
