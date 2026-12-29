## Bend a checkerboard before using smoke

A material normally uses its UV coordinates to choose a place in a texture. Add an offset that varies across the surface and adjacent pixels fetch from shifted positions. A straight checkered line now bends, even though the underlying rectangle and its outline stay fixed.

Animate a second texture that supplies the offsets. The checkerboard makes stretching, folded regions and unexpected wrapping easy to spot before you substitute flame or smoke. Keep the displacement small near an atlas border or a lookup may fetch part of an unrelated frame.

## A lookup can move the picture backwards

Pick one pixel in the displayed image. If it reads from a position ten pixels to its right, it now shows a feature that originally sat farther right. Apply that same offset everywhere and the whole picture appears to move left. This reversal is a useful clue when a scrolling distortion seems to run against the intended current.

The temple’s Shockwave gives you a circular test pattern. In Isolate the cyan side reads toward the center and the orange side reads away. Return to Scene. Where the lookup moves outward, a piece of the stone trim appears farther inward. The walls have kept their positions throughout.

For a second pattern, open the Effect lab. It varies the horizontal offset with the row and the vertical offset with the column. Put the divider through a straight pillar and raise Amplitude. Different heights now borrow their colors from different horizontal positions. Follow the stones on the ground to see the second direction of displacement.

## A bent picture still has an edge

In the Effect lab, move the divider towards an outside edge and look for a short patch of stretched color. This exercise clamps requests outside the image to the nearest available pixel. A repeating texture could wrap to the opposite side instead, which is often desirable for seamless water noise.

The unit matters when recreating the effect. Ten pixels on a small image can span much of a doorway. The same ten pixels on a larger render may barely perturb its trim. A fraction of the texture width can preserve the relative scale as the resolution changes.
