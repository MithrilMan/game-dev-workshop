## Why neighboring samples look related

At the corners of a regular lattice, Perlin noise assigns gradient directions. Each corner contributes according to the offset from that corner, and a smooth interpolation combines those contributions. Nearby locations therefore tend to produce related values, unlike independent random numbers assigned to every pixel.

Sample a line through the field to get a gently changing signal for camera drift. Sample a plane for a cloud pattern. Adding smaller, weaker layers introduces fine structure while keeping the broad shapes recognizable. Too many fine layers can shimmer when projected onto distant surfaces.
