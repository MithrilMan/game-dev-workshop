## Make snow melt while the player watches

A roof starts with dry tiles under a snow layer. As temperature rises, a runtime parameter reduces coverage. A mask can make thin deposits retreat first while sheltered pockets last longer. The snow’s roughness and normal detail should retreat with its color.

Decide which changes are shared. A weather parameter can affect every roof at once, but footprints need a record of where individual events happened. Keep a spatial mask for those events. Otherwise stepping on one tile may leave an identical print on every copy of the roof.
