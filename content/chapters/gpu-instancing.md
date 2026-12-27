## A hundred chairs, one shared mesh

An auditorium contains repeated chairs. A single set of vertex and index data can be drawn many times while the GPU reads a different transform and perhaps a color for each instance. This reduces repeated setup and submission of otherwise similar work.

Replacing half the chairs with different materials or incompatible mesh layouts may split the batch. Even a perfectly shared batch still transforms visible vertices and shades covered pixels. Compare CPU submission time with GPU shading time to see whether the repeated setup was actually the expensive part.

## Follow one vertex through the auditorium

Choose the front left corner of the chair seat in the original model. Its coordinates describe where it sits relative to the chair’s own origin. To draw the first chair, a shader applies the first placement transform. For the next chair it can read the same corner and apply a different transform. Each copy ends up at the correct position, orientation and scale.

The diagram shows a shared mesh feeding several placements. An instance index tells the shader which record belongs to the current copy. A few extra numbers in that record could select a fabric tint or control how much dust settles on the seat, provided the common material knows how to interpret them.

## Where does the work go?

Change every tenth chair to a bright red one. If the distinction is a tint parameter, all chairs can potentially keep the same drawing setup. A red velvet chair requiring a different rendering pass or additional geometry may need its own group.

View the auditorium from backstage through a narrow doorway. Only a handful of chairs are visible. A renderer able to discard individual instances or smaller groups can avoid processing much of the room. One giant batch without suitable visibility handling might still transform all the chairs, even though issuing the draw became inexpensive.
