## A damp band across several rocks

A noise field can be imagined as a volume of cloudy values filling the scene. Each rock samples it at its own surface positions. Where two rocks touch they consult nearby parts of the same volume, so a streak of damp color can cross the seam without coordinating their UVs.

Double the frequency and each patch becomes smaller in world units. Move a rock and the streak stays behind. This can be ideal for a region of drifting mist and distracting for a mineral vein that should travel with the stone.

## Three tiles, one sample address

Imagine each illustrated tile is ten meters wide. A local pattern might read values from zero to ten on each tile. A world-space pattern instead reads zero to ten on the first, ten to twenty on the second and twenty to thirty on the third. The right edge of one tile and the left edge of its neighbor now agree about where to sample.

Giving every object the same random seed can make them repeat identical patches. Sharing spatial coordinates allows them to sample different parts of a single continuous field. A color change that starts near the edge of one tile can finish halfway across the next.

## Take a slice through the field

Use just the two horizontal coordinates to color grass across a valley. A cliff directly above the grass now reads the same value along its entire height. This can suit a region of rainfall. A mottled rock face usually needs variation with elevation too, which a third coordinate can supply.

Travel far from the origin of a very large world. If the numbers representing position can no longer distinguish neighboring points accurately, fine patterns can jitter. A renderer may shift its local origin to keep calculations precise. Preserve a consistent address for the pattern across those shifts or the whole field can jump with the camera.
