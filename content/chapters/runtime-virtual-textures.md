## Borrow the ground beneath a rock

A landscape material writes color and other selected surface data into a runtime virtual texture covering a region of the world. A rock material can look up the landscape color using its world position, then blend it into the lower edge. The rock picks up a different tint when placed on sand or grass.

Check a steep cliff where several surfaces share similar projected coordinates. The stored projection may describe the wrong layer. Also distinguish changing a material input from regenerating a cached page. A quickly animated footprint system may need a more frequently updated texture.

## The rock reads a small piece of landscape

Start with the patch beneath the rock in the drawing. A Runtime Virtual Texture volume defines a region in the scene. The landscape is set up to contribute to the corresponding texture. When a page is needed, the GPU can evaluate the contributing material data for that region and store the result for later lookups.

The rock’s material finds a location in that region from its world position. It can use the stored color near the ground while preserving its own veins and roughness higher up. A height value, where available, can help restrict the mixture to points just above the landscape. The apparent seam softens without moving either mesh.

## A bridge over a stream

Imagine looking down at a bridge deck directly above a muddy stream bed. Both surfaces can project into the same patch of the virtual texture. A single stored ground color at that location cannot simultaneously describe both layers. Choosing which objects write to the texture is therefore part of the material design.

In the tire-track study keep Track position fixed and lower Resident pages. A track can disappear at a tile boundary even though its path continues. The page mask demonstrates availability without modeling update delay.

For a stable road crossing several landscape sections, reusing cached shading can save repeated work. If the road pattern changes every frame, the cost of keeping its pages current can undermine that benefit. Inspect what is written into the cache independently of how the rock blends the result.
