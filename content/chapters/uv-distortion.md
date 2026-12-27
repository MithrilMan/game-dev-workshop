## Bend a checkerboard before using smoke

A material normally uses its UV coordinates to choose a place in a texture. Add an offset that varies across the surface and adjacent pixels fetch from shifted positions. A straight checkered line now bends, even though the underlying rectangle and its outline stay fixed.

Animate a second texture that supplies the offsets. The checkerboard makes stretching, folded regions and unexpected wrapping easy to spot before you substitute flame or smoke. Keep the displacement small near an atlas border or a lookup may fetch part of an unrelated frame.
