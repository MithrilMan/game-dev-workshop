## A second camera below the floor

Imagine folding the camera position and viewing direction across a polished floor. Rendering the room from that mirrored viewpoint supplies the image a flat mirror should show, including objects outside the main camera’s view. A clipping plane keeps geometry from the wrong side of the floor out of the reflection.

This is attractive for a still lake or a dance studio where alignment is obvious. A second mirror at another angle needs a different view. Lowering the reflection resolution or omitting distant detail saves work, but nearby straight lines quickly expose a mismatch.
