## Why a checkerboard turns gray

Far away, a screen pixel can cover many black and white checks. A single lookup might hit either color and alternate rapidly as the camera moves. Smaller prefiltered copies of the texture store averages over larger source regions, so the distant checkerboard approaches a stable gray.

The renderer chooses a mip level from the projected texture footprint and can blend between levels. Biasing towards a sharper level may recover contrast in a still shot while bringing back shimmer during a pan. Inspect both views before treating softness as a filtering mistake.

## How a chain of smaller images pays for itself

Start with a square texture 1024 texels across. The next level has 512 texels on each side and therefore one quarter as many texels in total. The next has one sixteenth of the original count. Continue down to a single texel and all the smaller levels together add roughly one third of the original texel count.

Follow the shrinking copies in the illustration. A distant pixel can use one lookup into a coarse level to represent a large patch of the original. The renderer avoids fetching every fine texel in that patch during each frame. The price includes the storage of the smaller copies and the work of filtering them when the texture is created or changed.

## Watch the choice move across a floor

In the tiled study force Mip level to five. Even the nearest tiles lose their triangular markings because that level applies everywhere. Now imagine walking forward across a checkerboard floor with automatic level selection. The region in front of you should reveal increasingly fine checks while the distant end stays steady. Temporarily tinting each level differently in a test material makes the transitions visible. Blending between adjacent levels can soften an abrupt line across the floor.

At a very shallow angle, a pixel footprint can be long in one direction and narrow in another. A square mip level that steadies the long direction can blur the narrow one. Anisotropic filtering addresses that imbalance by gathering an elongated region.
