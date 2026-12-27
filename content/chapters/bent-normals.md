## Which side of the alcove is open?

A point under a shelf and a point beside a pillar might each see half the hemisphere. One looks mainly out of the alcove and the other upwards. A single occlusion number records how much is exposed. Averaging visible directions gives an additional clue about where that exposure lies.

Use the bent direction when sampling a colored sky and the two points can pick up different tints. The original surface normal still describes the physical orientation. A single average also loses detail when two narrow openings point in opposite directions.

## An opening has a direction and a size

Picture two small windows cut into deep recesses, both opening to the east. One slot admits just a sliver of sky while the other is wide enough to climb through. The preferred open direction can point east in both cases. Keeping the amount of visible sky alongside that direction prevents the narrow slot from lighting the room as much as the wide one.

In the drawing, count the open rays on each side before imagining their average. The blocked side contributes fewer directions, so the result leans away from it. The arrow says something about visibility even before anyone has chosen a sky color or switched on a lamp.

## Rotate the world’s lighting

Put an amber sky on one side of the room and a blue one on the other. Rotate that environment while leaving the geometry alone. The favored direction can remain fixed while the color sampled in that direction changes from cool to warm.

This distinction matters on a glossy floor. A material that blindly replaces its geometric shading direction with the bent direction may reflect a straight window as a warped shape. Diffuse environment lookup can tolerate a broad approximation. Crisp reflections need much more specific information about which directions reach the window.
