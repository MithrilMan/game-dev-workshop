## Spend the sharpest shadows near the boots

A single sunlight shadow texture covering miles of terrain spreads its samples over a huge area. Near the player a tiny footprint may share a sample with half a paving stone. Cascades divide the camera’s view into distance ranges and give the near range a much denser allocation.

Walk forward while watching a fence shadow. It may sharpen suddenly as it crosses into the next range. Blending can soften that transition, while stabilizing how each grid moves helps reduce shimmer. More ranges also mean more shadow views to render.

## Read the grids in world units

Consider two square maps with a thousand samples across each. One spans ten meters of ground. The other spans two hundred. A near texel covers about a centimeter across, while a distant texel covers twenty centimeters. The same thin fence post can therefore have several samples in the first map and almost none in the second.

The diagram uses larger squares for the more distant region. From the player’s view those squares are also farther away, so the loss of world detail can be surprisingly hard to see. Zooming a telescope into the valley changes that balance and can reveal the coarse map.

## Look for the moving seam

Stop the sun and keep the fence still. Walk towards it at a steady speed. A sudden change in the shadow of every post at about the same distance from the camera is evidence of a cascade boundary. A gradual overlap can blend the two estimates at a cost in extra samples.

Now strafe parallel to the fence. Shimmer throughout one range can occur when the light’s sampling grid follows the camera in fractions of a texel. Aligning the grid to stable increments helps keep the same fence post registered against the same sample until the view has moved far enough.
