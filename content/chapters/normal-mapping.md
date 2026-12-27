## A screw head that vanishes in profile

A normal map can make a painted circle on a panel catch light like a raised screw. Each texel stores a direction the shader uses when evaluating lighting. In a tangent-space map that direction is relative to the local surface, so it turns with the panel.

Look along the panel at a shallow angle. The imaginary screw still has no side wall and casts no geometric shadow of its own. If its highlights look hollow even from the front, check the normal map’s channel convention and whether the baker and renderer use matching tangent frames.
