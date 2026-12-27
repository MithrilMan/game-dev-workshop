## Crossing the threshold between rooms

A polished helmet moves from a warm kitchen into a cold courtyard. Each area has a local reflection environment. Probe influence volumes tell the renderer which environment to consult at the helmet’s position, and overlapping volumes can soften the transition at the door.

Watch the reflected windows while walking near a wall. A capture recorded at the center of the kitchen sees them from a different position. Box projection can approximate that parallax for a box-shaped room. It still cannot recover the hidden side of a nearby chair from a single capture.

## Which room does the sphere belong to?

Move Object position slowly across the diagram. Watch for both the first hint of the second color and the point where the first disappears. The distance between those events is the transition region. A narrow transition can look like a light switch. A broad one can put blue outdoor reflections on a helmet that is still deep in the kitchen.

In a game, put the material on a long metal handrail that crosses the doorway. If the entire rail changes as one piece, investigate how the renderer selects and blends probes for an object. Some paths assign them per object, while others can vary the contribution across its surface.

## A box stands in for the walls

Imagine following a reflection direction from the helmet until it meets a simple box around the room. From the probe’s capture point, look towards that intersection. Using this adjusted direction gives an approximate location for a painted window as the helmet moves sideways.

It helps when the room resembles the box. A dangling lamp sits well in front of the box and may still slide. Making the transition wider can hide a switch between two wrong lamp positions, but the lamp still needs a better spatial representation for an accurate reflection.
