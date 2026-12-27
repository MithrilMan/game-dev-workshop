## Spend the lighting work before play

For a stone cloister with fixed architecture and a fixed sun, the light reaching each wall can be calculated offline using many samples. The game then reads stored results during play. A long computation done once can provide subtle bounced colors and soft transitions on modest hardware.

Open a gate that was closed during the bake. Its old shadow may stay on the ground, and the newly visible courtyard may contribute no light through the opening. Decide which objects and lights can change before assigning their influence to a permanent bake.

## What did the bake assume?

Drag Crate position until the crate clears its original footprint. The dark patch stays behind. The stored floor lighting was calculated for a specific arrangement of objects. Its texture contains a result for the floor at each location without keeping a separate movable shadow that can follow the crate.

The same issue can be less obvious with reflected light. A bright painted crate may have added a colored patch to the wall. Even if a live shadow follows the moving crate, that patch can remain in the stored indirect lighting. A second shadow or a lingering tint are clues about which contributions were baked.

## Build a movable exhibit

Consider a museum where players can pick up individual sculptures. The permanent stone plinths can cast beautiful soft shadows into a floor bake. Leave the removable sculptures out of that calculation, then give them lighting samples from the room and a separate way to cast contact shadows.

Remove every sculpture in a test run. The empty plinths should still look plausible. Put one sculpture under a skylight and check its underside against the plinth. This last test catches a common mismatch between the lighting stored on the static surface and the lighting available to moving objects.
