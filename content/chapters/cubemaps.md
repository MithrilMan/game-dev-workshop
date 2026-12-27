## Why six square pictures can surround a sphere

Imagine standing at the center of a cube with a camera aimed out through each face. Every viewing direction meets one of those six pictures. A shader can use a direction vector to choose the face and the position within it, including directions straight up and down.

Rotate the view across a bright horizon. A flipped face or mismatched edge becomes visible as a broken line. The cube records directions from one location. Translating through the scene requires more information about distance if nearby reflected objects should shift convincingly.

## From six walls to one lookup

Imagine an arrow aimed mostly upwards, slightly to the right and a little forward. It reaches the ceiling of the box first. The largest absolute component of its direction selects the axis of the face, and the sign selects which end. The other components relative to that largest one locate the point within the square.

Double the length of the arrow without changing its orientation. It still hits the same place. This explains why a direction makes such a convenient address for a sky. The apparent direction of a distant star barely changes during a walk across a field.

## Find the seam before shipping a sky

Draw a different landmark in the middle of each face and a continuous stripe around the four side faces. First turn to check the order of the landmarks. Then tilt upwards to check whether the ceiling meets the correct edges. This catches an orientation error even when a featureless blue sky would hide it.

If the stripe aligns sharply but a seam appears in a rough reflection, inspect the filtered copies of the cube. A wide sample near a corner needs contributions from several faces. Treating every face as an isolated image can give the same horizon different colors on each side.
