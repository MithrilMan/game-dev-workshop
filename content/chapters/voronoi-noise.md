## The border between two seeds

Scatter a handful of seed points on a plane and color every location according to its closest seed. A boundary appears wherever two seeds are equally near. The result divides the plane into irregular cells that can suggest scales, paving or cracked mud.

The identity of the nearest seed gives flat regions. Its distance gives gradients towards the centers. Comparing the nearest and second-nearest distances highlights the boundaries, though the difference is only a proxy for geometric edge distance. Choose the quantity that describes the feature you need.

## Predict which patch changes hands

Choose two seeds and imagine drawing a line between them. The point halfway along is equally far from both. With ordinary Euclidean distance, every point on a perpendicular line through that midpoint is also tied. Another seed may win before much of the line becomes visible. The surviving sections form the straight sides of the cells.

Move Seed position in the illustration. Follow a fixed patch of the ground as the amber region advances. Its assigned color can change abruptly when a different seed gets closer, even though its actual distance to the nearest seed changes continuously. These two signals give very different material patterns.

## Choose a pattern for a cracked tile

A constant value per seed can tint each tile independently. A distance gradient creates a soft depression or crown within each region. A narrow band near a nearest-distance tie can reveal the joints between tiles. Combining them lets the color change sharply across a seam while the center of each tile stays smooth.

Now widen the search for potential seeds. If a broken corner disappears as soon as the search extends into a neighboring region, the closest point had been excluded from consideration. Moving a seed should change nearby ownership according to distance, including across boundaries of the search grid.
