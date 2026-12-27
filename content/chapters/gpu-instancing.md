## A hundred chairs, one shared mesh

An auditorium contains repeated chairs. A single set of vertex and index data can be drawn many times while the GPU reads a different transform and perhaps a color for each instance. This reduces repeated setup and submission of otherwise similar work.

Replacing half the chairs with different materials or incompatible mesh layouts may split the batch. Even a perfectly shared batch still transforms visible vertices and shades covered pixels. Compare CPU submission time with GPU shading time to see whether the repeated setup was actually the expensive part.
