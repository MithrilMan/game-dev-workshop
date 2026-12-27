## Follow a spark through the floor

A fast spark can move from above a thin floor to below it between updates. Testing only the new position may find empty space on both sides. A swept test along the traveled segment can detect the crossing and estimate a contact point.

At contact, the surface normal separates the component of velocity heading into the floor from motion along it. Reverse and reduce the incoming part for a bounce, then damp the sliding part for friction. Screen-depth collision is cheaper in some systems but cannot reliably catch a floor hidden by other geometry.
