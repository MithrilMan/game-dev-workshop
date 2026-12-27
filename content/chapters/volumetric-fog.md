## Follow a lantern through a patch of fog

A lantern moving through a dark street should illuminate mist near itself, leave distant fog dim and cast a volume of shadow behind a post. Many real-time solutions divide the space in front of the camera into small cells, estimate lighting there and integrate those contributions along the view.

A thin bright beam may occupy less than one cell and appear blocky. Reusing earlier frames can hide that pattern, yet a fast lantern can leave a luminous trail. Compare the stopped lantern with the same light in motion before choosing a sampling resolution.

## A view through three cells

Imagine three successive pockets of mist between the camera and a doorway. The nearest pocket sits in darkness. The second catches a lantern. A solid post blocks direct light from reaching the third. The middle pocket adds a glow, but some of that glow is lost on its way through the nearest pocket. All three can reduce the contrast of the doorway behind them.

In the diagram, vary Shadow weight. Look for the region where the blocker prevents light from reaching the fog. That region still contains fog. Move another lamp into the shadow and the air there could become bright again. A carved hole in the density would behave differently.

## Where to spend the samples

Imagine stretching the same number of depth layers across a whole valley instead of one narrow street. On average each layer now covers more space. A nearby shop sign may light several layers in the short setup and barely register in the longer one. Some systems concentrate the finest cells near the camera to preserve close detail.

To investigate a chunky cone of light, leave the lantern still and bring the far limit of the effect closer. A cleaner cone suggests the spatial grid needs attention. A trail visible only while the lantern moves points towards the way lighting from previous frames is reused.
