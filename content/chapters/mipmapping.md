## Why a checkerboard turns gray

Far away, a screen pixel can cover many black and white checks. A single lookup might hit either color and alternate rapidly as the camera moves. Smaller prefiltered copies of the texture store averages over larger source regions, so the distant checkerboard approaches a stable gray.

The renderer chooses a mip level from the projected texture footprint and can blend between levels. Biasing towards a sharper level may recover contrast in a still shot while bringing back shimmer during a pan. Inspect both views before treating softness as a filtering mistake.
