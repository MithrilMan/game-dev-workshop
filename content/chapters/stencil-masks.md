## Give the portal an address on screen

Render the opening of a portal into a small integer buffer. A later drawing pass can test that stored value and show a distant room only where the portal wrote its mark. The surrounding stone frame remains untouched even if the room covers the entire screen.

A second portal can use another value or a different set of bits. Agree on ownership when several features share the buffer. A stencil value tells the renderer which test a pixel can pass. It carries no inherent information about the distance to the destination.

## Walk a guard through the arch

Imagine the portal marking every sample inside the arch with the value one. The destination pass accepts only samples equal to one. Invert that comparison and the destination spills over the whole scene except the opening. The colored mask in the illustration is a way to inspect the numbers that make this decision.

Now place a guard in front of the arch. If the mask was written across the guard as well, the distant room could cover the guard’s face. One solution is to establish the foreground depth first and allow the portal to mark only the samples where the opening passes the depth test. The stencil then describes the visible part of the arch.

## How two effects can share a sample

Suppose an effect reserves one bit for portal membership and another for selection. A sample can carry neither flag, either flag, or both. A read mask lets the portal comparison ignore the selection bit. A write mask lets the selection pass change its own bit while preserving portal membership.

Using a whole value as a portal number is a different convention. Two overlapping openings now compete for a single number. Deciding which one wins depends on the order of drawing and on the visibility tests used when each writes its mark.
