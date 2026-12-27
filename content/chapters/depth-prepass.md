## Draw the walls before paying for their paint

A first pass draws enough geometry to establish which opaque surface is nearest at each sample. A later pass performs expensive material shading with that depth information available. Hidden layers of a crowded scene can then fail the depth test before most of their shading work begins.

The first pass also has a cost. In a scene with little overlap and cheap materials, drawing geometry again can outweigh the saving. A waving curtain or cutout leaf needs consistent deformation and coverage in both passes or the stored depths can reject the wrong fragments.
