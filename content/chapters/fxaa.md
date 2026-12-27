## Smooth an edge using only the final image

An FXAA pass can find a steep brightness change, estimate the direction of the edge and blend nearby samples to soften a visible stair step. It can act on a completed frame, including edges that came from a shader, without needing access to the original triangles.

Compare a thin diagonal cable with the small printed letters on a sign. Both contain local contrast that looks like an edge to the filter. The cable may improve while the letters soften. Details already missed entirely by the original sampling remain difficult to restore.
