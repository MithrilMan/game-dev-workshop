## Which neighboring pixels have useful evidence?

A sparse ray-traced reflection can be extremely noisy. A plain blur mixes neighboring pixels indiscriminately, including the wall beyond the edge of the mirror. A denoiser can compare depth, normal, material properties and motion to favor samples likely to describe the same surface.

Examine a fine reflected grille while the camera turns. Strong filtering may remove the grille together with the noise or keep an outdated pattern in motion. The renderer must balance uncertainty against real detail, and a stable still image alone can hide a poor temporal result.
