## A second camera below the floor

Imagine folding the camera position and viewing direction across a polished floor. Rendering the room from that mirrored viewpoint supplies the image a flat mirror should show, including objects outside the main camera’s view. A clipping plane keeps geometry from the wrong side of the floor out of the reflection.

This is attractive for a still lake or a dance studio where alignment is obvious. A second mirror at another angle needs a different view. Lowering the reflection resolution or omitting distant detail saves work, but nearby straight lines quickly expose a mismatch.

## A reflection is a second viewpoint

Look at the tree and its reflected tip in the diagram. In world space the two tips are equally far from the plane on opposite sides. In the actual image, perspective and the position of the shore determine how much of that virtual tree you can see. A vertical flip of the screen would also flip the sky, distant hills and foreground reeds as one flat picture.

Try crouching beside a long mirror under a table. You may see the underside of the tabletop in the mirror while the main camera sees only the rim. Rendering from the mirrored viewpoint supplies that missing view. The extra camera must also account for the reversed orientation of its view when deciding which triangles face it.

## Give the extra view a budget

On a rainy street, several puddles at exactly the same height can share a reflected view if their surfaces are coplanar. A shop window across the street needs another plane. Decide which reflections carry information, such as a vehicle approaching from behind.

A little normal distortion can break up a puddle’s image after rendering. At a steep wave crest the correct viewpoint varies too much across the water for that single view to stay convincing.
