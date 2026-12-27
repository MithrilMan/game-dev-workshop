## Why neighboring samples look related

At the corners of a regular lattice, Perlin noise assigns gradient directions. Each corner contributes according to the offset from that corner, and a smooth interpolation combines those contributions. Nearby locations therefore tend to produce related values, unlike independent random numbers assigned to every pixel.

Sample a line through the field to get a gently changing signal for camera drift. Sample a plane for a cloud pattern. Adding smaller, weaker layers introduces fine structure while keeping the broad shapes recognizable. Too many fine layers can shimmer when projected onto distant surfaces.

## Listen for a repeating grid with your eyes

Imagine assigning a random slope to each post along a fence. Between posts the curve has to respond to the slope at both ends. Perlin’s construction gives influence to each endpoint according to a smooth transition. A neighboring interval uses the same slope at the shared post, helping the profile cross the join without a sharp kink.

A one-dimensional gradient noise profile also passes through zero at its lattice points. Sampling only at those exact positions can produce a remarkably flat result. Moving the sample positions by a fraction of a cell exposes the variation in between. The chosen frequency and the sampling grid have to work together.

## A hill can carry several scales of detail

Raise Fine detail while following the large depression in the illustration. The extra layers add shorter changes with smaller amplitudes. Imagine using the first layer to decide the path of a ridge, then using a finer one for shallow cuts along the rock.

Walk away from the ridge until a single pixel covers several cuts. The renderer can no longer resolve each one. Fading the highest frequencies as their spacing shrinks on screen can preserve the large shape without making its edge crawl during a slow pan.
