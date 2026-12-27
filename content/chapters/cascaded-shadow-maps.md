## Spend the sharpest shadows near the boots

A single sunlight shadow texture covering miles of terrain spreads its samples over a huge area. Near the player a tiny footprint may share a sample with half a paving stone. Cascades divide the camera’s view into distance ranges and give the near range a much denser allocation.

Walk forward while watching a fence shadow. It may sharpen suddenly as it crosses into the next range. Blending can soften that transition, while stabilizing how each grid moves helps reduce shimmer. More ranges also mean more shadow views to render.
