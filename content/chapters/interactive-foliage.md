## Leave a trail through tall grass

As a character pushes through grass, nearby tips bend away from the contact and lower stalks stay close to their roots. An influence sphere around the character gives an immediate response. Once the sphere leaves, the grass will snap upright unless something remembers the bend.

A small field storing displacement over the ground can let the trail relax over time. Walk back along the same route and watch how the old direction combines with the new one. Multiple actors then influence the same patch instead of each claiming the grass for themselves.

## What happens when the hiker stops?

Move Walker position until the figure sits between two clumps. The plants on one side bend left and those on the other bend right. Move a little farther and watch a particular stalk. The direction depends on which side of the character it occupies, and the strength drops as the separation grows.

The diagram shows a snapshot of proximity. Move the hiker away and the stalk returns to its original state. A persistent trail needs another quantity, such as a stored bend direction that gradually shrinks each frame. Increasing the recovery time lets the viewer read the route long after the character has left.

## Choose a place to remember contact

Imagine a small overhead texture where each location stores two numbers describing the horizontal bend. A passing foot writes into a patch and nearby grass samples that patch. Repeated passes can refresh a path, while the rest of the meadow slowly stands upright again.

A bridge and the riverbank beneath it can share the same coordinates on that overhead map. A horse on the bridge might push weeds aside several meters below. Include height information or separate the surfaces when those layers matter. Likewise, a visible flattened trail in grass can be purely decorative unless the gameplay system explicitly consults the stored state.
