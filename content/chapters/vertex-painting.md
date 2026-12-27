## A brush with only four places to store paint

Paint a muddy track across a square made of two triangles. With color stored at the four corners, the renderer can only interpolate between those samples. A tiny circular brush in the center may touch no vertex at all.

Add vertices along the track or store the detailed shape in a texture. A common compromise gives vertex colors the broad job of saying where mud belongs. A material then uses fine stone or soil patterns to break up the transition without requiring a vertex for every grain.
