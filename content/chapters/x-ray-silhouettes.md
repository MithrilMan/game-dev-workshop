## An ally behind a pillar

An ally walks from an open courtyard behind a stone pillar. Drawing the entire ally through the wall would make the pillar hard to read. A separate silhouette pass can compare the ally’s depth with the visible scene and tint only the fragments that lost that comparison.

Watch the transition when an arm reappears. The visible hand should return to ordinary shading while the hidden torso keeps its cue. Which allies qualify is a gameplay rule. A rendering pass should receive only the identities the player is allowed to track.

## Read two distances at one pixel

Imagine the camera is three meters from a stone wall. A point on the ally’s shoulder is five meters away along the same viewing direction. The nearer sample belongs to the wall, so the shoulder needs the hidden treatment. At a neighboring pixel above the wall, the closest object is already the ally’s head. Ordinary lighting can carry that part of the picture.

The resulting boundary follows the top of the obstacle precisely. Coloring the entire character as soon as its center goes behind something would instead make the exposed head change color abruptly. Look at the head in the diagram to see why that distinction matters.

## Make the obstacle feel solid

Let the stone joints show through the tint. The player gets two pieces of information at once. The silhouette tells them who is there, and the masonry across it explains why a straight path is blocked. A solid, fully lit figure pasted over the wall may look close enough to interact with.

Follow two allies as they cross behind the same wall. A buffer holding only the nearest ally at each pixel will lose part of the other body. If the task is to locate two separate teammates, a pair of small identifiers above the silhouettes may help more than making either shape brighter.
