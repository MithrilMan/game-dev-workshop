## The room is part of the lighting rig

A narrow window lights a patch of floor in an empty room. That patch becomes a broad source of reflected illumination for the walls. The walls return some light to the ceiling and the shadowed floor. Changing the floor material therefore changes the appearance of distant surfaces.

Global illumination describes this interdependence across the scene. The result can be precomputed for a static room or estimated as the player moves. Ask what happens when the window closes, furniture shifts or the floor changes color. Each reveals which parts of the transport were actually captured.

## How light gets past a partition

Imagine a tall screen dividing a studio. A lamp points at the white wall on the left. From the right side you can see the ceiling but neither the lamp nor the illuminated part of that wall. The wall can light the ceiling, and the ceiling in turn can illuminate the hidden side of the screen.

Trace that route in the illustration. Each extra surface opens a path into another part of the room. Absorption also removes some energy at each encounter. Paint the ceiling black and the room beyond the screen should darken markedly, even if a camera aimed at the first bright wall sees almost no change.

## Decide how many journeys matter

For a reference render, compare direct light alone, a single diffuse bounce and several bounces with the camera exposure locked. Look for the first setting that lights the back of the partition. Then compare how much each later bounce changes the ceiling and the shadowed floor.

This experiment gives different results in a white gallery and a dark timber cabin. High reflectance lets more energy survive successive bounces. In the cabin, a few paths through a small bright doorway may deserve more sampling effort than another round of reflection from dark walls.
