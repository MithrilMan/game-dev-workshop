## What happens when the target goes behind you?

An objective marker can follow a tower while the tower is on screen. As the tower leaves the view, intersect its direction from the screen center with a slightly inset rectangle. The intersection gives the arrow a place to sit without covering the edge of the display.

Behind the camera, perspective projection can flip that direction. Turn slowly through a full circle and check that the arrow continues to suggest a sensible turn. Add a distance cue when two objectives line up and reserve space for subtitles, safe areas and other markers.

## Move through the boundary

In the diagram, use Target offset to follow the objective as it crosses the edge. Inside the picture, the marker can sit over the object. Once the object is outside, the arrow has a new job. It reports the direction to turn, while its distance from the edge stays roughly constant.

Imagine a tall display and a wide one showing the same bearing towards the upper right. A line from the center can meet the top edge first on one screen and the right edge first on the other. Working out the intersection for the actual usable rectangle keeps the arrow on that bearing. Forcing both coordinates to their limits can pin many unrelated directions to a corner.

## A bearing may point into a wall

A key on the floor above the player can project into the middle of a locked door. Its world position is correct, yet the nearest route starts with a staircase behind the camera. Showing the key through the wall, dimming it when hidden and pointing at the next waypoint all communicate different promises.

Try approaching the key with a second objective directly behind it. If the two icons stack, preserve the higher priority marker and communicate the other through a count or a grouped list. Randomly alternating their order makes the player chase an unstable cue.
