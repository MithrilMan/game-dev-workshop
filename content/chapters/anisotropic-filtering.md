## Why the road goes blurry towards the horizon

A pixel looking almost straight down at paving covers a compact region of texture. At a grazing angle its footprint can stretch far along the road while remaining narrow across it. A single square filtering footprint large enough for the long direction also blurs the short direction.

Anisotropic filtering samples along the elongated footprint so fine markings across the road survive farther into the distance. Compare a painted lane stripe with a wall viewed straight on. Increasing the anisotropy limit tends to help the receding road much more than the wall.

## Lay a pixel on the road

Imagine projecting the four corners of one screen pixel back onto the texture covering the road. Near the horizon that patch might span sixteen texture elements along the road and only two across it. Each of those texture elements is called a texel. Averaging a sixteen-by-sixteen square could mix the white lane stripe with asphalt far outside the desired patch.

Use Viewing angle in the diagram and follow the long axis of the footprint. A series of smaller filtered samples placed along that axis can approximate the elongated region. The ratio of sixteen to two suggests an anisotropy of eight in this example. The exact sample positions and count depend on the filtering implementation.

## Read the stripe and the curb separately

Place a painted stripe beside a thin raised curb. Both recede into the distance. If the stripe turns to mush while the curb silhouette remains crisp, inspect filtering and the available texture resolutions. If the curb breaks into a staircase against the sky, texture filtering alone has little control over which pixels the geometry covers.

Load a version of the road with only a coarse source texture. Even a very accurate sampling footprint now has little fine paint detail to draw from. This separates the quality of the lookup from the detail actually resident in memory.
