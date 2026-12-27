## Keeping a panel flat after beveling

A large flat door panel meets several tiny faces along its rounded rim. If every connected face contributes equally to a smoothed corner normal, the rim can tilt the shading direction far across the panel. Reflections make the perfectly flat door look swollen.

Weighting contributions by face area, corner angle or both lets the main panel pull the normals back towards its own direction. Move a long strip light across the result to see whether it stays straight. The vertices remain in place, so an uneven outline needs a geometry change.

## Read the arrows at the corner

Follow the two arrows that begin at the ends of the narrow bevel. In the weighted version one points almost straight up from the top panel and the other points almost straight out from the side. The bevel has to carry most of the turn between those two directions, even though its actual geometry has stayed the same.

The shading direction between a triangle’s corners comes from interpolating the directions stored there. A small tilt at one corner can therefore influence a large area. A polished surface makes the tilt particularly easy to see because the reflected environment shifts as the shading direction changes.

## When a heavier weight has little effect

Imagine splitting the shading along the line between the panel and the bevel. Each side now has its own corner normals. If the weighting operation respects that split, the large panel can no longer pull the bevel’s directions across it. Increasing the weight will leave a deliberately sharp transition in place.

Compare a wireframe view, a smooth gray render and a polished render of the same panel. A silhouette kink visible in the wireframe requires a change to the mesh. A bent reflection inside a straight panel points you towards the shading directions. Recheck the exported model with the same test to catch a normal recalculation during import.
