## Reading a landscape as ingredient weights

At one location a terrain mask might hold three quarters grass and one quarter exposed earth. The shader looks up the grass and earth materials at their own texture scales and uses those weights to combine them. The painted map can be much coarser than individual blades or stones.

Check what happens where three paths meet. Normalized weights share a fixed total, so increasing one can reduce the others. Some systems reserve a background layer for any remaining weight. Knowing that convention explains why painting a road can unexpectedly erase a nearby patch of moss.

## A yellow patch can mean a brown road

Read the diagram as three independent grayscale maps. Bright red selects dirt, green selects grass and blue selects stone. A yellow-looking patch in the stored image can have equal red and green values with no blue. After normalization that gives equal shares of dirt and grass. The actual road color comes from the materials assigned to those channels.

Paint a stone path across that patch. If the system normalizes all three weights, adding stone reduces both earlier contributions. A black region presents a special decision because there is no positive total to divide by. An explicit background material gives unpainted ground a predictable appearance.

## How narrow can the path be?

Suppose a weight map has two hundred samples across a hundred meters of ground. Neighboring samples are about half a meter apart. A thin wheel track may pass between them, even if the gravel material itself contains highly detailed stones. Sharpening the gravel texture cannot recover the missing path.

Zoom in on the edge of a road and compare the width of the color transition with the size of the pebbles. A separate high-resolution mask or a strip of road geometry can provide a precise boundary. A broad splat map can still decide where hillside grass gradually turns into rocky ground.
