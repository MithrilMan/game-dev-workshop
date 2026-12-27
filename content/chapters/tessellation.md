## More triangles are only half the operation

A bridge deck can be a few broad patches from far away. Up close a tessellation stage subdivides those patches into many smaller triangles. If all the new points stay on the original plane, the deck looks exactly as flat as before.

A displacement function or curved surface evaluation gives the extra samples a purpose. Neighboring patches also need compatible positions along their shared edge. Otherwise a crack opens where one side follows a raised stone and the other cuts straight across it.

## Count the pieces along an edge

In the diagram, follow a single side while moving Subdivisions. Each new point along an edge makes room for more triangles across the interior. On a regular grid, doubling the number of segments in both directions produces roughly four times as many small faces. The cost can rise rapidly on a broad, nearly flat roadway.

Picture a low stone hump halfway across one side. A coarse approximation connecting only the two ends passes straight through it. Add a midpoint and evaluate its height, and the new point can rise to the crest. More samples along the sides can then describe the rounded approach to that crest.

## Let the camera set the useful scale

On the bridge, the nearest stones may fill the bottom of the screen while the far stones occupy only a few pixels. An adaptive scheme can assign higher subdivision to the nearby patches. The projected length of an edge is one clue about how much detail it can display.

Walk backwards while watching the crest against the sky. A rapidly changing subdivision choice can make it pop as a sample appears or disappears. Coordinating the choices along shared edges avoids gaps, and gradual transitions can help with changing detail. A flat patch that stays flat through the whole walk has little to gain from dense refinement.
