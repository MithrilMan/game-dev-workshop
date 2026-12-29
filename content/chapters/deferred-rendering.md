## Keep the visible surface, light it later

Turn a light across an engraved door. The bright edges of the lettering change sides while the carving itself stays put. A deferred renderer separates those two kinds of information. First it records properties of the nearest opaque surface, such as a surface normal, a base color and roughness. Later lighting passes read those records. A lamp illuminating a small part of a city can then evaluate its contribution only where its influence matters.

The stored layout is a contract. A material that needs special information may require extra storage or a separate pass. Transparent layers pose a particular problem because several surfaces contribute through the same pixel. A single record describing the nearest surface cannot represent that stack.

## Turn a torch without redrawing the engraving

In the hemisphere study, set Light passes to one and move Lamp offset. The color pattern on the left encodes surface directions. One lighting shader reads that pattern on the right, looping over the requested lights. It models data reuse with a single texture.

Now picture the door filling the image. One part of the geometry pass reads a texture to work out the tiny changes in surface direction around the carved letters. Those directions can be stored in a geometry buffer alongside the base color. A later lighting pass reads them to determine which edge of each letter faces the torch.

Move the torch from left to right with the door and camera fixed. The recorded surface directions still describe the same carving, but the bright side of each letter changes. Within one frame several torches can use those same records. The geometry stage will generally run again on the next frame to account for a changing view.

## What did the first pass forget?

Suppose the art team wants tiny wet specks to show two distinct reflections, one from the water film and another from the underlying stone. A record containing only one surface direction and one roughness value may no longer be enough to describe their different responses.

Adding a field to a full-screen buffer spends space even where the door never appears. Another option is to identify the special surface and draw an extra contribution only there. The best arrangement depends on how much of the picture needs the treatment and how often that data will be read.
