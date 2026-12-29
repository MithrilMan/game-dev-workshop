## Look for the shell behind the character

Imagine a slightly inflated black copy of a white statue. Hide the shell faces pointing towards the camera. The original statue still covers most of the far side of the shell. Only a narrow strip of black projects past its silhouette, giving a stroke against the scenery.

Watch the gap between a bent arm and the chest. An oversized shell can fill that gap or poke through the original in concave areas. Expanding in world units also means the stroke shrinks with distance. Some implementations compensate in projected space to keep a steadier screen width.

## Why scaling a copy can go wrong

Imagine a standing figure with its origin between its boots. Scaling a copy around that point moves the top of the head a long way and barely moves the heels. The copy may give the figure a generous line on the crown and almost none around the feet.

Moving each vertex outward along a surface normal gives a more local expansion. Raise Shell expansion in the illustration and watch the new area that appears outside the original. The drawing shows the coverage you are trying to create. An actual model has to produce that area around every bend in three dimensions.

## The box with a broken corner

Two faces of a hard-edged box meet at one line. For lighting, each face may own a copy of the vertices along that line with its own normal. Expanding those copies in different directions can pull the seam apart. An outline pass can use a separate set of shared expansion directions while the main material keeps its crisp lighting.

Even a watertight shell has limits. A narrow painted seam across the center of a flat jacket gives it no geometry to reveal. Drawing that seam calls for an authored mark or a separate rule for identifying internal edges. Reserve the shell for boundaries where the mesh can do the work.
