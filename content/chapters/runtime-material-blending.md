## Make snow melt while the player watches

A roof starts with dry tiles under a snow layer. As temperature rises, a runtime parameter reduces coverage. A mask can make thin deposits retreat first while sheltered pockets last longer. The snow’s roughness and normal detail should retreat with its color.

Decide which changes are shared. A weather parameter can affect every roof at once, but footprints need a record of where individual events happened. Keep a spatial mask for those events. Otherwise stepping on one tile may leave an identical print on every copy of the roof.

## Change the surface at a location

Increase Coverage and pick one patch of dry ground ahead of the blue region. For a while, most of the picture changes without affecting that patch. When the edge reaches it, the material changes there too. A single number that averaged dry and wet materials uniformly across the entire ground would produce a different animation.

A global control can still drive a moving edge. Give every location a stored value representing its turn in the sequence. Compare the shared control with that value and allow a narrow transition around the crossing. Low spots on a roof can then stay covered long after the exposed ridges have dried.

## An ash trail through a courtyard

A fireball moving over the floor can deposit ash into a texture that records events in the courtyard. The floor material samples that texture each frame. A second fireball can extend the mark, and rain can gradually reduce its weight. The original clean material remains available underneath.

Decide what happens when a painted stone slab moves. A trail recorded in courtyard coordinates stays put and can transfer to the next slab occupying that location. A local mark travels with the original slab. If ash also affects traction, the movement system needs a compatible description of the affected area. The shader alone changes the appearance.
